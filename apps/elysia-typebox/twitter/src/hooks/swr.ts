import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function get_2Key() {
  return ['2'] as const
}

export function getGet2AccountKey() {
  return ['2', '/2/account'] as const
}

export function useGet2Account<
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['account']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['2']['account']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2']['account']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGet2AccountKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<(typeof client)['2']['account']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].account.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2Account<
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['account']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['2']['account']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2']['account']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGet2AccountKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<(typeof client)['2']['account']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].account.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost2AccountKey() {
  return ['2', '/2/account', 'POST'] as const
}

export function usePost2Account<
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['account']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['2']['account']['post']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['2']['account']['post']>[0]
      options?: Parameters<(typeof client)['2']['account']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost2AccountKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['account']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['2']['account']['post']>[0]
        options?: Parameters<(typeof client)['2']['account']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['2']['account']['post']>[0]
            options?: Parameters<(typeof client)['2']['account']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2'].account.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet2AccountActivitySubscriptionsCountKey() {
  return ['2', '/2/account_activity/subscriptions/count'] as const
}

export function useGet2AccountActivitySubscriptionsCount<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2']['account_activity']['subscriptions']['count']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['2']['account_activity']['subscriptions']['count']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2']['account_activity']['subscriptions']['count']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2AccountActivitySubscriptionsCountKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client)['2']['account_activity']['subscriptions']['count']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['2'].account_activity.subscriptions.count.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2AccountActivitySubscriptionsCount<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2']['account_activity']['subscriptions']['count']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['2']['account_activity']['subscriptions']['count']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2']['account_activity']['subscriptions']['count']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2AccountActivitySubscriptionsCountKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client)['2']['account_activity']['subscriptions']['count']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['2'].account_activity.subscriptions.count.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet2AccountActivityWebhooksWebhookIdSubscriptionsAllKey(
  params: Parameters<(typeof client)['2']['account_activity']['webhooks']>[0],
) {
  return ['2', '/2/account_activity/webhooks/{webhook_id}/subscriptions/all', params] as const
}

export function useGet2AccountActivityWebhooksWebhookIdSubscriptionsAll<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2']['account_activity']['webhooks']
        >['subscriptions']['all']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['account_activity']['webhooks']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2']['account_activity']['webhooks']
            >['subscriptions']['all']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client)['2']['account_activity']['webhooks']
      >['subscriptions']['all']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2AccountActivityWebhooksWebhookIdSubscriptionsAllKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2']['account_activity']['webhooks']
            >['subscriptions']['all']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].account_activity
          .webhooks(params)
          .subscriptions.all.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2AccountActivityWebhooksWebhookIdSubscriptionsAll<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2']['account_activity']['webhooks']
        >['subscriptions']['all']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['account_activity']['webhooks']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2']['account_activity']['webhooks']
            >['subscriptions']['all']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client)['2']['account_activity']['webhooks']
      >['subscriptions']['all']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2AccountActivityWebhooksWebhookIdSubscriptionsAllKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2']['account_activity']['webhooks']
            >['subscriptions']['all']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].account_activity
          .webhooks(params)
          .subscriptions.all.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost2AccountActivityWebhooksWebhookIdSubscriptionsAllKey() {
  return ['2', '/2/account_activity/webhooks/{webhook_id}/subscriptions/all', 'POST'] as const
}

export function usePost2AccountActivityWebhooksWebhookIdSubscriptionsAll<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2']['account_activity']['webhooks']
        >['subscriptions']['all']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['account_activity']['webhooks']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2']['account_activity']['webhooks']
            >['subscriptions']['all']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client)['2']['account_activity']['webhooks']
          >['subscriptions']['all']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client)['2']['account_activity']['webhooks']
          >['subscriptions']['all']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost2AccountActivityWebhooksWebhookIdSubscriptionsAllKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2']['account_activity']['webhooks']
            >['subscriptions']['all']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client)['2']['account_activity']['webhooks']
          >['subscriptions']['all']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client)['2']['account_activity']['webhooks']
          >['subscriptions']['all']['post']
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
                (typeof client)['2']['account_activity']['webhooks']
              >['subscriptions']['all']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client)['2']['account_activity']['webhooks']
              >['subscriptions']['all']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2'].account_activity
          .webhooks(params)
          .subscriptions.all.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet2AccountActivityWebhooksWebhookIdSubscriptionsAllListKey(
  params: Parameters<(typeof client)['2']['account_activity']['webhooks']>[0],
) {
  return ['2', '/2/account_activity/webhooks/{webhook_id}/subscriptions/all/list', params] as const
}

export function useGet2AccountActivityWebhooksWebhookIdSubscriptionsAllList<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2']['account_activity']['webhooks']
        >['subscriptions']['all']['list']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['account_activity']['webhooks']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2']['account_activity']['webhooks']
            >['subscriptions']['all']['list']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client)['2']['account_activity']['webhooks']
      >['subscriptions']['all']['list']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2AccountActivityWebhooksWebhookIdSubscriptionsAllListKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2']['account_activity']['webhooks']
            >['subscriptions']['all']['list']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].account_activity
          .webhooks(params)
          .subscriptions.all.list.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2AccountActivityWebhooksWebhookIdSubscriptionsAllList<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2']['account_activity']['webhooks']
        >['subscriptions']['all']['list']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['account_activity']['webhooks']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2']['account_activity']['webhooks']
            >['subscriptions']['all']['list']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client)['2']['account_activity']['webhooks']
      >['subscriptions']['all']['list']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2AccountActivityWebhooksWebhookIdSubscriptionsAllListKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2']['account_activity']['webhooks']
            >['subscriptions']['all']['list']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].account_activity
          .webhooks(params)
          .subscriptions.all.list.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDelete2AccountActivityWebhooksWebhookIdSubscriptionsUserIdAllKey() {
  return [
    '2',
    '/2/account_activity/webhooks/{webhook_id}/subscriptions/{user_id}/all',
    'DELETE',
  ] as const
}

export function useDelete2AccountActivityWebhooksWebhookIdSubscriptionsUserIdAll<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2']['account_activity']['webhooks']>['subscriptions']
        >['all']['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['account_activity']['webhooks']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['2']['account_activity']['webhooks']>['subscriptions']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2']['account_activity']['webhooks']>['subscriptions']
            >['all']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2']['account_activity']['webhooks']>['subscriptions']
          >['all']['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2']['account_activity']['webhooks']>['subscriptions']
          >['all']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDelete2AccountActivityWebhooksWebhookIdSubscriptionsUserIdAllKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2']['account_activity']['webhooks']>['subscriptions']
            >['all']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2']['account_activity']['webhooks']>['subscriptions']
          >['all']['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2']['account_activity']['webhooks']>['subscriptions']
          >['all']['delete']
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
                ReturnType<(typeof client)['2']['account_activity']['webhooks']>['subscriptions']
              >['all']['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client)['2']['account_activity']['webhooks']>['subscriptions']
              >['all']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2'].account_activity
          .webhooks(params)
          .subscriptions(params2)
          .all.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet2ActivityStreamKey(
  options?: Parameters<(typeof client)['2']['activity']['stream']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/activity/stream', keyArgs] as const
}

export function useGet2ActivityStream<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['activity']['stream']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['activity']['stream']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2']['activity']['stream']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2ActivityStreamKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['activity']['stream']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].activity.stream.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2ActivityStream<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['activity']['stream']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['activity']['stream']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2']['activity']['stream']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2ActivityStreamKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['activity']['stream']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].activity.stream.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet2ActivitySubscriptionsKey(
  options?: Parameters<(typeof client)['2']['activity']['subscriptions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/activity/subscriptions', keyArgs] as const
}

export function useGet2ActivitySubscriptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['activity']['subscriptions']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['activity']['subscriptions']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2']['activity']['subscriptions']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2ActivitySubscriptionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['activity']['subscriptions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].activity.subscriptions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2ActivitySubscriptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['activity']['subscriptions']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['activity']['subscriptions']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2']['activity']['subscriptions']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2ActivitySubscriptionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['activity']['subscriptions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].activity.subscriptions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost2ActivitySubscriptionsKey() {
  return ['2', '/2/activity/subscriptions', 'POST'] as const
}

export function usePost2ActivitySubscriptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['activity']['subscriptions']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['activity']['subscriptions']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['2']['activity']['subscriptions']['post']>[0]
      options?: Parameters<(typeof client)['2']['activity']['subscriptions']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost2ActivitySubscriptionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['activity']['subscriptions']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['2']['activity']['subscriptions']['post']>[0]
        options?: Parameters<(typeof client)['2']['activity']['subscriptions']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['2']['activity']['subscriptions']['post']>[0]
            options?: Parameters<(typeof client)['2']['activity']['subscriptions']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2'].activity.subscriptions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDelete2ActivitySubscriptionsKey() {
  return ['2', '/2/activity/subscriptions', 'DELETE'] as const
}

export function useDelete2ActivitySubscriptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['activity']['subscriptions']['delete']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['activity']['subscriptions']['delete']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client)['2']['activity']['subscriptions']['delete']>[0]
      options: Parameters<(typeof client)['2']['activity']['subscriptions']['delete']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDelete2ActivitySubscriptionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['activity']['subscriptions']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client)['2']['activity']['subscriptions']['delete']>[0]
        options: Parameters<(typeof client)['2']['activity']['subscriptions']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client)['2']['activity']['subscriptions']['delete']>[0]
            options: Parameters<(typeof client)['2']['activity']['subscriptions']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2'].activity.subscriptions.delete(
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

export function getPut2ActivitySubscriptionsSubscriptionIdKey() {
  return ['2', '/2/activity/subscriptions/{subscription_id}', 'PUT'] as const
}

export function usePut2ActivitySubscriptionsSubscriptionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['activity']['subscriptions']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['activity']['subscriptions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['activity']['subscriptions']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['2']['activity']['subscriptions']>['put']>[0]
        options?: Parameters<
          ReturnType<(typeof client)['2']['activity']['subscriptions']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPut2ActivitySubscriptionsSubscriptionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['activity']['subscriptions']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['2']['activity']['subscriptions']>['put']>[0]
        options?: Parameters<
          ReturnType<(typeof client)['2']['activity']['subscriptions']>['put']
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
              ReturnType<(typeof client)['2']['activity']['subscriptions']>['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2']['activity']['subscriptions']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2'].activity
          .subscriptions(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDelete2ActivitySubscriptionsSubscriptionIdKey() {
  return ['2', '/2/activity/subscriptions/{subscription_id}', 'DELETE'] as const
}

export function useDelete2ActivitySubscriptionsSubscriptionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['activity']['subscriptions']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['activity']['subscriptions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2']['activity']['subscriptions']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['2']['activity']['subscriptions']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2']['activity']['subscriptions']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDelete2ActivitySubscriptionsSubscriptionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2']['activity']['subscriptions']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['2']['activity']['subscriptions']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2']['activity']['subscriptions']>['delete']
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
              ReturnType<(typeof client)['2']['activity']['subscriptions']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2']['activity']['subscriptions']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2'].activity
          .subscriptions(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPost2ArticlesDraftKey() {
  return ['2', '/2/articles/draft', 'POST'] as const
}

export function usePost2ArticlesDraft<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['articles']['draft']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['articles']['draft']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['2']['articles']['draft']['post']>[0]
      options?: Parameters<(typeof client)['2']['articles']['draft']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost2ArticlesDraftKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['articles']['draft']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['2']['articles']['draft']['post']>[0]
        options?: Parameters<(typeof client)['2']['articles']['draft']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['2']['articles']['draft']['post']>[0]
            options?: Parameters<(typeof client)['2']['articles']['draft']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2'].articles.draft.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPost2ArticlesArticleIdPublishKey() {
  return ['2', '/2/articles/{article_id}/publish', 'POST'] as const
}

export function usePost2ArticlesArticleIdPublish<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['articles']>['publish']['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['articles']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['articles']>['publish']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['2']['articles']>['publish']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['2']['articles']>['publish']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost2ArticlesArticleIdPublishKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['articles']>['publish']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['2']['articles']>['publish']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['2']['articles']>['publish']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client)['2']['articles']>['publish']['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['2']['articles']>['publish']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2']
          .articles(params)
          .publish.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet2BotsKey(options?: Parameters<(typeof client)['2']['bots']['get']>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/bots', keyArgs] as const
}

export function useGet2Bots<
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['bots']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['2']['bots']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2']['bots']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGet2BotsKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<(typeof client)['2']['bots']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].bots.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2Bots<
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['bots']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['2']['bots']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2']['bots']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGet2BotsKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<(typeof client)['2']['bots']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].bots.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost2BotsKey() {
  return ['2', '/2/bots', 'POST'] as const
}

export function usePost2Bots<
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['bots']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['2']['bots']['post']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['2']['bots']['post']>[0]
      options?: Parameters<(typeof client)['2']['bots']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost2BotsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<(typeof client)['2']['bots']['post']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['2']['bots']['post']>[0]
        options?: Parameters<(typeof client)['2']['bots']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['2']['bots']['post']>[0]
            options?: Parameters<(typeof client)['2']['bots']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2'].bots.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPut2BotsIdKey() {
  return ['2', '/2/bots/{id}', 'PUT'] as const
}

export function usePut2BotsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['bots']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['bots']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['bots']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['2']['bots']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['2']['bots']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPut2BotsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['bots']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['2']['bots']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['2']['bots']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['2']['bots']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client)['2']['bots']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2'].bots(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDelete2BotsIdKey() {
  return ['2', '/2/bots/{id}', 'DELETE'] as const
}

export function useDelete2BotsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['bots']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['bots']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['bots']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['2']['bots']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['2']['bots']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDelete2BotsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['bots']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['2']['bots']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['2']['bots']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client)['2']['bots']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['2']['bots']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2'].bots(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPost2BotsIdTokenKey() {
  return ['2', '/2/bots/{id}/token', 'POST'] as const
}

export function usePost2BotsIdToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['bots']>['token']['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['bots']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['bots']>['token']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['2']['bots']>['token']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['2']['bots']>['token']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost2BotsIdTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['bots']>['token']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['2']['bots']>['token']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['2']['bots']>['token']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['2']['bots']>['token']['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['2']['bots']>['token']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2'].bots(params).token.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDelete2BotsIdTokenKey() {
  return ['2', '/2/bots/{id}/token', 'DELETE'] as const
}

export function useDelete2BotsIdToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['bots']>['token']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['bots']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['bots']>['token']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['2']['bots']>['token']['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['2']['bots']>['token']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDelete2BotsIdTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['bots']>['token']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['2']['bots']>['token']['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['2']['bots']>['token']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client)['2']['bots']>['token']['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['2']['bots']>['token']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2'].bots(params).token.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet2BroadcastsKey(
  options?: Parameters<(typeof client)['2']['broadcasts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/broadcasts', keyArgs] as const
}

export function useGet2Broadcasts<
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['broadcasts']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['broadcasts']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2']['broadcasts']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2BroadcastsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['broadcasts']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].broadcasts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2Broadcasts<
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['broadcasts']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['broadcasts']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2']['broadcasts']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2BroadcastsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['broadcasts']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].broadcasts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost2BroadcastsKey() {
  return ['2', '/2/broadcasts', 'POST'] as const
}

export function usePost2Broadcasts<
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['broadcasts']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['broadcasts']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['2']['broadcasts']['post']>[0]
      options?: Parameters<(typeof client)['2']['broadcasts']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost2BroadcastsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['broadcasts']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['2']['broadcasts']['post']>[0]
        options?: Parameters<(typeof client)['2']['broadcasts']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['2']['broadcasts']['post']>[0]
            options?: Parameters<(typeof client)['2']['broadcasts']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2'].broadcasts.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet2BroadcastsCategoriesKey() {
  return ['2', '/2/broadcasts/categories'] as const
}

export function useGet2BroadcastsCategories<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['broadcasts']['categories']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['broadcasts']['categories']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2']['broadcasts']['categories']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2BroadcastsCategoriesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['broadcasts']['categories']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].broadcasts.categories.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2BroadcastsCategories<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['broadcasts']['categories']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['broadcasts']['categories']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2']['broadcasts']['categories']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2BroadcastsCategoriesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['broadcasts']['categories']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].broadcasts.categories.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet2BroadcastsChatModeratorsKey(
  options?: Parameters<(typeof client)['2']['broadcasts']['chat']['moderators']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/broadcasts/chat/moderators', keyArgs] as const
}

export function useGet2BroadcastsChatModerators<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['broadcasts']['chat']['moderators']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['broadcasts']['chat']['moderators']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2']['broadcasts']['chat']['moderators']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2BroadcastsChatModeratorsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['broadcasts']['chat']['moderators']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].broadcasts.chat.moderators.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2BroadcastsChatModerators<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['broadcasts']['chat']['moderators']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['broadcasts']['chat']['moderators']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2']['broadcasts']['chat']['moderators']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2BroadcastsChatModeratorsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['broadcasts']['chat']['moderators']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].broadcasts.chat.moderators.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost2BroadcastsChatModeratorsKey() {
  return ['2', '/2/broadcasts/chat/moderators', 'POST'] as const
}

export function usePost2BroadcastsChatModerators<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['broadcasts']['chat']['moderators']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['broadcasts']['chat']['moderators']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['2']['broadcasts']['chat']['moderators']['post']>[0]
      options?: Parameters<(typeof client)['2']['broadcasts']['chat']['moderators']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost2BroadcastsChatModeratorsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['broadcasts']['chat']['moderators']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['2']['broadcasts']['chat']['moderators']['post']>[0]
        options?: Parameters<(typeof client)['2']['broadcasts']['chat']['moderators']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['2']['broadcasts']['chat']['moderators']['post']>[0]
            options?: Parameters<
              (typeof client)['2']['broadcasts']['chat']['moderators']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2'].broadcasts.chat.moderators.post(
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

export function getDelete2BroadcastsChatModeratorsUserIdKey() {
  return ['2', '/2/broadcasts/chat/moderators/{user_id}', 'DELETE'] as const
}

export function useDelete2BroadcastsChatModeratorsUserId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['broadcasts']['chat']['moderators']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['broadcasts']['chat']['moderators']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2']['broadcasts']['chat']['moderators']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['2']['broadcasts']['chat']['moderators']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2']['broadcasts']['chat']['moderators']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDelete2BroadcastsChatModeratorsUserIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2']['broadcasts']['chat']['moderators']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['2']['broadcasts']['chat']['moderators']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2']['broadcasts']['chat']['moderators']>['delete']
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
              ReturnType<(typeof client)['2']['broadcasts']['chat']['moderators']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2']['broadcasts']['chat']['moderators']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2'].broadcasts.chat
          .moderators(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet2BroadcastsChatMutesKey(
  options?: Parameters<(typeof client)['2']['broadcasts']['chat']['mutes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/broadcasts/chat/mutes', keyArgs] as const
}

export function useGet2BroadcastsChatMutes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['broadcasts']['chat']['mutes']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['broadcasts']['chat']['mutes']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2']['broadcasts']['chat']['mutes']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2BroadcastsChatMutesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['broadcasts']['chat']['mutes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].broadcasts.chat.mutes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2BroadcastsChatMutes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['broadcasts']['chat']['mutes']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['broadcasts']['chat']['mutes']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2']['broadcasts']['chat']['mutes']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2BroadcastsChatMutesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['broadcasts']['chat']['mutes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].broadcasts.chat.mutes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost2BroadcastsChatMutesKey() {
  return ['2', '/2/broadcasts/chat/mutes', 'POST'] as const
}

export function usePost2BroadcastsChatMutes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['broadcasts']['chat']['mutes']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['broadcasts']['chat']['mutes']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['2']['broadcasts']['chat']['mutes']['post']>[0]
      options?: Parameters<(typeof client)['2']['broadcasts']['chat']['mutes']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost2BroadcastsChatMutesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['broadcasts']['chat']['mutes']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['2']['broadcasts']['chat']['mutes']['post']>[0]
        options?: Parameters<(typeof client)['2']['broadcasts']['chat']['mutes']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['2']['broadcasts']['chat']['mutes']['post']>[0]
            options?: Parameters<(typeof client)['2']['broadcasts']['chat']['mutes']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2'].broadcasts.chat.mutes.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDelete2BroadcastsChatMutesUserIdKey() {
  return ['2', '/2/broadcasts/chat/mutes/{user_id}', 'DELETE'] as const
}

export function useDelete2BroadcastsChatMutesUserId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['broadcasts']['chat']['mutes']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['broadcasts']['chat']['mutes']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2']['broadcasts']['chat']['mutes']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['2']['broadcasts']['chat']['mutes']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2']['broadcasts']['chat']['mutes']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDelete2BroadcastsChatMutesUserIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2']['broadcasts']['chat']['mutes']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['2']['broadcasts']['chat']['mutes']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2']['broadcasts']['chat']['mutes']>['delete']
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
              ReturnType<(typeof client)['2']['broadcasts']['chat']['mutes']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2']['broadcasts']['chat']['mutes']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2'].broadcasts.chat
          .mutes(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet2BroadcastsScheduledKey(
  options?: Parameters<(typeof client)['2']['broadcasts']['scheduled']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/broadcasts/scheduled', keyArgs] as const
}

export function useGet2BroadcastsScheduled<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['broadcasts']['scheduled']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['broadcasts']['scheduled']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2']['broadcasts']['scheduled']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2BroadcastsScheduledKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['broadcasts']['scheduled']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].broadcasts.scheduled.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2BroadcastsScheduled<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['broadcasts']['scheduled']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['broadcasts']['scheduled']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2']['broadcasts']['scheduled']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2BroadcastsScheduledKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['broadcasts']['scheduled']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].broadcasts.scheduled.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost2BroadcastsScheduledKey() {
  return ['2', '/2/broadcasts/scheduled', 'POST'] as const
}

export function usePost2BroadcastsScheduled<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['broadcasts']['scheduled']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['broadcasts']['scheduled']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['2']['broadcasts']['scheduled']['post']>[0]
      options?: Parameters<(typeof client)['2']['broadcasts']['scheduled']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost2BroadcastsScheduledKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['broadcasts']['scheduled']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['2']['broadcasts']['scheduled']['post']>[0]
        options?: Parameters<(typeof client)['2']['broadcasts']['scheduled']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['2']['broadcasts']['scheduled']['post']>[0]
            options?: Parameters<(typeof client)['2']['broadcasts']['scheduled']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2'].broadcasts.scheduled.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet2BroadcastsScheduledIdKey(
  params: Parameters<(typeof client)['2']['broadcasts']['scheduled']>[0],
) {
  return ['2', '/2/broadcasts/scheduled/{id}', params] as const
}

export function useGet2BroadcastsScheduledId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['broadcasts']['scheduled']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['broadcasts']['scheduled']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['broadcasts']['scheduled']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['broadcasts']['scheduled']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2BroadcastsScheduledIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['broadcasts']['scheduled']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].broadcasts.scheduled(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2BroadcastsScheduledId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['broadcasts']['scheduled']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['broadcasts']['scheduled']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['broadcasts']['scheduled']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['broadcasts']['scheduled']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2BroadcastsScheduledIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['broadcasts']['scheduled']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].broadcasts.scheduled(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPut2BroadcastsScheduledIdKey() {
  return ['2', '/2/broadcasts/scheduled/{id}', 'PUT'] as const
}

export function usePut2BroadcastsScheduledId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['broadcasts']['scheduled']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['broadcasts']['scheduled']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['broadcasts']['scheduled']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['2']['broadcasts']['scheduled']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['2']['broadcasts']['scheduled']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPut2BroadcastsScheduledIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['broadcasts']['scheduled']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['2']['broadcasts']['scheduled']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['2']['broadcasts']['scheduled']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['2']['broadcasts']['scheduled']>['put']>[0]
            options?: Parameters<
              ReturnType<(typeof client)['2']['broadcasts']['scheduled']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2'].broadcasts
          .scheduled(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDelete2BroadcastsScheduledIdKey() {
  return ['2', '/2/broadcasts/scheduled/{id}', 'DELETE'] as const
}

export function useDelete2BroadcastsScheduledId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['broadcasts']['scheduled']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['broadcasts']['scheduled']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['broadcasts']['scheduled']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['2']['broadcasts']['scheduled']>['delete']>[0]
        options?: Parameters<
          ReturnType<(typeof client)['2']['broadcasts']['scheduled']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDelete2BroadcastsScheduledIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['broadcasts']['scheduled']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['2']['broadcasts']['scheduled']>['delete']>[0]
        options?: Parameters<
          ReturnType<(typeof client)['2']['broadcasts']['scheduled']>['delete']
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
              ReturnType<(typeof client)['2']['broadcasts']['scheduled']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2']['broadcasts']['scheduled']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2'].broadcasts
          .scheduled(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPost2BroadcastsScheduledIdLiveKey() {
  return ['2', '/2/broadcasts/scheduled/{id}/live', 'POST'] as const
}

export function usePost2BroadcastsScheduledIdLive<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['broadcasts']['scheduled']>['live']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['broadcasts']['scheduled']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2']['broadcasts']['scheduled']>['live']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['2']['broadcasts']['scheduled']>['live']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2']['broadcasts']['scheduled']>['live']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost2BroadcastsScheduledIdLiveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2']['broadcasts']['scheduled']>['live']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['2']['broadcasts']['scheduled']>['live']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2']['broadcasts']['scheduled']>['live']['post']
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
              ReturnType<(typeof client)['2']['broadcasts']['scheduled']>['live']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2']['broadcasts']['scheduled']>['live']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2'].broadcasts
          .scheduled(params)
          .live.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet2BroadcastsIdKey(
  params: Parameters<(typeof client)['2']['broadcasts']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['broadcasts']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/broadcasts/{id}', params, keyArgs] as const
}

export function useGet2BroadcastsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['broadcasts']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['broadcasts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['broadcasts']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['broadcasts']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2BroadcastsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['broadcasts']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].broadcasts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2BroadcastsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['broadcasts']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['broadcasts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['broadcasts']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['broadcasts']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2BroadcastsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['broadcasts']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].broadcasts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPut2BroadcastsIdKey() {
  return ['2', '/2/broadcasts/{id}', 'PUT'] as const
}

export function usePut2BroadcastsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['broadcasts']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['broadcasts']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['broadcasts']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['2']['broadcasts']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['2']['broadcasts']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPut2BroadcastsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['broadcasts']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['2']['broadcasts']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['2']['broadcasts']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['2']['broadcasts']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client)['2']['broadcasts']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2'].broadcasts(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDelete2BroadcastsIdKey() {
  return ['2', '/2/broadcasts/{id}', 'DELETE'] as const
}

export function useDelete2BroadcastsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['broadcasts']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['broadcasts']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['broadcasts']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['2']['broadcasts']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['2']['broadcasts']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDelete2BroadcastsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['broadcasts']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['2']['broadcasts']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['2']['broadcasts']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client)['2']['broadcasts']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['2']['broadcasts']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2'].broadcasts(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet2BroadcastsIdChatKey(
  params: Parameters<(typeof client)['2']['broadcasts']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['broadcasts']>['chat']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/broadcasts/{id}/chat', params, keyArgs] as const
}

export function useGet2BroadcastsIdChat<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['broadcasts']>['chat']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['broadcasts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['broadcasts']>['chat']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['broadcasts']>['chat']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2BroadcastsIdChatKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['broadcasts']>['chat']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].broadcasts(params).chat.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2BroadcastsIdChat<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['broadcasts']>['chat']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['broadcasts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['broadcasts']>['chat']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['broadcasts']>['chat']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2BroadcastsIdChatKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['broadcasts']>['chat']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].broadcasts(params).chat.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost2BroadcastsIdChatKey() {
  return ['2', '/2/broadcasts/{id}/chat', 'POST'] as const
}

export function usePost2BroadcastsIdChat<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['broadcasts']>['chat']['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['broadcasts']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['broadcasts']>['chat']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['2']['broadcasts']>['chat']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['2']['broadcasts']>['chat']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost2BroadcastsIdChatKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['broadcasts']>['chat']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['2']['broadcasts']>['chat']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['2']['broadcasts']>['chat']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['2']['broadcasts']>['chat']['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['2']['broadcasts']>['chat']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2']
          .broadcasts(params)
          .chat.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPost2BroadcastsIdChatMutesKey() {
  return ['2', '/2/broadcasts/{id}/chat/mutes', 'POST'] as const
}

export function usePost2BroadcastsIdChatMutes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['broadcasts']>['chat']['mutes']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['broadcasts']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2']['broadcasts']>['chat']['mutes']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['2']['broadcasts']>['chat']['mutes']['post']>[0]
        options?: Parameters<
          ReturnType<(typeof client)['2']['broadcasts']>['chat']['mutes']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost2BroadcastsIdChatMutesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2']['broadcasts']>['chat']['mutes']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['2']['broadcasts']>['chat']['mutes']['post']>[0]
        options?: Parameters<
          ReturnType<(typeof client)['2']['broadcasts']>['chat']['mutes']['post']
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
              ReturnType<(typeof client)['2']['broadcasts']>['chat']['mutes']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2']['broadcasts']>['chat']['mutes']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2']
          .broadcasts(params)
          .chat.mutes.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDelete2BroadcastsIdChatMutesUserIdKey() {
  return ['2', '/2/broadcasts/{id}/chat/mutes/{user_id}', 'DELETE'] as const
}

export function useDelete2BroadcastsIdChatMutesUserId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2']['broadcasts']>['chat']['mutes']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['broadcasts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2']['broadcasts']>['chat']['mutes']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['2']['broadcasts']>['chat']['mutes']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client)['2']['broadcasts']>['chat']['mutes']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['2']['broadcasts']>['chat']['mutes']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDelete2BroadcastsIdChatMutesUserIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['2']['broadcasts']>['chat']['mutes']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client)['2']['broadcasts']>['chat']['mutes']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['2']['broadcasts']>['chat']['mutes']>['delete']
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
              ReturnType<ReturnType<(typeof client)['2']['broadcasts']>['chat']['mutes']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['2']['broadcasts']>['chat']['mutes']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2']
          .broadcasts(params)
          .chat.mutes(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDelete2BroadcastsIdChatMessageIdKey() {
  return ['2', '/2/broadcasts/{id}/chat/{message_id}', 'DELETE'] as const
}

export function useDelete2BroadcastsIdChatMessageId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2']['broadcasts']>['chat']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['broadcasts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2']['broadcasts']>['chat']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['2']['broadcasts']>['chat']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client)['2']['broadcasts']>['chat']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['2']['broadcasts']>['chat']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDelete2BroadcastsIdChatMessageIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['2']['broadcasts']>['chat']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client)['2']['broadcasts']>['chat']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['2']['broadcasts']>['chat']>['delete']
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
              ReturnType<ReturnType<(typeof client)['2']['broadcasts']>['chat']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['2']['broadcasts']>['chat']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2']
          .broadcasts(params)
          .chat(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPut2BroadcastsIdStateKey() {
  return ['2', '/2/broadcasts/{id}/state', 'PUT'] as const
}

export function usePut2BroadcastsIdState<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['broadcasts']>['state']['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['broadcasts']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['broadcasts']>['state']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['2']['broadcasts']>['state']['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['2']['broadcasts']>['state']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPut2BroadcastsIdStateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['broadcasts']>['state']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['2']['broadcasts']>['state']['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['2']['broadcasts']>['state']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['2']['broadcasts']>['state']['put']>[0]
            options?: Parameters<ReturnType<(typeof client)['2']['broadcasts']>['state']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2']
          .broadcasts(params)
          .state.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPost2CallsKey() {
  return ['2', '/2/calls', 'POST'] as const
}

export function usePost2Calls<
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['calls']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['2']['calls']['post']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['2']['calls']['post']>[0]
      options?: Parameters<(typeof client)['2']['calls']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost2CallsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<(typeof client)['2']['calls']['post']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['2']['calls']['post']>[0]
        options?: Parameters<(typeof client)['2']['calls']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['2']['calls']['post']>[0]
            options?: Parameters<(typeof client)['2']['calls']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2'].calls.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet2CallsScheduledKey(
  options?: Parameters<(typeof client)['2']['calls']['scheduled']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/calls/scheduled', keyArgs] as const
}

export function useGet2CallsScheduled<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['calls']['scheduled']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['calls']['scheduled']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2']['calls']['scheduled']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2CallsScheduledKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['calls']['scheduled']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].calls.scheduled.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2CallsScheduled<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['calls']['scheduled']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['calls']['scheduled']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2']['calls']['scheduled']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2CallsScheduledKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['calls']['scheduled']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].calls.scheduled.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost2CallsScheduledKey() {
  return ['2', '/2/calls/scheduled', 'POST'] as const
}

export function usePost2CallsScheduled<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['calls']['scheduled']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['calls']['scheduled']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['2']['calls']['scheduled']['post']>[0]
      options?: Parameters<(typeof client)['2']['calls']['scheduled']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost2CallsScheduledKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['calls']['scheduled']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['2']['calls']['scheduled']['post']>[0]
        options?: Parameters<(typeof client)['2']['calls']['scheduled']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['2']['calls']['scheduled']['post']>[0]
            options?: Parameters<(typeof client)['2']['calls']['scheduled']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2'].calls.scheduled.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet2CallsScheduledIdKey(
  params: Parameters<(typeof client)['2']['calls']['scheduled']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['calls']['scheduled']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/calls/scheduled/{id}', params, keyArgs] as const
}

export function useGet2CallsScheduledId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['calls']['scheduled']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['calls']['scheduled']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['calls']['scheduled']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['calls']['scheduled']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2CallsScheduledIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['calls']['scheduled']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].calls.scheduled(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2CallsScheduledId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['calls']['scheduled']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['calls']['scheduled']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['calls']['scheduled']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['calls']['scheduled']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2CallsScheduledIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['calls']['scheduled']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].calls.scheduled(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPut2CallsScheduledIdKey() {
  return ['2', '/2/calls/scheduled/{id}', 'PUT'] as const
}

export function usePut2CallsScheduledId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['calls']['scheduled']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['calls']['scheduled']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['calls']['scheduled']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['2']['calls']['scheduled']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['2']['calls']['scheduled']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPut2CallsScheduledIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['calls']['scheduled']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['2']['calls']['scheduled']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['2']['calls']['scheduled']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['2']['calls']['scheduled']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client)['2']['calls']['scheduled']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2'].calls.scheduled(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDelete2CallsScheduledIdKey() {
  return ['2', '/2/calls/scheduled/{id}', 'DELETE'] as const
}

export function useDelete2CallsScheduledId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['calls']['scheduled']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['calls']['scheduled']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['calls']['scheduled']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['2']['calls']['scheduled']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['2']['calls']['scheduled']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDelete2CallsScheduledIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['calls']['scheduled']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['2']['calls']['scheduled']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['2']['calls']['scheduled']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client)['2']['calls']['scheduled']>['delete']>[0]
            options?: Parameters<
              ReturnType<(typeof client)['2']['calls']['scheduled']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2'].calls
          .scheduled(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPost2CallsScheduledIdRsvpKey() {
  return ['2', '/2/calls/scheduled/{id}/rsvp', 'POST'] as const
}

export function usePost2CallsScheduledIdRsvp<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['calls']['scheduled']>['rsvp']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['calls']['scheduled']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['calls']['scheduled']>['rsvp']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['2']['calls']['scheduled']>['rsvp']['post']>[0]
        options?: Parameters<
          ReturnType<(typeof client)['2']['calls']['scheduled']>['rsvp']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost2CallsScheduledIdRsvpKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['calls']['scheduled']>['rsvp']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['2']['calls']['scheduled']>['rsvp']['post']>[0]
        options?: Parameters<
          ReturnType<(typeof client)['2']['calls']['scheduled']>['rsvp']['post']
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
              ReturnType<(typeof client)['2']['calls']['scheduled']>['rsvp']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2']['calls']['scheduled']>['rsvp']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2'].calls
          .scheduled(params)
          .rsvp.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet2CallsIdKey(
  params: Parameters<(typeof client)['2']['calls']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['calls']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/calls/{id}', params, keyArgs] as const
}

export function useGet2CallsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['calls']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['calls']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['calls']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['calls']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2CallsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['calls']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].calls(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2CallsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['calls']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['calls']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['calls']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['calls']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2CallsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['calls']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].calls(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost2CallsIdJoinKey() {
  return ['2', '/2/calls/{id}/join', 'POST'] as const
}

export function usePost2CallsIdJoin<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['calls']>['join']['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['calls']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['calls']>['join']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['2']['calls']>['join']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['2']['calls']>['join']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost2CallsIdJoinKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['calls']>['join']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['2']['calls']>['join']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['2']['calls']>['join']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['2']['calls']>['join']['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['2']['calls']>['join']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2'].calls(params).join.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPost2CallsIdLeaveKey() {
  return ['2', '/2/calls/{id}/leave', 'POST'] as const
}

export function usePost2CallsIdLeave<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['calls']>['leave']['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['calls']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['calls']>['leave']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['2']['calls']>['leave']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['2']['calls']>['leave']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost2CallsIdLeaveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['calls']>['leave']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['2']['calls']>['leave']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['2']['calls']>['leave']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client)['2']['calls']>['leave']['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['2']['calls']>['leave']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2'].calls(params).leave.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet2ChatConversationsKey(
  options?: Parameters<(typeof client)['2']['chat']['conversations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/chat/conversations', keyArgs] as const
}

export function useGet2ChatConversations<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['chat']['conversations']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['chat']['conversations']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2']['chat']['conversations']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2ChatConversationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['chat']['conversations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].chat.conversations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2ChatConversations<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['chat']['conversations']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['chat']['conversations']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2']['chat']['conversations']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2ChatConversationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['chat']['conversations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].chat.conversations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost2ChatConversationsGroupKey() {
  return ['2', '/2/chat/conversations/group', 'POST'] as const
}

export function usePost2ChatConversationsGroup<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['chat']['conversations']['group']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['chat']['conversations']['group']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['2']['chat']['conversations']['group']['post']>[0]
      options?: Parameters<(typeof client)['2']['chat']['conversations']['group']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost2ChatConversationsGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['chat']['conversations']['group']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['2']['chat']['conversations']['group']['post']>[0]
        options?: Parameters<(typeof client)['2']['chat']['conversations']['group']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['2']['chat']['conversations']['group']['post']>[0]
            options?: Parameters<(typeof client)['2']['chat']['conversations']['group']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2'].chat.conversations.group.post(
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

export function getPost2ChatConversationsGroupInitializeKey() {
  return ['2', '/2/chat/conversations/group/initialize', 'POST'] as const
}

export function usePost2ChatConversationsGroupInitialize<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2']['chat']['conversations']['group']['initialize']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['2']['chat']['conversations']['group']['initialize']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<
        (typeof client)['2']['chat']['conversations']['group']['initialize']['post']
      >[0]
      options?: Parameters<
        (typeof client)['2']['chat']['conversations']['group']['initialize']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost2ChatConversationsGroupInitializeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['2']['chat']['conversations']['group']['initialize']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          (typeof client)['2']['chat']['conversations']['group']['initialize']['post']
        >[0]
        options?: Parameters<
          (typeof client)['2']['chat']['conversations']['group']['initialize']['post']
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
              (typeof client)['2']['chat']['conversations']['group']['initialize']['post']
            >[0]
            options?: Parameters<
              (typeof client)['2']['chat']['conversations']['group']['initialize']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2'].chat.conversations.group.initialize.post(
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

export function getGet2ChatConversationsIdKey(
  params: Parameters<(typeof client)['2']['chat']['conversations']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['chat']['conversations']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/chat/conversations/{id}', params, keyArgs] as const
}

export function useGet2ChatConversationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['chat']['conversations']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['chat']['conversations']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2ChatConversationsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].chat.conversations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2ChatConversationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['chat']['conversations']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['chat']['conversations']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2ChatConversationsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].chat.conversations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPut2ChatConversationsIdKey() {
  return ['2', '/2/chat/conversations/{id}', 'PUT'] as const
}

export function usePut2ChatConversationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['chat']['conversations']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['2']['chat']['conversations']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['2']['chat']['conversations']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPut2ChatConversationsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['2']['chat']['conversations']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['2']['chat']['conversations']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['2']['chat']['conversations']>['put']>[0]
            options?: Parameters<
              ReturnType<(typeof client)['2']['chat']['conversations']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2'].chat
          .conversations(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDelete2ChatConversationsIdKey() {
  return ['2', '/2/chat/conversations/{id}', 'DELETE'] as const
}

export function useDelete2ChatConversationsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['chat']['conversations']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['2']['chat']['conversations']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['2']['chat']['conversations']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDelete2ChatConversationsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['2']['chat']['conversations']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['2']['chat']['conversations']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['2']['chat']['conversations']>['delete']>[0]
            options?: Parameters<
              ReturnType<(typeof client)['2']['chat']['conversations']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2'].chat
          .conversations(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet2ChatConversationsIdAdminRequestsKey(
  params: Parameters<(typeof client)['2']['chat']['conversations']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2']['chat']['conversations']>['admin_requests']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/chat/conversations/{id}/admin_requests', params, keyArgs] as const
}

export function useGet2ChatConversationsIdAdminRequests<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['admin_requests']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['chat']['conversations']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2']['chat']['conversations']>['admin_requests']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2']['chat']['conversations']>['admin_requests']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2ChatConversationsIdAdminRequestsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2']['chat']['conversations']>['admin_requests']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].chat
          .conversations(params)
          .admin_requests.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2ChatConversationsIdAdminRequests<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['admin_requests']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['chat']['conversations']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2']['chat']['conversations']>['admin_requests']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2']['chat']['conversations']>['admin_requests']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2ChatConversationsIdAdminRequestsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2']['chat']['conversations']>['admin_requests']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].chat
          .conversations(params)
          .admin_requests.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost2ChatConversationsIdAdminRequestsKey() {
  return ['2', '/2/chat/conversations/{id}/admin_requests', 'POST'] as const
}

export function usePost2ChatConversationsIdAdminRequests<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2']['chat']['conversations']>['admin_requests']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['chat']['conversations']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2']['chat']['conversations']>['admin_requests']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2']['chat']['conversations']>['admin_requests']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2']['chat']['conversations']>['admin_requests']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost2ChatConversationsIdAdminRequestsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2']['chat']['conversations']>['admin_requests']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2']['chat']['conversations']>['admin_requests']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2']['chat']['conversations']>['admin_requests']['post']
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
              ReturnType<(typeof client)['2']['chat']['conversations']>['admin_requests']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2']['chat']['conversations']>['admin_requests']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2'].chat
          .conversations(params)
          .admin_requests.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPost2ChatConversationsIdAdminRequestsUserIdApproveKey() {
  return ['2', '/2/chat/conversations/{id}/admin_requests/{user_id}/approve', 'POST'] as const
}

export function usePost2ChatConversationsIdAdminRequestsUserIdApprove<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2']['chat']['conversations']>['admin_requests']
        >['approve']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['chat']['conversations']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['2']['chat']['conversations']>['admin_requests']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2']['chat']['conversations']>['admin_requests']
            >['approve']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2']['chat']['conversations']>['admin_requests']
          >['approve']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2']['chat']['conversations']>['admin_requests']
          >['approve']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost2ChatConversationsIdAdminRequestsUserIdApproveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2']['chat']['conversations']>['admin_requests']
            >['approve']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2']['chat']['conversations']>['admin_requests']
          >['approve']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2']['chat']['conversations']>['admin_requests']
          >['approve']['post']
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
                ReturnType<(typeof client)['2']['chat']['conversations']>['admin_requests']
              >['approve']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client)['2']['chat']['conversations']>['admin_requests']
              >['approve']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2'].chat
          .conversations(params)
          .admin_requests(params2)
          .approve.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPost2ChatConversationsIdAdminRequestsUserIdRejectKey() {
  return ['2', '/2/chat/conversations/{id}/admin_requests/{user_id}/reject', 'POST'] as const
}

export function usePost2ChatConversationsIdAdminRequestsUserIdReject<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2']['chat']['conversations']>['admin_requests']
        >['reject']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['chat']['conversations']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['2']['chat']['conversations']>['admin_requests']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2']['chat']['conversations']>['admin_requests']
            >['reject']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2']['chat']['conversations']>['admin_requests']
          >['reject']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2']['chat']['conversations']>['admin_requests']
          >['reject']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost2ChatConversationsIdAdminRequestsUserIdRejectKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2']['chat']['conversations']>['admin_requests']
            >['reject']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2']['chat']['conversations']>['admin_requests']
          >['reject']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2']['chat']['conversations']>['admin_requests']
          >['reject']['post']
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
                ReturnType<(typeof client)['2']['chat']['conversations']>['admin_requests']
              >['reject']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client)['2']['chat']['conversations']>['admin_requests']
              >['reject']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2'].chat
          .conversations(params)
          .admin_requests(params2)
          .reject.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPut2ChatConversationsIdAdminSettingsKey() {
  return ['2', '/2/chat/conversations/{id}/admin_settings', 'PUT'] as const
}

export function usePut2ChatConversationsIdAdminSettings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['admin_settings']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['chat']['conversations']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2']['chat']['conversations']>['admin_settings']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2']['chat']['conversations']>['admin_settings']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2']['chat']['conversations']>['admin_settings']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPut2ChatConversationsIdAdminSettingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2']['chat']['conversations']>['admin_settings']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2']['chat']['conversations']>['admin_settings']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2']['chat']['conversations']>['admin_settings']['put']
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
              ReturnType<(typeof client)['2']['chat']['conversations']>['admin_settings']['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2']['chat']['conversations']>['admin_settings']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2'].chat
          .conversations(params)
          .admin_settings.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPost2ChatConversationsIdAdminsKey() {
  return ['2', '/2/chat/conversations/{id}/admins', 'POST'] as const
}

export function usePost2ChatConversationsIdAdmins<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['admins']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['chat']['conversations']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['admins']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2']['chat']['conversations']>['admins']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2']['chat']['conversations']>['admins']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost2ChatConversationsIdAdminsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['admins']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2']['chat']['conversations']>['admins']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2']['chat']['conversations']>['admins']['post']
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
              ReturnType<(typeof client)['2']['chat']['conversations']>['admins']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2']['chat']['conversations']>['admins']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2'].chat
          .conversations(params)
          .admins.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPost2ChatConversationsIdAdminsRemoveKey() {
  return ['2', '/2/chat/conversations/{id}/admins/remove', 'POST'] as const
}

export function usePost2ChatConversationsIdAdminsRemove<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2']['chat']['conversations']>['admins']['remove']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['chat']['conversations']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2']['chat']['conversations']>['admins']['remove']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2']['chat']['conversations']>['admins']['remove']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2']['chat']['conversations']>['admins']['remove']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost2ChatConversationsIdAdminsRemoveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2']['chat']['conversations']>['admins']['remove']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2']['chat']['conversations']>['admins']['remove']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2']['chat']['conversations']>['admins']['remove']['post']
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
              ReturnType<(typeof client)['2']['chat']['conversations']>['admins']['remove']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2']['chat']['conversations']>['admins']['remove']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2'].chat
          .conversations(params)
          .admins.remove.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPost2ChatConversationsIdArchiveKey() {
  return ['2', '/2/chat/conversations/{id}/archive', 'POST'] as const
}

export function usePost2ChatConversationsIdArchive<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['archive']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['chat']['conversations']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['archive']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2']['chat']['conversations']>['archive']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2']['chat']['conversations']>['archive']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost2ChatConversationsIdArchiveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['archive']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2']['chat']['conversations']>['archive']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2']['chat']['conversations']>['archive']['post']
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
              ReturnType<(typeof client)['2']['chat']['conversations']>['archive']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2']['chat']['conversations']>['archive']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2'].chat
          .conversations(params)
          .archive.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDelete2ChatConversationsIdArchiveKey() {
  return ['2', '/2/chat/conversations/{id}/archive', 'DELETE'] as const
}

export function useDelete2ChatConversationsIdArchive<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['archive']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['chat']['conversations']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['archive']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2']['chat']['conversations']>['archive']['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2']['chat']['conversations']>['archive']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDelete2ChatConversationsIdArchiveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['archive']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2']['chat']['conversations']>['archive']['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2']['chat']['conversations']>['archive']['delete']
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
              ReturnType<(typeof client)['2']['chat']['conversations']>['archive']['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2']['chat']['conversations']>['archive']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2'].chat
          .conversations(params)
          .archive.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPost2ChatConversationsIdDeleteKey() {
  return ['2', '/2/chat/conversations/{id}/delete', 'POST'] as const
}

export function usePost2ChatConversationsIdDelete<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['delete']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['chat']['conversations']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['delete']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2']['chat']['conversations']>['delete']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2']['chat']['conversations']>['delete']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost2ChatConversationsIdDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['delete']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2']['chat']['conversations']>['delete']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2']['chat']['conversations']>['delete']['post']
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
              ReturnType<(typeof client)['2']['chat']['conversations']>['delete']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2']['chat']['conversations']>['delete']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2'].chat
          .conversations(params)
          .delete.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet2ChatConversationsIdEventsKey(
  params: Parameters<(typeof client)['2']['chat']['conversations']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2']['chat']['conversations']>['events']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/chat/conversations/{id}/events', params, keyArgs] as const
}

export function useGet2ChatConversationsIdEvents<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['events']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['chat']['conversations']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['events']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2']['chat']['conversations']>['events']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2ChatConversationsIdEventsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['events']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].chat
          .conversations(params)
          .events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2ChatConversationsIdEvents<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['events']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['chat']['conversations']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['events']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2']['chat']['conversations']>['events']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2ChatConversationsIdEventsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['events']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].chat
          .conversations(params)
          .events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost2ChatConversationsIdInviteKey() {
  return ['2', '/2/chat/conversations/{id}/invite', 'POST'] as const
}

export function usePost2ChatConversationsIdInvite<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['invite']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['chat']['conversations']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['invite']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2']['chat']['conversations']>['invite']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2']['chat']['conversations']>['invite']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost2ChatConversationsIdInviteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['invite']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2']['chat']['conversations']>['invite']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2']['chat']['conversations']>['invite']['post']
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
              ReturnType<(typeof client)['2']['chat']['conversations']>['invite']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2']['chat']['conversations']>['invite']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2'].chat
          .conversations(params)
          .invite.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPost2ChatConversationsIdInviteDisableKey() {
  return ['2', '/2/chat/conversations/{id}/invite/disable', 'POST'] as const
}

export function usePost2ChatConversationsIdInviteDisable<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2']['chat']['conversations']>['invite']['disable']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['chat']['conversations']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2']['chat']['conversations']>['invite']['disable']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2']['chat']['conversations']>['invite']['disable']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2']['chat']['conversations']>['invite']['disable']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost2ChatConversationsIdInviteDisableKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2']['chat']['conversations']>['invite']['disable']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2']['chat']['conversations']>['invite']['disable']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2']['chat']['conversations']>['invite']['disable']['post']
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
              ReturnType<(typeof client)['2']['chat']['conversations']>['invite']['disable']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2']['chat']['conversations']>['invite']['disable']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2'].chat
          .conversations(params)
          .invite.disable.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet2ChatConversationsIdInvitesTokenKey(
  params: Parameters<(typeof client)['2']['chat']['conversations']>[0],
  params2: Parameters<ReturnType<(typeof client)['2']['chat']['conversations']>['invites']>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['invites']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/chat/conversations/{id}/invites/{token}', params, params2, keyArgs] as const
}

export function useGet2ChatConversationsIdInvitesToken<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['invites']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['chat']['conversations']>[0],
  params2: Parameters<ReturnType<(typeof client)['2']['chat']['conversations']>['invites']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['invites']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['invites']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2ChatConversationsIdInvitesTokenKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['invites']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].chat
          .conversations(params)
          .invites(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2ChatConversationsIdInvitesToken<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['invites']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['chat']['conversations']>[0],
  params2: Parameters<ReturnType<(typeof client)['2']['chat']['conversations']>['invites']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['invites']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['invites']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2ChatConversationsIdInvitesTokenKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['invites']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].chat
          .conversations(params)
          .invites(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost2ChatConversationsIdJoinRequestsKey() {
  return ['2', '/2/chat/conversations/{id}/join_requests', 'POST'] as const
}

export function usePost2ChatConversationsIdJoinRequests<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['join_requests']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['chat']['conversations']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2']['chat']['conversations']>['join_requests']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2']['chat']['conversations']>['join_requests']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2']['chat']['conversations']>['join_requests']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost2ChatConversationsIdJoinRequestsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2']['chat']['conversations']>['join_requests']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2']['chat']['conversations']>['join_requests']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2']['chat']['conversations']>['join_requests']['post']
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
              ReturnType<(typeof client)['2']['chat']['conversations']>['join_requests']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2']['chat']['conversations']>['join_requests']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2'].chat
          .conversations(params)
          .join_requests.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPost2ChatConversationsIdJoinRequestsRejectKey() {
  return ['2', '/2/chat/conversations/{id}/join_requests/reject', 'POST'] as const
}

export function usePost2ChatConversationsIdJoinRequestsReject<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2']['chat']['conversations']>['join_requests']['reject']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['chat']['conversations']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2']['chat']['conversations']
            >['join_requests']['reject']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client)['2']['chat']['conversations']
          >['join_requests']['reject']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client)['2']['chat']['conversations']
          >['join_requests']['reject']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost2ChatConversationsIdJoinRequestsRejectKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2']['chat']['conversations']
            >['join_requests']['reject']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client)['2']['chat']['conversations']
          >['join_requests']['reject']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client)['2']['chat']['conversations']
          >['join_requests']['reject']['post']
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
                (typeof client)['2']['chat']['conversations']
              >['join_requests']['reject']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client)['2']['chat']['conversations']
              >['join_requests']['reject']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2'].chat
          .conversations(params)
          .join_requests.reject.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPost2ChatConversationsIdKeysKey() {
  return ['2', '/2/chat/conversations/{id}/keys', 'POST'] as const
}

export function usePost2ChatConversationsIdKeys<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['keys']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['chat']['conversations']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['keys']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2']['chat']['conversations']>['keys']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2']['chat']['conversations']>['keys']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost2ChatConversationsIdKeysKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['keys']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2']['chat']['conversations']>['keys']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2']['chat']['conversations']>['keys']['post']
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
              ReturnType<(typeof client)['2']['chat']['conversations']>['keys']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2']['chat']['conversations']>['keys']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2'].chat
          .conversations(params)
          .keys.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPost2ChatConversationsIdMembersKey() {
  return ['2', '/2/chat/conversations/{id}/members', 'POST'] as const
}

export function usePost2ChatConversationsIdMembers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['members']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['chat']['conversations']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['members']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2']['chat']['conversations']>['members']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2']['chat']['conversations']>['members']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost2ChatConversationsIdMembersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['members']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2']['chat']['conversations']>['members']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2']['chat']['conversations']>['members']['post']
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
              ReturnType<(typeof client)['2']['chat']['conversations']>['members']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2']['chat']['conversations']>['members']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2'].chat
          .conversations(params)
          .members.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPost2ChatConversationsIdMembersRemoveKey() {
  return ['2', '/2/chat/conversations/{id}/members/remove', 'POST'] as const
}

export function usePost2ChatConversationsIdMembersRemove<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2']['chat']['conversations']>['members']['remove']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['chat']['conversations']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2']['chat']['conversations']>['members']['remove']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2']['chat']['conversations']>['members']['remove']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2']['chat']['conversations']>['members']['remove']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost2ChatConversationsIdMembersRemoveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2']['chat']['conversations']>['members']['remove']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2']['chat']['conversations']>['members']['remove']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2']['chat']['conversations']>['members']['remove']['post']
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
              ReturnType<(typeof client)['2']['chat']['conversations']>['members']['remove']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2']['chat']['conversations']>['members']['remove']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2'].chat
          .conversations(params)
          .members.remove.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPut2ChatConversationsIdMessageTtlKey() {
  return ['2', '/2/chat/conversations/{id}/message_ttl', 'PUT'] as const
}

export function usePut2ChatConversationsIdMessageTtl<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['message_ttl']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['chat']['conversations']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2']['chat']['conversations']>['message_ttl']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2']['chat']['conversations']>['message_ttl']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2']['chat']['conversations']>['message_ttl']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPut2ChatConversationsIdMessageTtlKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2']['chat']['conversations']>['message_ttl']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2']['chat']['conversations']>['message_ttl']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2']['chat']['conversations']>['message_ttl']['put']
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
              ReturnType<(typeof client)['2']['chat']['conversations']>['message_ttl']['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2']['chat']['conversations']>['message_ttl']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2'].chat
          .conversations(params)
          .message_ttl.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPost2ChatConversationsIdMessageTtlRemoveKey() {
  return ['2', '/2/chat/conversations/{id}/message_ttl/remove', 'POST'] as const
}

export function usePost2ChatConversationsIdMessageTtlRemove<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2']['chat']['conversations']>['message_ttl']['remove']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['chat']['conversations']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2']['chat']['conversations']
            >['message_ttl']['remove']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2']['chat']['conversations']>['message_ttl']['remove']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2']['chat']['conversations']>['message_ttl']['remove']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost2ChatConversationsIdMessageTtlRemoveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2']['chat']['conversations']
            >['message_ttl']['remove']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2']['chat']['conversations']>['message_ttl']['remove']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2']['chat']['conversations']>['message_ttl']['remove']['post']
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
                (typeof client)['2']['chat']['conversations']
              >['message_ttl']['remove']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client)['2']['chat']['conversations']
              >['message_ttl']['remove']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2'].chat
          .conversations(params)
          .message_ttl.remove.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPost2ChatConversationsIdMessagesKey() {
  return ['2', '/2/chat/conversations/{id}/messages', 'POST'] as const
}

export function usePost2ChatConversationsIdMessages<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['messages']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['chat']['conversations']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['messages']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2']['chat']['conversations']>['messages']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2']['chat']['conversations']>['messages']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost2ChatConversationsIdMessagesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['messages']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2']['chat']['conversations']>['messages']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2']['chat']['conversations']>['messages']['post']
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
              ReturnType<(typeof client)['2']['chat']['conversations']>['messages']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2']['chat']['conversations']>['messages']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2'].chat
          .conversations(params)
          .messages.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPost2ChatConversationsIdMessagesDeleteKey() {
  return ['2', '/2/chat/conversations/{id}/messages/delete', 'POST'] as const
}

export function usePost2ChatConversationsIdMessagesDelete<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2']['chat']['conversations']>['messages']['delete']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['chat']['conversations']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2']['chat']['conversations']>['messages']['delete']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2']['chat']['conversations']>['messages']['delete']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2']['chat']['conversations']>['messages']['delete']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost2ChatConversationsIdMessagesDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2']['chat']['conversations']>['messages']['delete']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2']['chat']['conversations']>['messages']['delete']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2']['chat']['conversations']>['messages']['delete']['post']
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
                (typeof client)['2']['chat']['conversations']
              >['messages']['delete']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client)['2']['chat']['conversations']
              >['messages']['delete']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2'].chat
          .conversations(params)
          .messages.delete.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPost2ChatConversationsIdMuteKey() {
  return ['2', '/2/chat/conversations/{id}/mute', 'POST'] as const
}

export function usePost2ChatConversationsIdMute<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['mute']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['chat']['conversations']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['mute']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2']['chat']['conversations']>['mute']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2']['chat']['conversations']>['mute']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost2ChatConversationsIdMuteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['mute']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2']['chat']['conversations']>['mute']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2']['chat']['conversations']>['mute']['post']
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
              ReturnType<(typeof client)['2']['chat']['conversations']>['mute']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2']['chat']['conversations']>['mute']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2'].chat
          .conversations(params)
          .mute.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet2ChatConversationsIdPinnedMessagesKey(
  params: Parameters<(typeof client)['2']['chat']['conversations']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2']['chat']['conversations']>['pinned_messages']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/chat/conversations/{id}/pinned_messages', params, keyArgs] as const
}

export function useGet2ChatConversationsIdPinnedMessages<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2']['chat']['conversations']>['pinned_messages']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['chat']['conversations']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2']['chat']['conversations']>['pinned_messages']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2']['chat']['conversations']>['pinned_messages']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2ChatConversationsIdPinnedMessagesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2']['chat']['conversations']>['pinned_messages']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].chat
          .conversations(params)
          .pinned_messages.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2ChatConversationsIdPinnedMessages<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2']['chat']['conversations']>['pinned_messages']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['chat']['conversations']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2']['chat']['conversations']>['pinned_messages']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2']['chat']['conversations']>['pinned_messages']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2ChatConversationsIdPinnedMessagesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2']['chat']['conversations']>['pinned_messages']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].chat
          .conversations(params)
          .pinned_messages.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost2ChatConversationsIdReadKey() {
  return ['2', '/2/chat/conversations/{id}/read', 'POST'] as const
}

export function usePost2ChatConversationsIdRead<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['read']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['chat']['conversations']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['read']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2']['chat']['conversations']>['read']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2']['chat']['conversations']>['read']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost2ChatConversationsIdReadKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['read']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2']['chat']['conversations']>['read']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2']['chat']['conversations']>['read']['post']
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
              ReturnType<(typeof client)['2']['chat']['conversations']>['read']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2']['chat']['conversations']>['read']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2'].chat
          .conversations(params)
          .read.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPut2ChatConversationsIdScreenCaptureKey() {
  return ['2', '/2/chat/conversations/{id}/screen_capture', 'PUT'] as const
}

export function usePut2ChatConversationsIdScreenCapture<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['screen_capture']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['chat']['conversations']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2']['chat']['conversations']>['screen_capture']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2']['chat']['conversations']>['screen_capture']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2']['chat']['conversations']>['screen_capture']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPut2ChatConversationsIdScreenCaptureKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2']['chat']['conversations']>['screen_capture']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2']['chat']['conversations']>['screen_capture']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2']['chat']['conversations']>['screen_capture']['put']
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
              ReturnType<(typeof client)['2']['chat']['conversations']>['screen_capture']['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2']['chat']['conversations']>['screen_capture']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2'].chat
          .conversations(params)
          .screen_capture.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPost2ChatConversationsIdTypingKey() {
  return ['2', '/2/chat/conversations/{id}/typing', 'POST'] as const
}

export function usePost2ChatConversationsIdTyping<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['typing']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['chat']['conversations']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['typing']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['2']['chat']['conversations']>['typing']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2']['chat']['conversations']>['typing']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost2ChatConversationsIdTypingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['typing']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['2']['chat']['conversations']>['typing']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2']['chat']['conversations']>['typing']['post']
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
              ReturnType<(typeof client)['2']['chat']['conversations']>['typing']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2']['chat']['conversations']>['typing']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2'].chat
          .conversations(params)
          .typing.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPost2ChatConversationsIdUnarchiveKey() {
  return ['2', '/2/chat/conversations/{id}/unarchive', 'POST'] as const
}

export function usePost2ChatConversationsIdUnarchive<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['unarchive']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['chat']['conversations']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['unarchive']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2']['chat']['conversations']>['unarchive']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2']['chat']['conversations']>['unarchive']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost2ChatConversationsIdUnarchiveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['unarchive']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2']['chat']['conversations']>['unarchive']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2']['chat']['conversations']>['unarchive']['post']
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
              ReturnType<(typeof client)['2']['chat']['conversations']>['unarchive']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2']['chat']['conversations']>['unarchive']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2'].chat
          .conversations(params)
          .unarchive.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPost2ChatConversationsIdUnmuteKey() {
  return ['2', '/2/chat/conversations/{id}/unmute', 'POST'] as const
}

export function usePost2ChatConversationsIdUnmute<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['unmute']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['chat']['conversations']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['unmute']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2']['chat']['conversations']>['unmute']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2']['chat']['conversations']>['unmute']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost2ChatConversationsIdUnmuteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['unmute']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2']['chat']['conversations']>['unmute']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2']['chat']['conversations']>['unmute']['post']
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
              ReturnType<(typeof client)['2']['chat']['conversations']>['unmute']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2']['chat']['conversations']>['unmute']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2'].chat
          .conversations(params)
          .unmute.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPost2ChatConversationsIdUnreadKey() {
  return ['2', '/2/chat/conversations/{id}/unread', 'POST'] as const
}

export function usePost2ChatConversationsIdUnread<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['unread']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['chat']['conversations']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['unread']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['2']['chat']['conversations']>['unread']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2']['chat']['conversations']>['unread']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost2ChatConversationsIdUnreadKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2']['chat']['conversations']>['unread']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['2']['chat']['conversations']>['unread']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2']['chat']['conversations']>['unread']['post']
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
              ReturnType<(typeof client)['2']['chat']['conversations']>['unread']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2']['chat']['conversations']>['unread']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2'].chat
          .conversations(params)
          .unread.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPost2ChatMediaUploadInitializeKey() {
  return ['2', '/2/chat/media/upload/initialize', 'POST'] as const
}

export function usePost2ChatMediaUploadInitialize<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2']['chat']['media']['upload']['initialize']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['chat']['media']['upload']['initialize']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['2']['chat']['media']['upload']['initialize']['post']>[0]
      options?: Parameters<(typeof client)['2']['chat']['media']['upload']['initialize']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost2ChatMediaUploadInitializeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['chat']['media']['upload']['initialize']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['2']['chat']['media']['upload']['initialize']['post']>[0]
        options?: Parameters<
          (typeof client)['2']['chat']['media']['upload']['initialize']['post']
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
              (typeof client)['2']['chat']['media']['upload']['initialize']['post']
            >[0]
            options?: Parameters<
              (typeof client)['2']['chat']['media']['upload']['initialize']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2'].chat.media.upload.initialize.post(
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

export function getPost2ChatMediaUploadIdAppendKey() {
  return ['2', '/2/chat/media/upload/{id}/append', 'POST'] as const
}

export function usePost2ChatMediaUploadIdAppend<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['chat']['media']['upload']>['append']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['chat']['media']['upload']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2']['chat']['media']['upload']>['append']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2']['chat']['media']['upload']>['append']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2']['chat']['media']['upload']>['append']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost2ChatMediaUploadIdAppendKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2']['chat']['media']['upload']>['append']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2']['chat']['media']['upload']>['append']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2']['chat']['media']['upload']>['append']['post']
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
              ReturnType<(typeof client)['2']['chat']['media']['upload']>['append']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2']['chat']['media']['upload']>['append']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2'].chat.media
          .upload(params)
          .append.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPost2ChatMediaUploadIdFinalizeKey() {
  return ['2', '/2/chat/media/upload/{id}/finalize', 'POST'] as const
}

export function usePost2ChatMediaUploadIdFinalize<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['chat']['media']['upload']>['finalize']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['chat']['media']['upload']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2']['chat']['media']['upload']>['finalize']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2']['chat']['media']['upload']>['finalize']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2']['chat']['media']['upload']>['finalize']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost2ChatMediaUploadIdFinalizeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2']['chat']['media']['upload']>['finalize']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2']['chat']['media']['upload']>['finalize']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2']['chat']['media']['upload']>['finalize']['post']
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
              ReturnType<(typeof client)['2']['chat']['media']['upload']>['finalize']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2']['chat']['media']['upload']>['finalize']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2'].chat.media
          .upload(params)
          .finalize.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet2ChatMediaIdMediaHashKeyKey(
  params: Parameters<(typeof client)['2']['chat']['media']>[0],
  params2: Parameters<ReturnType<(typeof client)['2']['chat']['media']>>[0],
) {
  return ['2', '/2/chat/media/{id}/{media_hash_key}', params, params2] as const
}

export function useGet2ChatMediaIdMediaHashKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2']['chat']['media']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['chat']['media']>[0],
  params2: Parameters<ReturnType<(typeof client)['2']['chat']['media']>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['2']['chat']['media']>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<(typeof client)['2']['chat']['media']>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2ChatMediaIdMediaHashKeyKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['2']['chat']['media']>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].chat.media(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2ChatMediaIdMediaHashKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2']['chat']['media']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['chat']['media']>[0],
  params2: Parameters<ReturnType<(typeof client)['2']['chat']['media']>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['2']['chat']['media']>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<(typeof client)['2']['chat']['media']>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2ChatMediaIdMediaHashKeyKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['2']['chat']['media']>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].chat.media(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet2ChatMessageRequestsKey(
  options?: Parameters<(typeof client)['2']['chat']['message_requests']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/chat/message_requests', keyArgs] as const
}

export function useGet2ChatMessageRequests<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['chat']['message_requests']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['chat']['message_requests']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2']['chat']['message_requests']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2ChatMessageRequestsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['chat']['message_requests']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].chat.message_requests.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2ChatMessageRequests<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['chat']['message_requests']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['chat']['message_requests']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2']['chat']['message_requests']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2ChatMessageRequestsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['chat']['message_requests']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].chat.message_requests.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet2ChatMessageRequestsIdKey(
  params: Parameters<(typeof client)['2']['chat']['message_requests']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['chat']['message_requests']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/chat/message_requests/{id}', params, keyArgs] as const
}

export function useGet2ChatMessageRequestsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['chat']['message_requests']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['chat']['message_requests']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['chat']['message_requests']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['chat']['message_requests']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2ChatMessageRequestsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['chat']['message_requests']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].chat.message_requests(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2ChatMessageRequestsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['chat']['message_requests']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['chat']['message_requests']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['chat']['message_requests']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['chat']['message_requests']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2ChatMessageRequestsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['chat']['message_requests']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].chat.message_requests(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost2ChatMessageRequestsIdAcceptKey() {
  return ['2', '/2/chat/message_requests/{id}/accept', 'POST'] as const
}

export function usePost2ChatMessageRequestsIdAccept<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['chat']['message_requests']>['accept']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['chat']['message_requests']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2']['chat']['message_requests']>['accept']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['2']['chat']['message_requests']>['accept']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2']['chat']['message_requests']>['accept']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost2ChatMessageRequestsIdAcceptKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2']['chat']['message_requests']>['accept']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['2']['chat']['message_requests']>['accept']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2']['chat']['message_requests']>['accept']['post']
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
              ReturnType<(typeof client)['2']['chat']['message_requests']>['accept']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2']['chat']['message_requests']>['accept']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2'].chat
          .message_requests(params)
          .accept.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet2ChatSettingsKey(
  options?: Parameters<(typeof client)['2']['chat']['settings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/chat/settings', keyArgs] as const
}

export function useGet2ChatSettings<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['chat']['settings']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['chat']['settings']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2']['chat']['settings']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2ChatSettingsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['chat']['settings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].chat.settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2ChatSettings<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['chat']['settings']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['chat']['settings']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2']['chat']['settings']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2ChatSettingsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['chat']['settings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].chat.settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPut2ChatSettingsKey() {
  return ['2', '/2/chat/settings', 'PUT'] as const
}

export function usePut2ChatSettings<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['chat']['settings']['put']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['chat']['settings']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['2']['chat']['settings']['put']>[0]
      options?: Parameters<(typeof client)['2']['chat']['settings']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPut2ChatSettingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['chat']['settings']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['2']['chat']['settings']['put']>[0]
        options?: Parameters<(typeof client)['2']['chat']['settings']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['2']['chat']['settings']['put']>[0]
            options?: Parameters<(typeof client)['2']['chat']['settings']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2'].chat.settings.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet2CommunitiesSearchKey(
  options: Parameters<(typeof client)['2']['communities']['search']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/communities/search', keyArgs] as const
}

export function useGet2CommunitiesSearch<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['communities']['search']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['communities']['search']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['2']['communities']['search']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2CommunitiesSearchKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['communities']['search']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].communities.search.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2CommunitiesSearch<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['communities']['search']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['communities']['search']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['2']['communities']['search']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2CommunitiesSearchKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['communities']['search']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].communities.search.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet2CommunitiesIdKey(
  params: Parameters<(typeof client)['2']['communities']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['communities']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/communities/{id}', params, keyArgs] as const
}

export function useGet2CommunitiesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['communities']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['communities']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['communities']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['communities']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2CommunitiesIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['communities']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].communities(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2CommunitiesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['communities']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['communities']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['communities']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['communities']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2CommunitiesIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['communities']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].communities(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet2ComplianceJobsKey(
  options: Parameters<(typeof client)['2']['compliance']['jobs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/compliance/jobs', keyArgs] as const
}

export function useGet2ComplianceJobs<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['compliance']['jobs']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['compliance']['jobs']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['2']['compliance']['jobs']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2ComplianceJobsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['compliance']['jobs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].compliance.jobs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2ComplianceJobs<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['compliance']['jobs']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['compliance']['jobs']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['2']['compliance']['jobs']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2ComplianceJobsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['compliance']['jobs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].compliance.jobs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost2ComplianceJobsKey() {
  return ['2', '/2/compliance/jobs', 'POST'] as const
}

export function usePost2ComplianceJobs<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['compliance']['jobs']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['compliance']['jobs']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['2']['compliance']['jobs']['post']>[0]
      options?: Parameters<(typeof client)['2']['compliance']['jobs']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost2ComplianceJobsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['compliance']['jobs']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['2']['compliance']['jobs']['post']>[0]
        options?: Parameters<(typeof client)['2']['compliance']['jobs']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['2']['compliance']['jobs']['post']>[0]
            options?: Parameters<(typeof client)['2']['compliance']['jobs']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2'].compliance.jobs.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet2ComplianceJobsIdKey(
  params: Parameters<(typeof client)['2']['compliance']['jobs']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['compliance']['jobs']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/compliance/jobs/{id}', params, keyArgs] as const
}

export function useGet2ComplianceJobsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['compliance']['jobs']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['compliance']['jobs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['compliance']['jobs']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['compliance']['jobs']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2ComplianceJobsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['compliance']['jobs']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].compliance.jobs(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2ComplianceJobsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['compliance']['jobs']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['compliance']['jobs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['compliance']['jobs']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['compliance']['jobs']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2ComplianceJobsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['compliance']['jobs']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].compliance.jobs(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDelete2ComplianceJobsIdKey() {
  return ['2', '/2/compliance/jobs/{id}', 'DELETE'] as const
}

export function useDelete2ComplianceJobsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['compliance']['jobs']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['compliance']['jobs']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['compliance']['jobs']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['2']['compliance']['jobs']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['2']['compliance']['jobs']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDelete2ComplianceJobsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['compliance']['jobs']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['2']['compliance']['jobs']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['2']['compliance']['jobs']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client)['2']['compliance']['jobs']>['delete']>[0]
            options?: Parameters<
              ReturnType<(typeof client)['2']['compliance']['jobs']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2'].compliance
          .jobs(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet2ComplianceJobsIdDownloadKey(
  params: Parameters<(typeof client)['2']['compliance']['jobs']>[0],
  options: Parameters<ReturnType<(typeof client)['2']['compliance']['jobs']>['download']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/compliance/jobs/{id}/download', params, keyArgs] as const
}

export function useGet2ComplianceJobsIdDownload<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['compliance']['jobs']>['download']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['compliance']['jobs']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2']['compliance']['jobs']>['download']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<(typeof client)['2']['compliance']['jobs']>['download']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2ComplianceJobsIdDownloadKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2']['compliance']['jobs']>['download']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].compliance
          .jobs(params)
          .download.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2ComplianceJobsIdDownload<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['compliance']['jobs']>['download']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['compliance']['jobs']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2']['compliance']['jobs']>['download']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<(typeof client)['2']['compliance']['jobs']>['download']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2ComplianceJobsIdDownloadKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2']['compliance']['jobs']>['download']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].compliance
          .jobs(params)
          .download.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPut2ComplianceJobsIdUploadKey() {
  return ['2', '/2/compliance/jobs/{id}/upload', 'PUT'] as const
}

export function usePut2ComplianceJobsIdUpload<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['compliance']['jobs']>['upload']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['compliance']['jobs']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2']['compliance']['jobs']>['upload']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['2']['compliance']['jobs']>['upload']['put']>[0]
        options: Parameters<
          ReturnType<(typeof client)['2']['compliance']['jobs']>['upload']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPut2ComplianceJobsIdUploadKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2']['compliance']['jobs']>['upload']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['2']['compliance']['jobs']>['upload']['put']>[0]
        options: Parameters<
          ReturnType<(typeof client)['2']['compliance']['jobs']>['upload']['put']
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
              ReturnType<(typeof client)['2']['compliance']['jobs']>['upload']['put']
            >[0]
            options: Parameters<
              ReturnType<(typeof client)['2']['compliance']['jobs']>['upload']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2'].compliance
          .jobs(params)
          .upload.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet2ConnectionsKey(
  options?: Parameters<(typeof client)['2']['connections']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/connections', keyArgs] as const
}

export function useGet2Connections<
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['connections']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['connections']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2']['connections']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2ConnectionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['connections']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].connections.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2Connections<
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['connections']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['connections']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2']['connections']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2ConnectionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['connections']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].connections.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDelete2ConnectionsKey() {
  return ['2', '/2/connections', 'DELETE'] as const
}

export function useDelete2Connections<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['connections']['delete']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['connections']['delete']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['2']['connections']['delete']>[0]
      options?: Parameters<(typeof client)['2']['connections']['delete']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDelete2ConnectionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['connections']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['2']['connections']['delete']>[0]
        options?: Parameters<(typeof client)['2']['connections']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['2']['connections']['delete']>[0]
            options?: Parameters<(typeof client)['2']['connections']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2'].connections.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDelete2ConnectionsAllKey() {
  return ['2', '/2/connections/all', 'DELETE'] as const
}

export function useDelete2ConnectionsAll<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['connections']['all']['delete']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['connections']['all']['delete']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client)['2']['connections']['all']['delete']>[0]
      options?: Parameters<(typeof client)['2']['connections']['all']['delete']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDelete2ConnectionsAllKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['connections']['all']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client)['2']['connections']['all']['delete']>[0]
        options?: Parameters<(typeof client)['2']['connections']['all']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client)['2']['connections']['all']['delete']>[0]
            options?: Parameters<(typeof client)['2']['connections']['all']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2'].connections.all.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDelete2ConnectionsEndpointIdKey() {
  return ['2', '/2/connections/{endpoint_id}', 'DELETE'] as const
}

export function useDelete2ConnectionsEndpointId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['connections']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['connections']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['connections']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['2']['connections']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['2']['connections']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDelete2ConnectionsEndpointIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['connections']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['2']['connections']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['2']['connections']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client)['2']['connections']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['2']['connections']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2'].connections(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPost2DmConversationsKey() {
  return ['2', '/2/dm_conversations', 'POST'] as const
}

export function usePost2DmConversations<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['dm_conversations']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['dm_conversations']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['2']['dm_conversations']['post']>[0]
      options?: Parameters<(typeof client)['2']['dm_conversations']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost2DmConversationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['dm_conversations']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['2']['dm_conversations']['post']>[0]
        options?: Parameters<(typeof client)['2']['dm_conversations']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['2']['dm_conversations']['post']>[0]
            options?: Parameters<(typeof client)['2']['dm_conversations']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2'].dm_conversations.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet2DmConversationsMediaDmIdMediaIdResourceIdKey(
  params: Parameters<(typeof client)['2']['dm_conversations']['media']>[0],
  params2: Parameters<ReturnType<(typeof client)['2']['dm_conversations']['media']>>[0],
  params3: Parameters<ReturnType<ReturnType<(typeof client)['2']['dm_conversations']['media']>>>[0],
) {
  return [
    '2',
    '/2/dm_conversations/media/{dm_id}/{media_id}/{resource_id}',
    params,
    params2,
    params3,
  ] as const
}

export function useGet2DmConversationsMediaDmIdMediaIdResourceId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<(typeof client)['2']['dm_conversations']['media']>>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['dm_conversations']['media']>[0],
  params2: Parameters<ReturnType<(typeof client)['2']['dm_conversations']['media']>>[0],
  params3: Parameters<ReturnType<ReturnType<(typeof client)['2']['dm_conversations']['media']>>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<(typeof client)['2']['dm_conversations']['media']>>
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<(typeof client)['2']['dm_conversations']['media']>>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2DmConversationsMediaDmIdMediaIdResourceIdKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<(typeof client)['2']['dm_conversations']['media']>>
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].dm_conversations
          .media(params)(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2DmConversationsMediaDmIdMediaIdResourceId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<(typeof client)['2']['dm_conversations']['media']>>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['dm_conversations']['media']>[0],
  params2: Parameters<ReturnType<(typeof client)['2']['dm_conversations']['media']>>[0],
  params3: Parameters<ReturnType<ReturnType<(typeof client)['2']['dm_conversations']['media']>>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<(typeof client)['2']['dm_conversations']['media']>>
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<(typeof client)['2']['dm_conversations']['media']>>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2DmConversationsMediaDmIdMediaIdResourceIdKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<(typeof client)['2']['dm_conversations']['media']>>
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].dm_conversations
          .media(params)(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet2DmConversationsWithParticipantIdDmEventsKey(
  params: Parameters<(typeof client)['2']['dm_conversations']['with']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2']['dm_conversations']['with']>['dm_events']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/dm_conversations/with/{participant_id}/dm_events', params, keyArgs] as const
}

export function useGet2DmConversationsWithParticipantIdDmEvents<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['dm_conversations']['with']>['dm_events']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['dm_conversations']['with']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2']['dm_conversations']['with']>['dm_events']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2']['dm_conversations']['with']>['dm_events']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2DmConversationsWithParticipantIdDmEventsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2']['dm_conversations']['with']>['dm_events']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].dm_conversations
          .with(params)
          .dm_events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2DmConversationsWithParticipantIdDmEvents<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['dm_conversations']['with']>['dm_events']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['dm_conversations']['with']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2']['dm_conversations']['with']>['dm_events']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2']['dm_conversations']['with']>['dm_events']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2DmConversationsWithParticipantIdDmEventsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2']['dm_conversations']['with']>['dm_events']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].dm_conversations
          .with(params)
          .dm_events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost2DmConversationsWithParticipantIdMessagesKey() {
  return ['2', '/2/dm_conversations/with/{participant_id}/messages', 'POST'] as const
}

export function usePost2DmConversationsWithParticipantIdMessages<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['dm_conversations']['with']>['messages']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['dm_conversations']['with']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2']['dm_conversations']['with']>['messages']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2']['dm_conversations']['with']>['messages']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2']['dm_conversations']['with']>['messages']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost2DmConversationsWithParticipantIdMessagesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2']['dm_conversations']['with']>['messages']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2']['dm_conversations']['with']>['messages']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2']['dm_conversations']['with']>['messages']['post']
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
              ReturnType<(typeof client)['2']['dm_conversations']['with']>['messages']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2']['dm_conversations']['with']>['messages']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2'].dm_conversations
          .with(params)
          .messages.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPost2DmConversationsDmConversationIdMessagesKey() {
  return ['2', '/2/dm_conversations/{dm_conversation_id}/messages', 'POST'] as const
}

export function usePost2DmConversationsDmConversationIdMessages<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['dm_conversations']>['messages']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['dm_conversations']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2']['dm_conversations']>['messages']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2']['dm_conversations']>['messages']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2']['dm_conversations']>['messages']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost2DmConversationsDmConversationIdMessagesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2']['dm_conversations']>['messages']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2']['dm_conversations']>['messages']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2']['dm_conversations']>['messages']['post']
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
              ReturnType<(typeof client)['2']['dm_conversations']>['messages']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2']['dm_conversations']>['messages']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2']
          .dm_conversations(params)
          .messages.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet2DmConversationsIdDmEventsKey(
  params: Parameters<(typeof client)['2']['dm_conversations']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['dm_conversations']>['dm_events']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/dm_conversations/{id}/dm_events', params, keyArgs] as const
}

export function useGet2DmConversationsIdDmEvents<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['dm_conversations']>['dm_events']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['dm_conversations']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2']['dm_conversations']>['dm_events']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2']['dm_conversations']>['dm_events']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2DmConversationsIdDmEventsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2']['dm_conversations']>['dm_events']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2']
          .dm_conversations(params)
          .dm_events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2DmConversationsIdDmEvents<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['dm_conversations']>['dm_events']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['dm_conversations']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2']['dm_conversations']>['dm_events']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2']['dm_conversations']>['dm_events']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2DmConversationsIdDmEventsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2']['dm_conversations']>['dm_events']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2']
          .dm_conversations(params)
          .dm_events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet2DmEventsKey(
  options?: Parameters<(typeof client)['2']['dm_events']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/dm_events', keyArgs] as const
}

export function useGet2DmEvents<
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['dm_events']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['2']['dm_events']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2']['dm_events']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2DmEventsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['dm_events']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].dm_events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2DmEvents<
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['dm_events']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['2']['dm_events']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2']['dm_events']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2DmEventsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['dm_events']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].dm_events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet2DmEventsEventIdKey(
  params: Parameters<(typeof client)['2']['dm_events']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['dm_events']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/dm_events/{event_id}', params, keyArgs] as const
}

export function useGet2DmEventsEventId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['dm_events']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['dm_events']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['dm_events']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['dm_events']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2DmEventsEventIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['dm_events']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].dm_events(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2DmEventsEventId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['dm_events']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['dm_events']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['dm_events']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['dm_events']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2DmEventsEventIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['dm_events']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].dm_events(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDelete2DmEventsEventIdKey() {
  return ['2', '/2/dm_events/{event_id}', 'DELETE'] as const
}

export function useDelete2DmEventsEventId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['dm_events']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['dm_events']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['dm_events']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['2']['dm_events']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['2']['dm_events']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDelete2DmEventsEventIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['dm_events']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['2']['dm_events']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['2']['dm_events']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client)['2']['dm_events']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['2']['dm_events']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2'].dm_events(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet2LikesComplianceStreamKey(
  options?: Parameters<(typeof client)['2']['likes']['compliance']['stream']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/likes/compliance/stream', keyArgs] as const
}

export function useGet2LikesComplianceStream<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['likes']['compliance']['stream']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['likes']['compliance']['stream']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2']['likes']['compliance']['stream']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2LikesComplianceStreamKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['likes']['compliance']['stream']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].likes.compliance.stream.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2LikesComplianceStream<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['likes']['compliance']['stream']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['likes']['compliance']['stream']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2']['likes']['compliance']['stream']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2LikesComplianceStreamKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['likes']['compliance']['stream']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].likes.compliance.stream.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet2LikesFirehoseStreamKey(
  options: Parameters<(typeof client)['2']['likes']['firehose']['stream']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/likes/firehose/stream', keyArgs] as const
}

export function useGet2LikesFirehoseStream<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['likes']['firehose']['stream']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['likes']['firehose']['stream']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['2']['likes']['firehose']['stream']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2LikesFirehoseStreamKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['likes']['firehose']['stream']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].likes.firehose.stream.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2LikesFirehoseStream<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['likes']['firehose']['stream']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['likes']['firehose']['stream']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['2']['likes']['firehose']['stream']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2LikesFirehoseStreamKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['likes']['firehose']['stream']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].likes.firehose.stream.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet2LikesSample10StreamKey(
  options: Parameters<(typeof client)['2']['likes']['sample10']['stream']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/likes/sample10/stream', keyArgs] as const
}

export function useGet2LikesSample10Stream<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['likes']['sample10']['stream']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['likes']['sample10']['stream']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['2']['likes']['sample10']['stream']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2LikesSample10StreamKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['likes']['sample10']['stream']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].likes.sample10.stream.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2LikesSample10Stream<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['likes']['sample10']['stream']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['likes']['sample10']['stream']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['2']['likes']['sample10']['stream']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2LikesSample10StreamKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['likes']['sample10']['stream']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].likes.sample10.stream.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost2ListsKey() {
  return ['2', '/2/lists', 'POST'] as const
}

export function usePost2Lists<
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['lists']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['2']['lists']['post']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['2']['lists']['post']>[0]
      options?: Parameters<(typeof client)['2']['lists']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost2ListsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<(typeof client)['2']['lists']['post']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['2']['lists']['post']>[0]
        options?: Parameters<(typeof client)['2']['lists']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['2']['lists']['post']>[0]
            options?: Parameters<(typeof client)['2']['lists']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2'].lists.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet2ListsIdKey(
  params: Parameters<(typeof client)['2']['lists']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['lists']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/lists/{id}', params, keyArgs] as const
}

export function useGet2ListsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['lists']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['lists']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2ListsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].lists(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2ListsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['lists']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['lists']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2ListsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].lists(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPut2ListsIdKey() {
  return ['2', '/2/lists/{id}', 'PUT'] as const
}

export function usePut2ListsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['lists']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['2']['lists']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['2']['lists']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPut2ListsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['2']['lists']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['2']['lists']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['2']['lists']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client)['2']['lists']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2'].lists(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDelete2ListsIdKey() {
  return ['2', '/2/lists/{id}', 'DELETE'] as const
}

export function useDelete2ListsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['lists']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['2']['lists']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['2']['lists']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDelete2ListsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['2']['lists']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['2']['lists']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client)['2']['lists']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['2']['lists']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2'].lists(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet2ListsIdFollowersKey(
  params: Parameters<(typeof client)['2']['lists']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['lists']>['followers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/lists/{id}/followers', params, keyArgs] as const
}

export function useGet2ListsIdFollowers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['followers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['lists']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['followers']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['lists']>['followers']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2ListsIdFollowersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['followers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].lists(params).followers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2ListsIdFollowers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['followers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['lists']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['followers']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['lists']>['followers']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2ListsIdFollowersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['followers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].lists(params).followers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet2ListsIdMembersKey(
  params: Parameters<(typeof client)['2']['lists']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['lists']>['members']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/lists/{id}/members', params, keyArgs] as const
}

export function useGet2ListsIdMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['lists']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['members']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['lists']>['members']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2ListsIdMembersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['members']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].lists(params).members.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2ListsIdMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['lists']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['members']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['lists']>['members']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2ListsIdMembersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['members']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].lists(params).members.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost2ListsIdMembersKey() {
  return ['2', '/2/lists/{id}/members', 'POST'] as const
}

export function usePost2ListsIdMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['members']['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['lists']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['members']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['2']['lists']>['members']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['2']['lists']>['members']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost2ListsIdMembersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['members']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['2']['lists']>['members']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['2']['lists']>['members']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['2']['lists']>['members']['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['2']['lists']>['members']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2'].lists(params).members.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDelete2ListsIdMembersUserIdKey() {
  return ['2', '/2/lists/{id}/members/{user_id}', 'DELETE'] as const
}

export function useDelete2ListsIdMembersUserId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2']['lists']>['members']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['lists']>[0],
  params2: Parameters<ReturnType<(typeof client)['2']['lists']>['members']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['2']['lists']>['members']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client)['2']['lists']>['members']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['2']['lists']>['members']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDelete2ListsIdMembersUserIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['2']['lists']>['members']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client)['2']['lists']>['members']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['2']['lists']>['members']>['delete']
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
              ReturnType<ReturnType<(typeof client)['2']['lists']>['members']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['2']['lists']>['members']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2']
          .lists(params)
          .members(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet2ListsIdTweetsKey(
  params: Parameters<(typeof client)['2']['lists']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['lists']>['tweets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/lists/{id}/tweets', params, keyArgs] as const
}

export function useGet2ListsIdTweets<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['tweets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['lists']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['tweets']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['lists']>['tweets']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2ListsIdTweetsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['tweets']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].lists(params).tweets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2ListsIdTweets<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['tweets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['lists']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['tweets']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['lists']>['tweets']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2ListsIdTweetsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['lists']>['tweets']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].lists(params).tweets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet2MediaKey(options: Parameters<(typeof client)['2']['media']['get']>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/media', keyArgs] as const
}

export function useGet2Media<
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['media']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['2']['media']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['2']['media']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2MediaKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<(typeof client)['2']['media']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].media.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2Media<
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['media']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['2']['media']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['2']['media']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2MediaKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<(typeof client)['2']['media']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].media.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost2MediaAmplifyPostsKey() {
  return ['2', '/2/media/amplify/posts', 'POST'] as const
}

export function usePost2MediaAmplifyPosts<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['media']['amplify']['posts']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['media']['amplify']['posts']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['2']['media']['amplify']['posts']['post']>[0]
      options?: Parameters<(typeof client)['2']['media']['amplify']['posts']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost2MediaAmplifyPostsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['media']['amplify']['posts']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['2']['media']['amplify']['posts']['post']>[0]
        options?: Parameters<(typeof client)['2']['media']['amplify']['posts']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['2']['media']['amplify']['posts']['post']>[0]
            options?: Parameters<(typeof client)['2']['media']['amplify']['posts']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2'].media.amplify.posts.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet2MediaAmplifyProgramsKey() {
  return ['2', '/2/media/amplify/programs'] as const
}

export function useGet2MediaAmplifyPrograms<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['media']['amplify']['programs']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['media']['amplify']['programs']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2']['media']['amplify']['programs']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2MediaAmplifyProgramsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['media']['amplify']['programs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].media.amplify.programs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2MediaAmplifyPrograms<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['media']['amplify']['programs']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['media']['amplify']['programs']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2']['media']['amplify']['programs']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2MediaAmplifyProgramsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['media']['amplify']['programs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].media.amplify.programs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet2MediaAmplifyProgramsProgramIdKey(
  params: Parameters<(typeof client)['2']['media']['amplify']['programs']>[0],
) {
  return ['2', '/2/media/amplify/programs/{program_id}', params] as const
}

export function useGet2MediaAmplifyProgramsProgramId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['media']['amplify']['programs']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['media']['amplify']['programs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2']['media']['amplify']['programs']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['media']['amplify']['programs']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2MediaAmplifyProgramsProgramIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2']['media']['amplify']['programs']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].media.amplify.programs(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2MediaAmplifyProgramsProgramId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['media']['amplify']['programs']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['media']['amplify']['programs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2']['media']['amplify']['programs']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['media']['amplify']['programs']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2MediaAmplifyProgramsProgramIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2']['media']['amplify']['programs']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].media.amplify.programs(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet2MediaAmplifyProgramsProgramIdPostsKey(
  params: Parameters<(typeof client)['2']['media']['amplify']['programs']>[0],
) {
  return ['2', '/2/media/amplify/programs/{program_id}/posts', params] as const
}

export function useGet2MediaAmplifyProgramsProgramIdPosts<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['media']['amplify']['programs']>['posts']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['media']['amplify']['programs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2']['media']['amplify']['programs']>['posts']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2']['media']['amplify']['programs']>['posts']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2MediaAmplifyProgramsProgramIdPostsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2']['media']['amplify']['programs']>['posts']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].media.amplify
          .programs(params)
          .posts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2MediaAmplifyProgramsProgramIdPosts<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['media']['amplify']['programs']>['posts']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['media']['amplify']['programs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2']['media']['amplify']['programs']>['posts']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2']['media']['amplify']['programs']>['posts']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2MediaAmplifyProgramsProgramIdPostsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2']['media']['amplify']['programs']>['posts']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].media.amplify
          .programs(params)
          .posts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet2MediaAnalyticsKey(
  options: Parameters<(typeof client)['2']['media']['analytics']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/media/analytics', keyArgs] as const
}

export function useGet2MediaAnalytics<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['media']['analytics']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['media']['analytics']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['2']['media']['analytics']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2MediaAnalyticsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['media']['analytics']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].media.analytics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2MediaAnalytics<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['media']['analytics']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['media']['analytics']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['2']['media']['analytics']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2MediaAnalyticsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['media']['analytics']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].media.analytics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost2MediaLibraryKey() {
  return ['2', '/2/media/library', 'POST'] as const
}

export function usePost2MediaLibrary<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['media']['library']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['media']['library']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['2']['media']['library']['post']>[0]
      options?: Parameters<(typeof client)['2']['media']['library']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost2MediaLibraryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['media']['library']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['2']['media']['library']['post']>[0]
        options?: Parameters<(typeof client)['2']['media']['library']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['2']['media']['library']['post']>[0]
            options?: Parameters<(typeof client)['2']['media']['library']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2'].media.library.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet2MediaLibraryCategoriesKey(
  options?: Parameters<(typeof client)['2']['media']['library']['categories']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/media/library/categories', keyArgs] as const
}

export function useGet2MediaLibraryCategories<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['media']['library']['categories']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['media']['library']['categories']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2']['media']['library']['categories']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2MediaLibraryCategoriesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['media']['library']['categories']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].media.library.categories.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2MediaLibraryCategories<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['media']['library']['categories']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['media']['library']['categories']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2']['media']['library']['categories']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2MediaLibraryCategoriesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['media']['library']['categories']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].media.library.categories.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPut2MediaLibraryMediaKeyKey() {
  return ['2', '/2/media/library/{media_key}', 'PUT'] as const
}

export function usePut2MediaLibraryMediaKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['media']['library']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['media']['library']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['media']['library']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['2']['media']['library']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['2']['media']['library']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPut2MediaLibraryMediaKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['media']['library']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['2']['media']['library']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['2']['media']['library']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['2']['media']['library']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client)['2']['media']['library']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2'].media.library(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDelete2MediaLibraryMediaKeyKey() {
  return ['2', '/2/media/library/{media_key}', 'DELETE'] as const
}

export function useDelete2MediaLibraryMediaKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['media']['library']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['media']['library']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['media']['library']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['2']['media']['library']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['2']['media']['library']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDelete2MediaLibraryMediaKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['media']['library']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['2']['media']['library']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['2']['media']['library']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['2']['media']['library']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['2']['media']['library']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2'].media
          .library(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPost2MediaMetadataKey() {
  return ['2', '/2/media/metadata', 'POST'] as const
}

export function usePost2MediaMetadata<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['media']['metadata']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['media']['metadata']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['2']['media']['metadata']['post']>[0]
      options?: Parameters<(typeof client)['2']['media']['metadata']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost2MediaMetadataKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['media']['metadata']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['2']['media']['metadata']['post']>[0]
        options?: Parameters<(typeof client)['2']['media']['metadata']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['2']['media']['metadata']['post']>[0]
            options?: Parameters<(typeof client)['2']['media']['metadata']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2'].media.metadata.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPost2MediaSubtitlesKey() {
  return ['2', '/2/media/subtitles', 'POST'] as const
}

export function usePost2MediaSubtitles<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['media']['subtitles']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['media']['subtitles']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['2']['media']['subtitles']['post']>[0]
      options?: Parameters<(typeof client)['2']['media']['subtitles']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost2MediaSubtitlesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['media']['subtitles']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['2']['media']['subtitles']['post']>[0]
        options?: Parameters<(typeof client)['2']['media']['subtitles']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['2']['media']['subtitles']['post']>[0]
            options?: Parameters<(typeof client)['2']['media']['subtitles']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2'].media.subtitles.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDelete2MediaSubtitlesKey() {
  return ['2', '/2/media/subtitles', 'DELETE'] as const
}

export function useDelete2MediaSubtitles<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['media']['subtitles']['delete']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['media']['subtitles']['delete']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['2']['media']['subtitles']['delete']>[0]
      options?: Parameters<(typeof client)['2']['media']['subtitles']['delete']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDelete2MediaSubtitlesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['media']['subtitles']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['2']['media']['subtitles']['delete']>[0]
        options?: Parameters<(typeof client)['2']['media']['subtitles']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['2']['media']['subtitles']['delete']>[0]
            options?: Parameters<(typeof client)['2']['media']['subtitles']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2'].media.subtitles.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet2MediaUploadKey(
  options: Parameters<(typeof client)['2']['media']['upload']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/media/upload', keyArgs] as const
}

export function useGet2MediaUpload<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['media']['upload']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['media']['upload']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['2']['media']['upload']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2MediaUploadKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['media']['upload']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].media.upload.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2MediaUpload<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['media']['upload']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['media']['upload']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['2']['media']['upload']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2MediaUploadKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['media']['upload']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].media.upload.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost2MediaUploadKey() {
  return ['2', '/2/media/upload', 'POST'] as const
}

export function usePost2MediaUpload<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['media']['upload']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['media']['upload']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['2']['media']['upload']['post']>[0]
      options?: Parameters<(typeof client)['2']['media']['upload']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost2MediaUploadKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['media']['upload']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['2']['media']['upload']['post']>[0]
        options?: Parameters<(typeof client)['2']['media']['upload']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['2']['media']['upload']['post']>[0]
            options?: Parameters<(typeof client)['2']['media']['upload']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2'].media.upload.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPost2MediaUploadInitializeKey() {
  return ['2', '/2/media/upload/initialize', 'POST'] as const
}

export function usePost2MediaUploadInitialize<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['media']['upload']['initialize']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['media']['upload']['initialize']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['2']['media']['upload']['initialize']['post']>[0]
      options?: Parameters<(typeof client)['2']['media']['upload']['initialize']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost2MediaUploadInitializeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['media']['upload']['initialize']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['2']['media']['upload']['initialize']['post']>[0]
        options?: Parameters<(typeof client)['2']['media']['upload']['initialize']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['2']['media']['upload']['initialize']['post']>[0]
            options?: Parameters<(typeof client)['2']['media']['upload']['initialize']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2'].media.upload.initialize.post(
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

export function getPost2MediaUploadIdAppendKey() {
  return ['2', '/2/media/upload/{id}/append', 'POST'] as const
}

export function usePost2MediaUploadIdAppend<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['media']['upload']>['append']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['media']['upload']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['media']['upload']>['append']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['2']['media']['upload']>['append']['post']>[0]
        options?: Parameters<
          ReturnType<(typeof client)['2']['media']['upload']>['append']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost2MediaUploadIdAppendKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['media']['upload']>['append']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['2']['media']['upload']>['append']['post']>[0]
        options?: Parameters<
          ReturnType<(typeof client)['2']['media']['upload']>['append']['post']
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
              ReturnType<(typeof client)['2']['media']['upload']>['append']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2']['media']['upload']>['append']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2'].media
          .upload(params)
          .append.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPost2MediaUploadIdFinalizeKey() {
  return ['2', '/2/media/upload/{id}/finalize', 'POST'] as const
}

export function usePost2MediaUploadIdFinalize<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['media']['upload']>['finalize']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['media']['upload']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2']['media']['upload']>['finalize']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['2']['media']['upload']>['finalize']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2']['media']['upload']>['finalize']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost2MediaUploadIdFinalizeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2']['media']['upload']>['finalize']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['2']['media']['upload']>['finalize']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2']['media']['upload']>['finalize']['post']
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
              ReturnType<(typeof client)['2']['media']['upload']>['finalize']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2']['media']['upload']>['finalize']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2'].media
          .upload(params)
          .finalize.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet2MediaMediaKeyKey(
  params: Parameters<(typeof client)['2']['media']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['media']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/media/{media_key}', params, keyArgs] as const
}

export function useGet2MediaMediaKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['media']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['media']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['media']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['media']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2MediaMediaKeyKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['media']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].media(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2MediaMediaKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['media']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['media']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['media']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['media']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2MediaMediaKeyKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['media']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].media(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet2NewsSearchKey(
  options: Parameters<(typeof client)['2']['news']['search']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/news/search', keyArgs] as const
}

export function useGet2NewsSearch<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['news']['search']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['news']['search']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['2']['news']['search']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2NewsSearchKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['news']['search']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].news.search.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2NewsSearch<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['news']['search']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['news']['search']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['2']['news']['search']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2NewsSearchKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['news']['search']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].news.search.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet2NewsIdKey(
  params: Parameters<(typeof client)['2']['news']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['news']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/news/{id}', params, keyArgs] as const
}

export function useGet2NewsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['news']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['news']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['news']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['news']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2NewsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['news']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].news(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2NewsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['news']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['news']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['news']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['news']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2NewsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['news']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].news(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost2NotesKey() {
  return ['2', '/2/notes', 'POST'] as const
}

export function usePost2Notes<
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['notes']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['2']['notes']['post']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['2']['notes']['post']>[0]
      options?: Parameters<(typeof client)['2']['notes']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost2NotesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<(typeof client)['2']['notes']['post']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['2']['notes']['post']>[0]
        options?: Parameters<(typeof client)['2']['notes']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['2']['notes']['post']>[0]
            options?: Parameters<(typeof client)['2']['notes']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2'].notes.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPost2NotesEvaluateKey() {
  return ['2', '/2/notes/evaluate', 'POST'] as const
}

export function usePost2NotesEvaluate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['notes']['evaluate']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['notes']['evaluate']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['2']['notes']['evaluate']['post']>[0]
      options?: Parameters<(typeof client)['2']['notes']['evaluate']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost2NotesEvaluateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['notes']['evaluate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['2']['notes']['evaluate']['post']>[0]
        options?: Parameters<(typeof client)['2']['notes']['evaluate']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['2']['notes']['evaluate']['post']>[0]
            options?: Parameters<(typeof client)['2']['notes']['evaluate']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2'].notes.evaluate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet2NotesSearchNotesWrittenKey(
  options: Parameters<(typeof client)['2']['notes']['search']['notes_written']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/notes/search/notes_written', keyArgs] as const
}

export function useGet2NotesSearchNotesWritten<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['notes']['search']['notes_written']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['notes']['search']['notes_written']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['2']['notes']['search']['notes_written']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2NotesSearchNotesWrittenKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['notes']['search']['notes_written']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].notes.search.notes_written.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2NotesSearchNotesWritten<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['notes']['search']['notes_written']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['notes']['search']['notes_written']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['2']['notes']['search']['notes_written']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2NotesSearchNotesWrittenKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['notes']['search']['notes_written']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].notes.search.notes_written.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet2NotesSearchPostsEligibleForNotesKey(
  options: Parameters<
    (typeof client)['2']['notes']['search']['posts_eligible_for_notes']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/notes/search/posts_eligible_for_notes', keyArgs] as const
}

export function useGet2NotesSearchPostsEligibleForNotes<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2']['notes']['search']['posts_eligible_for_notes']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['2']['notes']['search']['posts_eligible_for_notes']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['2']['notes']['search']['posts_eligible_for_notes']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2NotesSearchPostsEligibleForNotesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client)['2']['notes']['search']['posts_eligible_for_notes']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['2'].notes.search.posts_eligible_for_notes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2NotesSearchPostsEligibleForNotes<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2']['notes']['search']['posts_eligible_for_notes']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['2']['notes']['search']['posts_eligible_for_notes']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['2']['notes']['search']['posts_eligible_for_notes']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2NotesSearchPostsEligibleForNotesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client)['2']['notes']['search']['posts_eligible_for_notes']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['2'].notes.search.posts_eligible_for_notes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDelete2NotesIdKey() {
  return ['2', '/2/notes/{id}', 'DELETE'] as const
}

export function useDelete2NotesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['notes']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['notes']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['notes']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['2']['notes']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['2']['notes']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDelete2NotesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['notes']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['2']['notes']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['2']['notes']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client)['2']['notes']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['2']['notes']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2'].notes(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet2OpenapiJsonKey() {
  return ['2', '/2/openapi.json'] as const
}

export function useGet2OpenapiJson<
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['openapi.json']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['openapi.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2']['openapi.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGet2OpenapiJsonKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['openapi.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2']['openapi.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2OpenapiJson<
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['openapi.json']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['openapi.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2']['openapi.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGet2OpenapiJsonKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['openapi.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2']['openapi.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet2PostsDraftsKey(
  options?: Parameters<(typeof client)['2']['posts']['drafts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/posts/drafts', keyArgs] as const
}

export function useGet2PostsDrafts<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['posts']['drafts']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['posts']['drafts']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2']['posts']['drafts']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2PostsDraftsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['posts']['drafts']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].posts.drafts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2PostsDrafts<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['posts']['drafts']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['posts']['drafts']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2']['posts']['drafts']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2PostsDraftsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['posts']['drafts']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].posts.drafts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost2PostsDraftsKey() {
  return ['2', '/2/posts/drafts', 'POST'] as const
}

export function usePost2PostsDrafts<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['posts']['drafts']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['posts']['drafts']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['2']['posts']['drafts']['post']>[0]
      options?: Parameters<(typeof client)['2']['posts']['drafts']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost2PostsDraftsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['posts']['drafts']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['2']['posts']['drafts']['post']>[0]
        options?: Parameters<(typeof client)['2']['posts']['drafts']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['2']['posts']['drafts']['post']>[0]
            options?: Parameters<(typeof client)['2']['posts']['drafts']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2'].posts.drafts.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDelete2PostsDraftsIdKey() {
  return ['2', '/2/posts/drafts/{id}', 'DELETE'] as const
}

export function useDelete2PostsDraftsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['posts']['drafts']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['posts']['drafts']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['posts']['drafts']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['2']['posts']['drafts']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['2']['posts']['drafts']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDelete2PostsDraftsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['posts']['drafts']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['2']['posts']['drafts']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['2']['posts']['drafts']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client)['2']['posts']['drafts']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['2']['posts']['drafts']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2'].posts.drafts(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet2RegionKey() {
  return ['2', '/2/region'] as const
}

export function useGet2Region<
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['region']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['2']['region']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2']['region']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGet2RegionKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<(typeof client)['2']['region']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].region.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2Region<
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['region']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['2']['region']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2']['region']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGet2RegionKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<(typeof client)['2']['region']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].region.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet2SourcesKey() {
  return ['2', '/2/sources'] as const
}

export function useGet2Sources<
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['sources']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['2']['sources']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2']['sources']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGet2SourcesKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<(typeof client)['2']['sources']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].sources.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2Sources<
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['sources']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['2']['sources']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2']['sources']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGet2SourcesKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<(typeof client)['2']['sources']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].sources.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost2SourcesKey() {
  return ['2', '/2/sources', 'POST'] as const
}

export function usePost2Sources<
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['sources']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['2']['sources']['post']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['2']['sources']['post']>[0]
      options?: Parameters<(typeof client)['2']['sources']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost2SourcesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['sources']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['2']['sources']['post']>[0]
        options?: Parameters<(typeof client)['2']['sources']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['2']['sources']['post']>[0]
            options?: Parameters<(typeof client)['2']['sources']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2'].sources.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet2SourcesIdKey(params: Parameters<(typeof client)['2']['sources']>[0]) {
  return ['2', '/2/sources/{id}', params] as const
}

export function useGet2SourcesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['sources']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['sources']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['sources']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['sources']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGet2SourcesIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['sources']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].sources(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2SourcesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['sources']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['sources']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['sources']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['sources']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGet2SourcesIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['sources']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].sources(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPut2SourcesIdKey() {
  return ['2', '/2/sources/{id}', 'PUT'] as const
}

export function usePut2SourcesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['sources']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['sources']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['sources']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['2']['sources']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['2']['sources']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPut2SourcesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['sources']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['2']['sources']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['2']['sources']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['2']['sources']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client)['2']['sources']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2'].sources(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDelete2SourcesIdKey() {
  return ['2', '/2/sources/{id}', 'DELETE'] as const
}

export function useDelete2SourcesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['sources']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['sources']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['sources']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['2']['sources']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['2']['sources']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDelete2SourcesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['sources']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['2']['sources']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['2']['sources']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client)['2']['sources']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['2']['sources']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2'].sources(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet2SourcesIdStreamKeyKey(
  params: Parameters<(typeof client)['2']['sources']>[0],
) {
  return ['2', '/2/sources/{id}/stream_key', params] as const
}

export function useGet2SourcesIdStreamKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['sources']>['stream_key']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['sources']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['sources']>['stream_key']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['sources']>['stream_key']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2SourcesIdStreamKeyKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['sources']>['stream_key']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].sources(params).stream_key.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2SourcesIdStreamKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['sources']>['stream_key']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['sources']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['sources']>['stream_key']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['sources']>['stream_key']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2SourcesIdStreamKeyKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['sources']>['stream_key']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].sources(params).stream_key.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet2SpacesKey(options: Parameters<(typeof client)['2']['spaces']['get']>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/spaces', keyArgs] as const
}

export function useGet2Spaces<
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['spaces']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['2']['spaces']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['2']['spaces']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2SpacesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<(typeof client)['2']['spaces']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].spaces.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2Spaces<
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['spaces']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['2']['spaces']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['2']['spaces']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2SpacesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<(typeof client)['2']['spaces']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].spaces.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet2SpacesByCreatorIdsKey(
  options: Parameters<(typeof client)['2']['spaces']['by']['creator_ids']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/spaces/by/creator_ids', keyArgs] as const
}

export function useGet2SpacesByCreatorIds<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['spaces']['by']['creator_ids']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['spaces']['by']['creator_ids']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['2']['spaces']['by']['creator_ids']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2SpacesByCreatorIdsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['spaces']['by']['creator_ids']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].spaces.by.creator_ids.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2SpacesByCreatorIds<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['spaces']['by']['creator_ids']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['spaces']['by']['creator_ids']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['2']['spaces']['by']['creator_ids']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2SpacesByCreatorIdsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['spaces']['by']['creator_ids']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].spaces.by.creator_ids.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet2SpacesSearchKey(
  options: Parameters<(typeof client)['2']['spaces']['search']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/spaces/search', keyArgs] as const
}

export function useGet2SpacesSearch<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['spaces']['search']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['spaces']['search']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['2']['spaces']['search']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2SpacesSearchKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['spaces']['search']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].spaces.search.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2SpacesSearch<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['spaces']['search']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['spaces']['search']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['2']['spaces']['search']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2SpacesSearchKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['spaces']['search']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].spaces.search.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet2SpacesIdKey(
  params: Parameters<(typeof client)['2']['spaces']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['spaces']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/spaces/{id}', params, keyArgs] as const
}

export function useGet2SpacesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['spaces']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['spaces']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['spaces']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['spaces']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2SpacesIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['spaces']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].spaces(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2SpacesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['spaces']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['spaces']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['spaces']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['spaces']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2SpacesIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['spaces']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].spaces(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet2SpacesIdBuyersKey(
  params: Parameters<(typeof client)['2']['spaces']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['spaces']>['buyers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/spaces/{id}/buyers', params, keyArgs] as const
}

export function useGet2SpacesIdBuyers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['spaces']>['buyers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['spaces']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['spaces']>['buyers']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['spaces']>['buyers']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2SpacesIdBuyersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['spaces']>['buyers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].spaces(params).buyers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2SpacesIdBuyers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['spaces']>['buyers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['spaces']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['spaces']>['buyers']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['spaces']>['buyers']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2SpacesIdBuyersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['spaces']>['buyers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].spaces(params).buyers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet2SpacesIdTweetsKey(
  params: Parameters<(typeof client)['2']['spaces']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['spaces']>['tweets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/spaces/{id}/tweets', params, keyArgs] as const
}

export function useGet2SpacesIdTweets<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['spaces']>['tweets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['spaces']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['spaces']>['tweets']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['spaces']>['tweets']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2SpacesIdTweetsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['spaces']>['tweets']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].spaces(params).tweets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2SpacesIdTweets<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['spaces']>['tweets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['spaces']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['spaces']>['tweets']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['spaces']>['tweets']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2SpacesIdTweetsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['spaces']>['tweets']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].spaces(params).tweets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet2TrendsByWoeidWoeidKey(
  params: Parameters<(typeof client)['2']['trends']['by']['woeid']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['trends']['by']['woeid']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/trends/by/woeid/{woeid}', params, keyArgs] as const
}

export function useGet2TrendsByWoeidWoeid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['trends']['by']['woeid']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['trends']['by']['woeid']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['trends']['by']['woeid']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['trends']['by']['woeid']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2TrendsByWoeidWoeidKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['trends']['by']['woeid']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].trends.by.woeid(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2TrendsByWoeidWoeid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['trends']['by']['woeid']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['trends']['by']['woeid']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['trends']['by']['woeid']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['trends']['by']['woeid']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2TrendsByWoeidWoeidKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['trends']['by']['woeid']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].trends.by.woeid(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet2TrendsLocationsKey(
  options?: Parameters<(typeof client)['2']['trends']['locations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/trends/locations', keyArgs] as const
}

export function useGet2TrendsLocations<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['trends']['locations']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['trends']['locations']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2']['trends']['locations']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2TrendsLocationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['trends']['locations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].trends.locations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2TrendsLocations<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['trends']['locations']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['trends']['locations']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2']['trends']['locations']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2TrendsLocationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['trends']['locations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].trends.locations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet2TweetsKey(options: Parameters<(typeof client)['2']['tweets']['get']>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/tweets', keyArgs] as const
}

export function useGet2Tweets<
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['tweets']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['2']['tweets']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['2']['tweets']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2TweetsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<(typeof client)['2']['tweets']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].tweets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2Tweets<
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['tweets']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['2']['tweets']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['2']['tweets']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2TweetsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<(typeof client)['2']['tweets']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].tweets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost2TweetsKey() {
  return ['2', '/2/tweets', 'POST'] as const
}

export function usePost2Tweets<
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['tweets']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['2']['tweets']['post']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['2']['tweets']['post']>[0]
      options?: Parameters<(typeof client)['2']['tweets']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost2TweetsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<(typeof client)['2']['tweets']['post']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['2']['tweets']['post']>[0]
        options?: Parameters<(typeof client)['2']['tweets']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['2']['tweets']['post']>[0]
            options?: Parameters<(typeof client)['2']['tweets']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2'].tweets.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet2TweetsAnalyticsKey(
  options: Parameters<(typeof client)['2']['tweets']['analytics']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/tweets/analytics', keyArgs] as const
}

export function useGet2TweetsAnalytics<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['tweets']['analytics']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['tweets']['analytics']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['2']['tweets']['analytics']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2TweetsAnalyticsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['tweets']['analytics']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].tweets.analytics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2TweetsAnalytics<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['tweets']['analytics']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['tweets']['analytics']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['2']['tweets']['analytics']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2TweetsAnalyticsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['tweets']['analytics']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].tweets.analytics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet2TweetsComplianceStreamKey(
  options: Parameters<(typeof client)['2']['tweets']['compliance']['stream']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/tweets/compliance/stream', keyArgs] as const
}

export function useGet2TweetsComplianceStream<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['tweets']['compliance']['stream']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['tweets']['compliance']['stream']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['2']['tweets']['compliance']['stream']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2TweetsComplianceStreamKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['tweets']['compliance']['stream']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].tweets.compliance.stream.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2TweetsComplianceStream<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['tweets']['compliance']['stream']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['tweets']['compliance']['stream']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['2']['tweets']['compliance']['stream']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2TweetsComplianceStreamKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['tweets']['compliance']['stream']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].tweets.compliance.stream.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet2TweetsCountsAllKey(
  options: Parameters<(typeof client)['2']['tweets']['counts']['all']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/tweets/counts/all', keyArgs] as const
}

export function useGet2TweetsCountsAll<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['tweets']['counts']['all']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['tweets']['counts']['all']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['2']['tweets']['counts']['all']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2TweetsCountsAllKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['tweets']['counts']['all']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].tweets.counts.all.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2TweetsCountsAll<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['tweets']['counts']['all']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['tweets']['counts']['all']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['2']['tweets']['counts']['all']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2TweetsCountsAllKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['tweets']['counts']['all']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].tweets.counts.all.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet2TweetsCountsRecentKey(
  options: Parameters<(typeof client)['2']['tweets']['counts']['recent']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/tweets/counts/recent', keyArgs] as const
}

export function useGet2TweetsCountsRecent<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['tweets']['counts']['recent']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['tweets']['counts']['recent']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['2']['tweets']['counts']['recent']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2TweetsCountsRecentKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['tweets']['counts']['recent']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].tweets.counts.recent.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2TweetsCountsRecent<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['tweets']['counts']['recent']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['tweets']['counts']['recent']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['2']['tweets']['counts']['recent']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2TweetsCountsRecentKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['tweets']['counts']['recent']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].tweets.counts.recent.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet2TweetsFirehoseStreamKey(
  options: Parameters<(typeof client)['2']['tweets']['firehose']['stream']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/tweets/firehose/stream', keyArgs] as const
}

export function useGet2TweetsFirehoseStream<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['tweets']['firehose']['stream']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['tweets']['firehose']['stream']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['2']['tweets']['firehose']['stream']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2TweetsFirehoseStreamKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['tweets']['firehose']['stream']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].tweets.firehose.stream.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2TweetsFirehoseStream<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['tweets']['firehose']['stream']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['tweets']['firehose']['stream']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['2']['tweets']['firehose']['stream']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2TweetsFirehoseStreamKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['tweets']['firehose']['stream']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].tweets.firehose.stream.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet2TweetsFirehoseStreamLangEnKey(
  options: Parameters<(typeof client)['2']['tweets']['firehose']['stream']['lang']['en']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/tweets/firehose/stream/lang/en', keyArgs] as const
}

export function useGet2TweetsFirehoseStreamLangEn<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2']['tweets']['firehose']['stream']['lang']['en']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['2']['tweets']['firehose']['stream']['lang']['en']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['2']['tweets']['firehose']['stream']['lang']['en']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2TweetsFirehoseStreamLangEnKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client)['2']['tweets']['firehose']['stream']['lang']['en']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].tweets.firehose.stream.lang.en.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2TweetsFirehoseStreamLangEn<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2']['tweets']['firehose']['stream']['lang']['en']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['2']['tweets']['firehose']['stream']['lang']['en']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['2']['tweets']['firehose']['stream']['lang']['en']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2TweetsFirehoseStreamLangEnKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client)['2']['tweets']['firehose']['stream']['lang']['en']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].tweets.firehose.stream.lang.en.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet2TweetsFirehoseStreamLangJaKey(
  options: Parameters<(typeof client)['2']['tweets']['firehose']['stream']['lang']['ja']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/tweets/firehose/stream/lang/ja', keyArgs] as const
}

export function useGet2TweetsFirehoseStreamLangJa<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2']['tweets']['firehose']['stream']['lang']['ja']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['2']['tweets']['firehose']['stream']['lang']['ja']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['2']['tweets']['firehose']['stream']['lang']['ja']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2TweetsFirehoseStreamLangJaKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client)['2']['tweets']['firehose']['stream']['lang']['ja']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].tweets.firehose.stream.lang.ja.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2TweetsFirehoseStreamLangJa<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2']['tweets']['firehose']['stream']['lang']['ja']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['2']['tweets']['firehose']['stream']['lang']['ja']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['2']['tweets']['firehose']['stream']['lang']['ja']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2TweetsFirehoseStreamLangJaKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client)['2']['tweets']['firehose']['stream']['lang']['ja']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].tweets.firehose.stream.lang.ja.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet2TweetsFirehoseStreamLangKoKey(
  options: Parameters<(typeof client)['2']['tweets']['firehose']['stream']['lang']['ko']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/tweets/firehose/stream/lang/ko', keyArgs] as const
}

export function useGet2TweetsFirehoseStreamLangKo<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2']['tweets']['firehose']['stream']['lang']['ko']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['2']['tweets']['firehose']['stream']['lang']['ko']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['2']['tweets']['firehose']['stream']['lang']['ko']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2TweetsFirehoseStreamLangKoKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client)['2']['tweets']['firehose']['stream']['lang']['ko']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].tweets.firehose.stream.lang.ko.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2TweetsFirehoseStreamLangKo<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2']['tweets']['firehose']['stream']['lang']['ko']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['2']['tweets']['firehose']['stream']['lang']['ko']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['2']['tweets']['firehose']['stream']['lang']['ko']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2TweetsFirehoseStreamLangKoKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client)['2']['tweets']['firehose']['stream']['lang']['ko']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].tweets.firehose.stream.lang.ko.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet2TweetsFirehoseStreamLangPtKey(
  options: Parameters<(typeof client)['2']['tweets']['firehose']['stream']['lang']['pt']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/tweets/firehose/stream/lang/pt', keyArgs] as const
}

export function useGet2TweetsFirehoseStreamLangPt<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2']['tweets']['firehose']['stream']['lang']['pt']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['2']['tweets']['firehose']['stream']['lang']['pt']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['2']['tweets']['firehose']['stream']['lang']['pt']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2TweetsFirehoseStreamLangPtKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client)['2']['tweets']['firehose']['stream']['lang']['pt']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].tweets.firehose.stream.lang.pt.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2TweetsFirehoseStreamLangPt<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2']['tweets']['firehose']['stream']['lang']['pt']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['2']['tweets']['firehose']['stream']['lang']['pt']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['2']['tweets']['firehose']['stream']['lang']['pt']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2TweetsFirehoseStreamLangPtKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client)['2']['tweets']['firehose']['stream']['lang']['pt']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].tweets.firehose.stream.lang.pt.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet2TweetsLabelStreamKey(
  options?: Parameters<(typeof client)['2']['tweets']['label']['stream']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/tweets/label/stream', keyArgs] as const
}

export function useGet2TweetsLabelStream<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['tweets']['label']['stream']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['tweets']['label']['stream']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2']['tweets']['label']['stream']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2TweetsLabelStreamKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['tweets']['label']['stream']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].tweets.label.stream.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2TweetsLabelStream<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['tweets']['label']['stream']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['tweets']['label']['stream']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2']['tweets']['label']['stream']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2TweetsLabelStreamKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['tweets']['label']['stream']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].tweets.label.stream.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet2TweetsSampleStreamKey(
  options?: Parameters<(typeof client)['2']['tweets']['sample']['stream']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/tweets/sample/stream', keyArgs] as const
}

export function useGet2TweetsSampleStream<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['tweets']['sample']['stream']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['tweets']['sample']['stream']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2']['tweets']['sample']['stream']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2TweetsSampleStreamKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['tweets']['sample']['stream']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].tweets.sample.stream.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2TweetsSampleStream<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['tweets']['sample']['stream']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['tweets']['sample']['stream']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2']['tweets']['sample']['stream']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2TweetsSampleStreamKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['tweets']['sample']['stream']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].tweets.sample.stream.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet2TweetsSample10StreamKey(
  options: Parameters<(typeof client)['2']['tweets']['sample10']['stream']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/tweets/sample10/stream', keyArgs] as const
}

export function useGet2TweetsSample10Stream<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['tweets']['sample10']['stream']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['tweets']['sample10']['stream']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['2']['tweets']['sample10']['stream']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2TweetsSample10StreamKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['tweets']['sample10']['stream']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].tweets.sample10.stream.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2TweetsSample10Stream<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['tweets']['sample10']['stream']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['tweets']['sample10']['stream']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['2']['tweets']['sample10']['stream']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2TweetsSample10StreamKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['tweets']['sample10']['stream']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].tweets.sample10.stream.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet2TweetsSearchAllKey(
  options: Parameters<(typeof client)['2']['tweets']['search']['all']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/tweets/search/all', keyArgs] as const
}

export function useGet2TweetsSearchAll<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['tweets']['search']['all']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['tweets']['search']['all']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['2']['tweets']['search']['all']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2TweetsSearchAllKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['tweets']['search']['all']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].tweets.search.all.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2TweetsSearchAll<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['tweets']['search']['all']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['tweets']['search']['all']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['2']['tweets']['search']['all']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2TweetsSearchAllKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['tweets']['search']['all']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].tweets.search.all.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet2TweetsSearchRecentKey(
  options: Parameters<(typeof client)['2']['tweets']['search']['recent']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/tweets/search/recent', keyArgs] as const
}

export function useGet2TweetsSearchRecent<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['tweets']['search']['recent']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['tweets']['search']['recent']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['2']['tweets']['search']['recent']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2TweetsSearchRecentKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['tweets']['search']['recent']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].tweets.search.recent.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2TweetsSearchRecent<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['tweets']['search']['recent']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['tweets']['search']['recent']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['2']['tweets']['search']['recent']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2TweetsSearchRecentKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['tweets']['search']['recent']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].tweets.search.recent.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet2TweetsSearchStreamKey(
  options?: Parameters<(typeof client)['2']['tweets']['search']['stream']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/tweets/search/stream', keyArgs] as const
}

export function useGet2TweetsSearchStream<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['tweets']['search']['stream']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['tweets']['search']['stream']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2']['tweets']['search']['stream']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2TweetsSearchStreamKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['tweets']['search']['stream']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].tweets.search.stream.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2TweetsSearchStream<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['tweets']['search']['stream']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['tweets']['search']['stream']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2']['tweets']['search']['stream']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2TweetsSearchStreamKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['tweets']['search']['stream']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].tweets.search.stream.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet2TweetsSearchStreamRulesKey(
  options?: Parameters<(typeof client)['2']['tweets']['search']['stream']['rules']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/tweets/search/stream/rules', keyArgs] as const
}

export function useGet2TweetsSearchStreamRules<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2']['tweets']['search']['stream']['rules']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['tweets']['search']['stream']['rules']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2']['tweets']['search']['stream']['rules']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2TweetsSearchStreamRulesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['tweets']['search']['stream']['rules']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].tweets.search.stream.rules.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2TweetsSearchStreamRules<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2']['tweets']['search']['stream']['rules']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['tweets']['search']['stream']['rules']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2']['tweets']['search']['stream']['rules']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2TweetsSearchStreamRulesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['tweets']['search']['stream']['rules']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].tweets.search.stream.rules.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost2TweetsSearchStreamRulesKey() {
  return ['2', '/2/tweets/search/stream/rules', 'POST'] as const
}

export function usePost2TweetsSearchStreamRules<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2']['tweets']['search']['stream']['rules']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['tweets']['search']['stream']['rules']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['2']['tweets']['search']['stream']['rules']['post']>[0]
      options?: Parameters<(typeof client)['2']['tweets']['search']['stream']['rules']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost2TweetsSearchStreamRulesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['tweets']['search']['stream']['rules']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['2']['tweets']['search']['stream']['rules']['post']>[0]
        options?: Parameters<(typeof client)['2']['tweets']['search']['stream']['rules']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['2']['tweets']['search']['stream']['rules']['post']>[0]
            options?: Parameters<
              (typeof client)['2']['tweets']['search']['stream']['rules']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2'].tweets.search.stream.rules.post(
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

export function getGet2TweetsSearchStreamRulesCountsKey(
  options?: Parameters<
    (typeof client)['2']['tweets']['search']['stream']['rules']['counts']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/tweets/search/stream/rules/counts', keyArgs] as const
}

export function useGet2TweetsSearchStreamRulesCounts<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2']['tweets']['search']['stream']['rules']['counts']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['2']['tweets']['search']['stream']['rules']['counts']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client)['2']['tweets']['search']['stream']['rules']['counts']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2TweetsSearchStreamRulesCountsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client)['2']['tweets']['search']['stream']['rules']['counts']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['2'].tweets.search.stream.rules.counts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2TweetsSearchStreamRulesCounts<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2']['tweets']['search']['stream']['rules']['counts']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['2']['tweets']['search']['stream']['rules']['counts']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client)['2']['tweets']['search']['stream']['rules']['counts']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2TweetsSearchStreamRulesCountsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client)['2']['tweets']['search']['stream']['rules']['counts']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['2'].tweets.search.stream.rules.counts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet2TweetsSearchWebhooksKey() {
  return ['2', '/2/tweets/search/webhooks'] as const
}

export function useGet2TweetsSearchWebhooks<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['tweets']['search']['webhooks']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['tweets']['search']['webhooks']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2']['tweets']['search']['webhooks']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2TweetsSearchWebhooksKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['tweets']['search']['webhooks']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].tweets.search.webhooks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2TweetsSearchWebhooks<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['tweets']['search']['webhooks']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['tweets']['search']['webhooks']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2']['tweets']['search']['webhooks']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2TweetsSearchWebhooksKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['tweets']['search']['webhooks']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].tweets.search.webhooks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost2TweetsSearchWebhooksWebhookIdKey() {
  return ['2', '/2/tweets/search/webhooks/{webhook_id}', 'POST'] as const
}

export function usePost2TweetsSearchWebhooksWebhookId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['tweets']['search']['webhooks']>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['tweets']['search']['webhooks']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2']['tweets']['search']['webhooks']>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['2']['tweets']['search']['webhooks']>['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2']['tweets']['search']['webhooks']>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost2TweetsSearchWebhooksWebhookIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2']['tweets']['search']['webhooks']>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['2']['tweets']['search']['webhooks']>['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2']['tweets']['search']['webhooks']>['post']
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
              ReturnType<(typeof client)['2']['tweets']['search']['webhooks']>['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2']['tweets']['search']['webhooks']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2'].tweets.search
          .webhooks(params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDelete2TweetsSearchWebhooksWebhookIdKey() {
  return ['2', '/2/tweets/search/webhooks/{webhook_id}', 'DELETE'] as const
}

export function useDelete2TweetsSearchWebhooksWebhookId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['tweets']['search']['webhooks']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['tweets']['search']['webhooks']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2']['tweets']['search']['webhooks']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['2']['tweets']['search']['webhooks']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2']['tweets']['search']['webhooks']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDelete2TweetsSearchWebhooksWebhookIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2']['tweets']['search']['webhooks']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['2']['tweets']['search']['webhooks']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2']['tweets']['search']['webhooks']>['delete']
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
              ReturnType<(typeof client)['2']['tweets']['search']['webhooks']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2']['tweets']['search']['webhooks']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2'].tweets.search
          .webhooks(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet2TweetsIdKey(
  params: Parameters<(typeof client)['2']['tweets']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['tweets']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/tweets/{id}', params, keyArgs] as const
}

export function useGet2TweetsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['tweets']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['tweets']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2TweetsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].tweets(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2TweetsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['tweets']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['tweets']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2TweetsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].tweets(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDelete2TweetsIdKey() {
  return ['2', '/2/tweets/{id}', 'DELETE'] as const
}

export function useDelete2TweetsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['tweets']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['2']['tweets']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['2']['tweets']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDelete2TweetsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['2']['tweets']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['2']['tweets']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client)['2']['tweets']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['2']['tweets']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2'].tweets(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet2TweetsIdLikingUsersKey(
  params: Parameters<(typeof client)['2']['tweets']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['tweets']>['liking_users']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/tweets/{id}/liking_users', params, keyArgs] as const
}

export function useGet2TweetsIdLikingUsers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['liking_users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['tweets']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['liking_users']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['tweets']>['liking_users']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2TweetsIdLikingUsersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['liking_users']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].tweets(params).liking_users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2TweetsIdLikingUsers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['liking_users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['tweets']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['liking_users']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['tweets']>['liking_users']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2TweetsIdLikingUsersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['liking_users']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].tweets(params).liking_users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet2TweetsIdQuoteTweetsKey(
  params: Parameters<(typeof client)['2']['tweets']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['tweets']>['quote_tweets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/tweets/{id}/quote_tweets', params, keyArgs] as const
}

export function useGet2TweetsIdQuoteTweets<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['quote_tweets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['tweets']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['quote_tweets']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['tweets']>['quote_tweets']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2TweetsIdQuoteTweetsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['quote_tweets']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].tweets(params).quote_tweets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2TweetsIdQuoteTweets<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['quote_tweets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['tweets']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['quote_tweets']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['tweets']>['quote_tweets']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2TweetsIdQuoteTweetsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['quote_tweets']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].tweets(params).quote_tweets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet2TweetsIdRetweetedByKey(
  params: Parameters<(typeof client)['2']['tweets']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['tweets']>['retweeted_by']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/tweets/{id}/retweeted_by', params, keyArgs] as const
}

export function useGet2TweetsIdRetweetedBy<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['retweeted_by']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['tweets']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['retweeted_by']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['tweets']>['retweeted_by']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2TweetsIdRetweetedByKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['retweeted_by']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].tweets(params).retweeted_by.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2TweetsIdRetweetedBy<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['retweeted_by']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['tweets']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['retweeted_by']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['tweets']>['retweeted_by']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2TweetsIdRetweetedByKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['retweeted_by']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].tweets(params).retweeted_by.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet2TweetsIdRetweetsKey(
  params: Parameters<(typeof client)['2']['tweets']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['tweets']>['retweets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/tweets/{id}/retweets', params, keyArgs] as const
}

export function useGet2TweetsIdRetweets<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['retweets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['tweets']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['retweets']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['tweets']>['retweets']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2TweetsIdRetweetsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['retweets']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].tweets(params).retweets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2TweetsIdRetweets<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['retweets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['tweets']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['retweets']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['tweets']>['retweets']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2TweetsIdRetweetsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['retweets']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].tweets(params).retweets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPut2TweetsTweetIdHiddenKey() {
  return ['2', '/2/tweets/{tweet_id}/hidden', 'PUT'] as const
}

export function usePut2TweetsTweetIdHidden<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['hidden']['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['tweets']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['hidden']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['2']['tweets']>['hidden']['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['2']['tweets']>['hidden']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPut2TweetsTweetIdHiddenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['tweets']>['hidden']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['2']['tweets']>['hidden']['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['2']['tweets']>['hidden']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['2']['tweets']>['hidden']['put']>[0]
            options?: Parameters<ReturnType<(typeof client)['2']['tweets']>['hidden']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2'].tweets(params).hidden.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet2UsageCreditsKey() {
  return ['2', '/2/usage/credits'] as const
}

export function useGet2UsageCredits<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['usage']['credits']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['usage']['credits']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2']['usage']['credits']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGet2UsageCreditsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['usage']['credits']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].usage.credits.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2UsageCredits<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['usage']['credits']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['usage']['credits']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2']['usage']['credits']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGet2UsageCreditsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['usage']['credits']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].usage.credits.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet2UsageTweetsKey(
  options?: Parameters<(typeof client)['2']['usage']['tweets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/usage/tweets', keyArgs] as const
}

export function useGet2UsageTweets<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['usage']['tweets']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['usage']['tweets']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2']['usage']['tweets']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2UsageTweetsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['usage']['tweets']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].usage.tweets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2UsageTweets<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['usage']['tweets']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['usage']['tweets']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2']['usage']['tweets']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2UsageTweetsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['usage']['tweets']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].usage.tweets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet2UsersKey(options: Parameters<(typeof client)['2']['users']['get']>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/users', keyArgs] as const
}

export function useGet2Users<
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['users']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['2']['users']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['2']['users']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2UsersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<(typeof client)['2']['users']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2Users<
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['users']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['2']['users']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['2']['users']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2UsersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<(typeof client)['2']['users']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet2UsersByKey(
  options: Parameters<(typeof client)['2']['users']['by']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/users/by', keyArgs] as const
}

export function useGet2UsersBy<
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['users']['by']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['users']['by']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['2']['users']['by']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2UsersByKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['users']['by']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].users.by.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2UsersBy<
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['users']['by']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['users']['by']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['2']['users']['by']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2UsersByKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['users']['by']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].users.by.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet2UsersByUsernameUsernameKey(
  params: Parameters<(typeof client)['2']['users']['by']['username']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['users']['by']['username']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/users/by/username/{username}', params, keyArgs] as const
}

export function useGet2UsersByUsernameUsername<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['users']['by']['username']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']['by']['username']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']['by']['username']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['users']['by']['username']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2UsersByUsernameUsernameKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']['by']['username']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].users.by.username(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2UsersByUsernameUsername<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['users']['by']['username']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']['by']['username']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']['by']['username']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['users']['by']['username']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2UsersByUsernameUsernameKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']['by']['username']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].users.by.username(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet2UsersComplianceStreamKey(
  options: Parameters<(typeof client)['2']['users']['compliance']['stream']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/users/compliance/stream', keyArgs] as const
}

export function useGet2UsersComplianceStream<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['users']['compliance']['stream']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['users']['compliance']['stream']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['2']['users']['compliance']['stream']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2UsersComplianceStreamKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['users']['compliance']['stream']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].users.compliance.stream.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2UsersComplianceStream<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['users']['compliance']['stream']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['users']['compliance']['stream']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['2']['users']['compliance']['stream']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2UsersComplianceStreamKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['users']['compliance']['stream']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].users.compliance.stream.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet2UsersMeKey(
  options?: Parameters<(typeof client)['2']['users']['me']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/users/me', keyArgs] as const
}

export function useGet2UsersMe<
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['users']['me']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['users']['me']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2']['users']['me']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2UsersMeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['users']['me']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].users.me.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2UsersMe<
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['users']['me']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['users']['me']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2']['users']['me']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2UsersMeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['users']['me']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].users.me.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet2UsersMeFollowersKey(
  options?: Parameters<(typeof client)['2']['users']['me']['followers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/users/me/followers', keyArgs] as const
}

export function useGet2UsersMeFollowers<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['users']['me']['followers']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['users']['me']['followers']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2']['users']['me']['followers']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2UsersMeFollowersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['users']['me']['followers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].users.me.followers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2UsersMeFollowers<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['users']['me']['followers']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['users']['me']['followers']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2']['users']['me']['followers']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2UsersMeFollowersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['users']['me']['followers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].users.me.followers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet2UsersMeFollowingKey(
  options?: Parameters<(typeof client)['2']['users']['me']['following']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/users/me/following', keyArgs] as const
}

export function useGet2UsersMeFollowing<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['users']['me']['following']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['users']['me']['following']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2']['users']['me']['following']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2UsersMeFollowingKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['users']['me']['following']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].users.me.following.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2UsersMeFollowing<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['users']['me']['following']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['users']['me']['following']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2']['users']['me']['following']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2UsersMeFollowingKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['users']['me']['following']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].users.me.following.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet2UsersPersonalizedTrendsKey(
  options?: Parameters<(typeof client)['2']['users']['personalized_trends']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/users/personalized_trends', keyArgs] as const
}

export function useGet2UsersPersonalizedTrends<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['users']['personalized_trends']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['users']['personalized_trends']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2']['users']['personalized_trends']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2UsersPersonalizedTrendsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['users']['personalized_trends']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].users.personalized_trends.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2UsersPersonalizedTrends<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['users']['personalized_trends']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['users']['personalized_trends']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2']['users']['personalized_trends']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2UsersPersonalizedTrendsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['users']['personalized_trends']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].users.personalized_trends.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet2UsersPublicKeysKey(
  options: Parameters<(typeof client)['2']['users']['public_keys']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/users/public_keys', keyArgs] as const
}

export function useGet2UsersPublicKeys<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['users']['public_keys']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['users']['public_keys']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['2']['users']['public_keys']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2UsersPublicKeysKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['users']['public_keys']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].users.public_keys.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2UsersPublicKeys<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['users']['public_keys']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['users']['public_keys']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['2']['users']['public_keys']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2UsersPublicKeysKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['users']['public_keys']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].users.public_keys.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet2UsersRepostsOfMeKey(
  options?: Parameters<(typeof client)['2']['users']['reposts_of_me']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/users/reposts_of_me', keyArgs] as const
}

export function useGet2UsersRepostsOfMe<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['users']['reposts_of_me']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['users']['reposts_of_me']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2']['users']['reposts_of_me']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2UsersRepostsOfMeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['users']['reposts_of_me']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].users.reposts_of_me.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2UsersRepostsOfMe<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['users']['reposts_of_me']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['users']['reposts_of_me']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2']['users']['reposts_of_me']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2UsersRepostsOfMeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['users']['reposts_of_me']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].users.reposts_of_me.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet2UsersSearchKey(
  options: Parameters<(typeof client)['2']['users']['search']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/users/search', keyArgs] as const
}

export function useGet2UsersSearch<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['users']['search']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['users']['search']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['2']['users']['search']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2UsersSearchKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['users']['search']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].users.search.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2UsersSearch<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['users']['search']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['users']['search']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['2']['users']['search']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2UsersSearchKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['users']['search']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].users.search.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet2UsersIdKey(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['users']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/users/{id}', params, keyArgs] as const
}

export function useGet2UsersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['users']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2UsersIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].users(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2UsersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['users']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2UsersIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].users(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet2UsersIdAffiliatesKey(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['users']>['affiliates']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/users/{id}/affiliates', params, keyArgs] as const
}

export function useGet2UsersIdAffiliates<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['affiliates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['affiliates']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['users']>['affiliates']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2UsersIdAffiliatesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['affiliates']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].users(params).affiliates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2UsersIdAffiliates<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['affiliates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['affiliates']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['users']>['affiliates']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2UsersIdAffiliatesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['affiliates']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].users(params).affiliates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet2UsersIdBlockingKey(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['users']>['blocking']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/users/{id}/blocking', params, keyArgs] as const
}

export function useGet2UsersIdBlocking<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['blocking']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['blocking']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['users']>['blocking']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2UsersIdBlockingKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['blocking']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].users(params).blocking.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2UsersIdBlocking<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['blocking']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['blocking']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['users']>['blocking']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2UsersIdBlockingKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['blocking']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].users(params).blocking.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost2UsersIdBlockingKey() {
  return ['2', '/2/users/{id}/blocking', 'POST'] as const
}

export function usePost2UsersIdBlocking<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['blocking']['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['blocking']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['2']['users']>['blocking']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['2']['users']>['blocking']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost2UsersIdBlockingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['blocking']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['2']['users']>['blocking']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['2']['users']>['blocking']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['2']['users']>['blocking']['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['2']['users']>['blocking']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2'].users(params).blocking.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet2UsersIdBookmarksKey(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['users']>['bookmarks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/users/{id}/bookmarks', params, keyArgs] as const
}

export function useGet2UsersIdBookmarks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['bookmarks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['bookmarks']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['users']>['bookmarks']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2UsersIdBookmarksKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['bookmarks']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].users(params).bookmarks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2UsersIdBookmarks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['bookmarks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['bookmarks']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['users']>['bookmarks']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2UsersIdBookmarksKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['bookmarks']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].users(params).bookmarks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost2UsersIdBookmarksKey() {
  return ['2', '/2/users/{id}/bookmarks', 'POST'] as const
}

export function usePost2UsersIdBookmarks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['bookmarks']['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['bookmarks']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['2']['users']>['bookmarks']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['2']['users']>['bookmarks']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost2UsersIdBookmarksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['bookmarks']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['2']['users']>['bookmarks']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['2']['users']>['bookmarks']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['2']['users']>['bookmarks']['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['2']['users']>['bookmarks']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2']
          .users(params)
          .bookmarks.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet2UsersIdBookmarksFoldersKey(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['users']>['bookmarks']['folders']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/users/{id}/bookmarks/folders', params, keyArgs] as const
}

export function useGet2UsersIdBookmarksFolders<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['users']>['bookmarks']['folders']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2']['users']>['bookmarks']['folders']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2']['users']>['bookmarks']['folders']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2UsersIdBookmarksFoldersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2']['users']>['bookmarks']['folders']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].users(params).bookmarks.folders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2UsersIdBookmarksFolders<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['users']>['bookmarks']['folders']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2']['users']>['bookmarks']['folders']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2']['users']>['bookmarks']['folders']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2UsersIdBookmarksFoldersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2']['users']>['bookmarks']['folders']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].users(params).bookmarks.folders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost2UsersIdBookmarksFoldersKey() {
  return ['2', '/2/users/{id}/bookmarks/folders', 'POST'] as const
}

export function usePost2UsersIdBookmarksFolders<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['users']>['bookmarks']['folders']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2']['users']>['bookmarks']['folders']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2']['users']>['bookmarks']['folders']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2']['users']>['bookmarks']['folders']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost2UsersIdBookmarksFoldersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2']['users']>['bookmarks']['folders']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2']['users']>['bookmarks']['folders']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2']['users']>['bookmarks']['folders']['post']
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
              ReturnType<(typeof client)['2']['users']>['bookmarks']['folders']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2']['users']>['bookmarks']['folders']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2']
          .users(params)
          .bookmarks.folders.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet2UsersIdBookmarksFoldersFolderIdKey(
  params: Parameters<(typeof client)['2']['users']>[0],
  params2: Parameters<ReturnType<(typeof client)['2']['users']>['bookmarks']['folders']>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['2']['users']>['bookmarks']['folders']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/users/{id}/bookmarks/folders/{folder_id}', params, params2, keyArgs] as const
}

export function useGet2UsersIdBookmarksFoldersFolderId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2']['users']>['bookmarks']['folders']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  params2: Parameters<ReturnType<(typeof client)['2']['users']>['bookmarks']['folders']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['2']['users']>['bookmarks']['folders']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['2']['users']>['bookmarks']['folders']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2UsersIdBookmarksFoldersFolderIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['2']['users']>['bookmarks']['folders']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2']
          .users(params)
          .bookmarks.folders(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2UsersIdBookmarksFoldersFolderId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2']['users']>['bookmarks']['folders']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  params2: Parameters<ReturnType<(typeof client)['2']['users']>['bookmarks']['folders']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['2']['users']>['bookmarks']['folders']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['2']['users']>['bookmarks']['folders']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2UsersIdBookmarksFoldersFolderIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['2']['users']>['bookmarks']['folders']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2']
          .users(params)
          .bookmarks.folders(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDelete2UsersIdBookmarksTweetIdKey() {
  return ['2', '/2/users/{id}/bookmarks/{tweet_id}', 'DELETE'] as const
}

export function useDelete2UsersIdBookmarksTweetId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['bookmarks']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  params2: Parameters<ReturnType<(typeof client)['2']['users']>['bookmarks']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['bookmarks']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client)['2']['users']>['bookmarks']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['2']['users']>['bookmarks']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDelete2UsersIdBookmarksTweetIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['bookmarks']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client)['2']['users']>['bookmarks']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['2']['users']>['bookmarks']>['delete']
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
              ReturnType<ReturnType<(typeof client)['2']['users']>['bookmarks']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['2']['users']>['bookmarks']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2']
          .users(params)
          .bookmarks(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet2UsersIdBroadcastsKey(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['users']>['broadcasts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/users/{id}/broadcasts', params, keyArgs] as const
}

export function useGet2UsersIdBroadcasts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['broadcasts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['broadcasts']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['users']>['broadcasts']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2UsersIdBroadcastsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['broadcasts']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].users(params).broadcasts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2UsersIdBroadcasts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['broadcasts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['broadcasts']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['users']>['broadcasts']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2UsersIdBroadcastsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['broadcasts']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].users(params).broadcasts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost2UsersIdBroadcastsKey() {
  return ['2', '/2/users/{id}/broadcasts', 'POST'] as const
}

export function usePost2UsersIdBroadcasts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['broadcasts']['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['broadcasts']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['2']['users']>['broadcasts']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['2']['users']>['broadcasts']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost2UsersIdBroadcastsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['broadcasts']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['2']['users']>['broadcasts']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['2']['users']>['broadcasts']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['2']['users']>['broadcasts']['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['2']['users']>['broadcasts']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2']
          .users(params)
          .broadcasts.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet2UsersIdBroadcastsBroadcastIdKey(
  params: Parameters<(typeof client)['2']['users']>[0],
  params2: Parameters<ReturnType<(typeof client)['2']['users']>['broadcasts']>[0],
) {
  return ['2', '/2/users/{id}/broadcasts/{broadcast_id}', params, params2] as const
}

export function useGet2UsersIdBroadcastsBroadcastId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['broadcasts']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  params2: Parameters<ReturnType<(typeof client)['2']['users']>['broadcasts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['broadcasts']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['2']['users']>['broadcasts']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2UsersIdBroadcastsBroadcastIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['broadcasts']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2']
          .users(params)
          .broadcasts(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2UsersIdBroadcastsBroadcastId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['broadcasts']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  params2: Parameters<ReturnType<(typeof client)['2']['users']>['broadcasts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['broadcasts']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['2']['users']>['broadcasts']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2UsersIdBroadcastsBroadcastIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['broadcasts']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2']
          .users(params)
          .broadcasts(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDelete2UsersIdBroadcastsBroadcastIdKey() {
  return ['2', '/2/users/{id}/broadcasts/{broadcast_id}', 'DELETE'] as const
}

export function useDelete2UsersIdBroadcastsBroadcastId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['broadcasts']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  params2: Parameters<ReturnType<(typeof client)['2']['users']>['broadcasts']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['broadcasts']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client)['2']['users']>['broadcasts']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['2']['users']>['broadcasts']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDelete2UsersIdBroadcastsBroadcastIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['broadcasts']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client)['2']['users']>['broadcasts']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['2']['users']>['broadcasts']>['delete']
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
              ReturnType<ReturnType<(typeof client)['2']['users']>['broadcasts']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['2']['users']>['broadcasts']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2']
          .users(params)
          .broadcasts(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPut2UsersIdBroadcastsBroadcastIdStateKey() {
  return ['2', '/2/users/{id}/broadcasts/{broadcast_id}/state', 'PUT'] as const
}

export function usePut2UsersIdBroadcastsBroadcastIdState<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2']['users']>['broadcasts']>['state']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  params2: Parameters<ReturnType<(typeof client)['2']['users']>['broadcasts']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['2']['users']>['broadcasts']>['state']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client)['2']['users']>['broadcasts']>['state']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['2']['users']>['broadcasts']>['state']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPut2UsersIdBroadcastsBroadcastIdStateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['2']['users']>['broadcasts']>['state']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client)['2']['users']>['broadcasts']>['state']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['2']['users']>['broadcasts']>['state']['put']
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
              ReturnType<ReturnType<(typeof client)['2']['users']>['broadcasts']>['state']['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['2']['users']>['broadcasts']>['state']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2']
          .users(params)
          .broadcasts(params2)
          .state.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPost2UsersIdDmBlockKey() {
  return ['2', '/2/users/{id}/dm/block', 'POST'] as const
}

export function usePost2UsersIdDmBlock<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['dm']['block']['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['dm']['block']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['2']['users']>['dm']['block']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['2']['users']>['dm']['block']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost2UsersIdDmBlockKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['dm']['block']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['2']['users']>['dm']['block']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['2']['users']>['dm']['block']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client)['2']['users']>['dm']['block']['post']>[0]
            options?: Parameters<
              ReturnType<(typeof client)['2']['users']>['dm']['block']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2'].users(params).dm.block.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPost2UsersIdDmUnblockKey() {
  return ['2', '/2/users/{id}/dm/unblock', 'POST'] as const
}

export function usePost2UsersIdDmUnblock<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['users']>['dm']['unblock']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['dm']['unblock']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['2']['users']>['dm']['unblock']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['2']['users']>['dm']['unblock']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost2UsersIdDmUnblockKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['dm']['unblock']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['2']['users']>['dm']['unblock']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['2']['users']>['dm']['unblock']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client)['2']['users']>['dm']['unblock']['post']>[0]
            options?: Parameters<
              ReturnType<(typeof client)['2']['users']>['dm']['unblock']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2']
          .users(params)
          .dm.unblock.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet2UsersIdFollowedListsKey(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['users']>['followed_lists']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/users/{id}/followed_lists', params, keyArgs] as const
}

export function useGet2UsersIdFollowedLists<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['users']>['followed_lists']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['followed_lists']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['users']>['followed_lists']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2UsersIdFollowedListsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['followed_lists']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].users(params).followed_lists.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2UsersIdFollowedLists<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['users']>['followed_lists']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['followed_lists']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['users']>['followed_lists']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2UsersIdFollowedListsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['followed_lists']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].users(params).followed_lists.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost2UsersIdFollowedListsKey() {
  return ['2', '/2/users/{id}/followed_lists', 'POST'] as const
}

export function usePost2UsersIdFollowedLists<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['users']>['followed_lists']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['followed_lists']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['2']['users']>['followed_lists']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['2']['users']>['followed_lists']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost2UsersIdFollowedListsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['followed_lists']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['2']['users']>['followed_lists']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['2']['users']>['followed_lists']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['2']['users']>['followed_lists']['post']>[0]
            options?: Parameters<
              ReturnType<(typeof client)['2']['users']>['followed_lists']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2']
          .users(params)
          .followed_lists.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDelete2UsersIdFollowedListsListIdKey() {
  return ['2', '/2/users/{id}/followed_lists/{list_id}', 'DELETE'] as const
}

export function useDelete2UsersIdFollowedListsListId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['followed_lists']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  params2: Parameters<ReturnType<(typeof client)['2']['users']>['followed_lists']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['2']['users']>['followed_lists']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client)['2']['users']>['followed_lists']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['2']['users']>['followed_lists']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDelete2UsersIdFollowedListsListIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['2']['users']>['followed_lists']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client)['2']['users']>['followed_lists']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['2']['users']>['followed_lists']>['delete']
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
              ReturnType<ReturnType<(typeof client)['2']['users']>['followed_lists']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['2']['users']>['followed_lists']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2']
          .users(params)
          .followed_lists(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet2UsersIdFollowersKey(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['users']>['followers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/users/{id}/followers', params, keyArgs] as const
}

export function useGet2UsersIdFollowers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['followers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['followers']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['users']>['followers']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2UsersIdFollowersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['followers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].users(params).followers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2UsersIdFollowers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['followers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['followers']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['users']>['followers']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2UsersIdFollowersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['followers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].users(params).followers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet2UsersIdFollowingKey(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['users']>['following']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/users/{id}/following', params, keyArgs] as const
}

export function useGet2UsersIdFollowing<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['following']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['following']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['users']>['following']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2UsersIdFollowingKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['following']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].users(params).following.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2UsersIdFollowing<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['following']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['following']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['users']>['following']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2UsersIdFollowingKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['following']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].users(params).following.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost2UsersIdFollowingKey() {
  return ['2', '/2/users/{id}/following', 'POST'] as const
}

export function usePost2UsersIdFollowing<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['following']['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['following']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['2']['users']>['following']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['2']['users']>['following']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost2UsersIdFollowingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['following']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['2']['users']>['following']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['2']['users']>['following']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['2']['users']>['following']['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['2']['users']>['following']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2']
          .users(params)
          .following.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet2UsersIdLikedTweetsKey(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['users']>['liked_tweets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/users/{id}/liked_tweets', params, keyArgs] as const
}

export function useGet2UsersIdLikedTweets<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['liked_tweets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['liked_tweets']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['users']>['liked_tweets']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2UsersIdLikedTweetsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['liked_tweets']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].users(params).liked_tweets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2UsersIdLikedTweets<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['liked_tweets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['liked_tweets']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['users']>['liked_tweets']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2UsersIdLikedTweetsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['liked_tweets']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].users(params).liked_tweets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost2UsersIdLikesKey() {
  return ['2', '/2/users/{id}/likes', 'POST'] as const
}

export function usePost2UsersIdLikes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['likes']['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['likes']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['2']['users']>['likes']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['2']['users']>['likes']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost2UsersIdLikesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['likes']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['2']['users']>['likes']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['2']['users']>['likes']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['2']['users']>['likes']['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['2']['users']>['likes']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2'].users(params).likes.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDelete2UsersIdLikesTweetIdKey() {
  return ['2', '/2/users/{id}/likes/{tweet_id}', 'DELETE'] as const
}

export function useDelete2UsersIdLikesTweetId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['likes']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  params2: Parameters<ReturnType<(typeof client)['2']['users']>['likes']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['likes']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client)['2']['users']>['likes']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['2']['users']>['likes']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDelete2UsersIdLikesTweetIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['likes']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client)['2']['users']>['likes']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['2']['users']>['likes']>['delete']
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
              ReturnType<ReturnType<(typeof client)['2']['users']>['likes']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['2']['users']>['likes']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2']
          .users(params)
          .likes(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet2UsersIdListMembershipsKey(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['users']>['list_memberships']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/users/{id}/list_memberships', params, keyArgs] as const
}

export function useGet2UsersIdListMemberships<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['users']>['list_memberships']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['list_memberships']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['users']>['list_memberships']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2UsersIdListMembershipsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['list_memberships']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].users(params).list_memberships.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2UsersIdListMemberships<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2']['users']>['list_memberships']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['list_memberships']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['users']>['list_memberships']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2UsersIdListMembershipsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['list_memberships']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].users(params).list_memberships.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet2UsersIdMentionsKey(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['users']>['mentions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/users/{id}/mentions', params, keyArgs] as const
}

export function useGet2UsersIdMentions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['mentions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['mentions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['users']>['mentions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2UsersIdMentionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['mentions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].users(params).mentions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2UsersIdMentions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['mentions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['mentions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['users']>['mentions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2UsersIdMentionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['mentions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].users(params).mentions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet2UsersIdMutingKey(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['users']>['muting']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/users/{id}/muting', params, keyArgs] as const
}

export function useGet2UsersIdMuting<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['muting']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['muting']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['users']>['muting']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2UsersIdMutingKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['muting']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].users(params).muting.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2UsersIdMuting<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['muting']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['muting']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['users']>['muting']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2UsersIdMutingKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['muting']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].users(params).muting.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost2UsersIdMutingKey() {
  return ['2', '/2/users/{id}/muting', 'POST'] as const
}

export function usePost2UsersIdMuting<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['muting']['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['muting']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['2']['users']>['muting']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['2']['users']>['muting']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost2UsersIdMutingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['muting']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['2']['users']>['muting']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['2']['users']>['muting']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['2']['users']>['muting']['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['2']['users']>['muting']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2'].users(params).muting.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet2UsersIdOwnedListsKey(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['users']>['owned_lists']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/users/{id}/owned_lists', params, keyArgs] as const
}

export function useGet2UsersIdOwnedLists<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['owned_lists']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['owned_lists']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['users']>['owned_lists']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2UsersIdOwnedListsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['owned_lists']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].users(params).owned_lists.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2UsersIdOwnedLists<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['owned_lists']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['owned_lists']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['users']>['owned_lists']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2UsersIdOwnedListsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['owned_lists']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].users(params).owned_lists.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet2UsersIdPinnedListsKey(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['users']>['pinned_lists']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/users/{id}/pinned_lists', params, keyArgs] as const
}

export function useGet2UsersIdPinnedLists<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['pinned_lists']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['pinned_lists']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['users']>['pinned_lists']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2UsersIdPinnedListsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['pinned_lists']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].users(params).pinned_lists.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2UsersIdPinnedLists<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['pinned_lists']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['pinned_lists']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['users']>['pinned_lists']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2UsersIdPinnedListsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['pinned_lists']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].users(params).pinned_lists.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost2UsersIdPinnedListsKey() {
  return ['2', '/2/users/{id}/pinned_lists', 'POST'] as const
}

export function usePost2UsersIdPinnedLists<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['pinned_lists']['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['pinned_lists']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['2']['users']>['pinned_lists']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['2']['users']>['pinned_lists']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost2UsersIdPinnedListsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['pinned_lists']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['2']['users']>['pinned_lists']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['2']['users']>['pinned_lists']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['2']['users']>['pinned_lists']['post']>[0]
            options?: Parameters<
              ReturnType<(typeof client)['2']['users']>['pinned_lists']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2']
          .users(params)
          .pinned_lists.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDelete2UsersIdPinnedListsListIdKey() {
  return ['2', '/2/users/{id}/pinned_lists/{list_id}', 'DELETE'] as const
}

export function useDelete2UsersIdPinnedListsListId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['pinned_lists']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  params2: Parameters<ReturnType<(typeof client)['2']['users']>['pinned_lists']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['2']['users']>['pinned_lists']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client)['2']['users']>['pinned_lists']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['2']['users']>['pinned_lists']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDelete2UsersIdPinnedListsListIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['2']['users']>['pinned_lists']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client)['2']['users']>['pinned_lists']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['2']['users']>['pinned_lists']>['delete']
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
              ReturnType<ReturnType<(typeof client)['2']['users']>['pinned_lists']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['2']['users']>['pinned_lists']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2']
          .users(params)
          .pinned_lists(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet2UsersIdPublicKeysKey(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['users']>['public_keys']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/users/{id}/public_keys', params, keyArgs] as const
}

export function useGet2UsersIdPublicKeys<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['public_keys']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['public_keys']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['users']>['public_keys']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2UsersIdPublicKeysKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['public_keys']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].users(params).public_keys.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2UsersIdPublicKeys<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['public_keys']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['public_keys']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['users']>['public_keys']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2UsersIdPublicKeysKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['public_keys']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].users(params).public_keys.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost2UsersIdPublicKeysKey() {
  return ['2', '/2/users/{id}/public_keys', 'POST'] as const
}

export function usePost2UsersIdPublicKeys<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['public_keys']['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['public_keys']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['2']['users']>['public_keys']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['2']['users']>['public_keys']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost2UsersIdPublicKeysKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['public_keys']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['2']['users']>['public_keys']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['2']['users']>['public_keys']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['2']['users']>['public_keys']['post']>[0]
            options?: Parameters<
              ReturnType<(typeof client)['2']['users']>['public_keys']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2']
          .users(params)
          .public_keys.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPost2UsersIdRetweetsKey() {
  return ['2', '/2/users/{id}/retweets', 'POST'] as const
}

export function usePost2UsersIdRetweets<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['retweets']['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['retweets']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['2']['users']>['retweets']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['2']['users']>['retweets']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost2UsersIdRetweetsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['retweets']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['2']['users']>['retweets']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['2']['users']>['retweets']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['2']['users']>['retweets']['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['2']['users']>['retweets']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2'].users(params).retweets.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDelete2UsersIdRetweetsSourceTweetIdKey() {
  return ['2', '/2/users/{id}/retweets/{source_tweet_id}', 'DELETE'] as const
}

export function useDelete2UsersIdRetweetsSourceTweetId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['retweets']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  params2: Parameters<ReturnType<(typeof client)['2']['users']>['retweets']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['retweets']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client)['2']['users']>['retweets']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['2']['users']>['retweets']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDelete2UsersIdRetweetsSourceTweetIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['retweets']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client)['2']['users']>['retweets']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['2']['users']>['retweets']>['delete']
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
              ReturnType<ReturnType<(typeof client)['2']['users']>['retweets']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['2']['users']>['retweets']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2']
          .users(params)
          .retweets(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet2UsersIdSourcesKey(params: Parameters<(typeof client)['2']['users']>[0]) {
  return ['2', '/2/users/{id}/sources', params] as const
}

export function useGet2UsersIdSources<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['sources']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['sources']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['users']>['sources']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2UsersIdSourcesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['sources']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].users(params).sources.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2UsersIdSources<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['sources']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['sources']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['users']>['sources']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2UsersIdSourcesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['sources']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].users(params).sources.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost2UsersIdSourcesKey() {
  return ['2', '/2/users/{id}/sources', 'POST'] as const
}

export function usePost2UsersIdSources<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['sources']['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['sources']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['2']['users']>['sources']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['2']['users']>['sources']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost2UsersIdSourcesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['sources']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['2']['users']>['sources']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['2']['users']>['sources']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['2']['users']>['sources']['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['2']['users']>['sources']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2'].users(params).sources.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet2UsersIdSourcesSourceIdKey(
  params: Parameters<(typeof client)['2']['users']>[0],
  params2: Parameters<ReturnType<(typeof client)['2']['users']>['sources']>[0],
) {
  return ['2', '/2/users/{id}/sources/{source_id}', params, params2] as const
}

export function useGet2UsersIdSourcesSourceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['sources']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  params2: Parameters<ReturnType<(typeof client)['2']['users']>['sources']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['sources']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<(typeof client)['2']['users']>['sources']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2UsersIdSourcesSourceIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['sources']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].users(params).sources(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2UsersIdSourcesSourceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['sources']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  params2: Parameters<ReturnType<(typeof client)['2']['users']>['sources']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['sources']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<(typeof client)['2']['users']>['sources']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2UsersIdSourcesSourceIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['sources']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].users(params).sources(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPut2UsersIdSourcesSourceIdKey() {
  return ['2', '/2/users/{id}/sources/{source_id}', 'PUT'] as const
}

export function usePut2UsersIdSourcesSourceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['sources']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  params2: Parameters<ReturnType<(typeof client)['2']['users']>['sources']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['sources']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<(typeof client)['2']['users']>['sources']>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['2']['users']>['sources']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPut2UsersIdSourcesSourceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['sources']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<(typeof client)['2']['users']>['sources']>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['2']['users']>['sources']>['put']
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
              ReturnType<ReturnType<(typeof client)['2']['users']>['sources']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['2']['users']>['sources']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2']
          .users(params)
          .sources(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDelete2UsersIdSourcesSourceIdKey() {
  return ['2', '/2/users/{id}/sources/{source_id}', 'DELETE'] as const
}

export function useDelete2UsersIdSourcesSourceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['sources']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  params2: Parameters<ReturnType<(typeof client)['2']['users']>['sources']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['sources']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client)['2']['users']>['sources']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['2']['users']>['sources']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDelete2UsersIdSourcesSourceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['sources']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client)['2']['users']>['sources']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['2']['users']>['sources']>['delete']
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
              ReturnType<ReturnType<(typeof client)['2']['users']>['sources']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['2']['users']>['sources']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2']
          .users(params)
          .sources(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet2UsersIdTimelinesReverseChronologicalKey(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2']['users']>['timelines']['reverse_chronological']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/users/{id}/timelines/reverse_chronological', params, keyArgs] as const
}

export function useGet2UsersIdTimelinesReverseChronological<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2']['users']>['timelines']['reverse_chronological']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2']['users']>['timelines']['reverse_chronological']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2']['users']>['timelines']['reverse_chronological']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2UsersIdTimelinesReverseChronologicalKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2']['users']>['timelines']['reverse_chronological']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2']
          .users(params)
          .timelines.reverse_chronological.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2UsersIdTimelinesReverseChronological<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2']['users']>['timelines']['reverse_chronological']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2']['users']>['timelines']['reverse_chronological']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2']['users']>['timelines']['reverse_chronological']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2UsersIdTimelinesReverseChronologicalKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2']['users']>['timelines']['reverse_chronological']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2']
          .users(params)
          .timelines.reverse_chronological.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet2UsersIdTweetsKey(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: Parameters<ReturnType<(typeof client)['2']['users']>['tweets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/users/{id}/tweets', params, keyArgs] as const
}

export function useGet2UsersIdTweets<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['tweets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['tweets']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['users']>['tweets']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2UsersIdTweetsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['tweets']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].users(params).tweets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2UsersIdTweets<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['tweets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['tweets']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2']['users']>['tweets']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2UsersIdTweetsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['users']>['tweets']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].users(params).tweets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDelete2UsersSourceUserIdBlockingTargetUserIdKey() {
  return ['2', '/2/users/{source_user_id}/blocking/{target_user_id}', 'DELETE'] as const
}

export function useDelete2UsersSourceUserIdBlockingTargetUserId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['blocking']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  params2: Parameters<ReturnType<(typeof client)['2']['users']>['blocking']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['blocking']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client)['2']['users']>['blocking']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['2']['users']>['blocking']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDelete2UsersSourceUserIdBlockingTargetUserIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['blocking']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client)['2']['users']>['blocking']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['2']['users']>['blocking']>['delete']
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
              ReturnType<ReturnType<(typeof client)['2']['users']>['blocking']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['2']['users']>['blocking']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2']
          .users(params)
          .blocking(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDelete2UsersSourceUserIdFollowingTargetUserIdKey() {
  return ['2', '/2/users/{source_user_id}/following/{target_user_id}', 'DELETE'] as const
}

export function useDelete2UsersSourceUserIdFollowingTargetUserId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['following']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  params2: Parameters<ReturnType<(typeof client)['2']['users']>['following']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['following']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client)['2']['users']>['following']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['2']['users']>['following']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDelete2UsersSourceUserIdFollowingTargetUserIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['following']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client)['2']['users']>['following']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['2']['users']>['following']>['delete']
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
              ReturnType<ReturnType<(typeof client)['2']['users']>['following']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['2']['users']>['following']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2']
          .users(params)
          .following(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDelete2UsersSourceUserIdMutingTargetUserIdKey() {
  return ['2', '/2/users/{source_user_id}/muting/{target_user_id}', 'DELETE'] as const
}

export function useDelete2UsersSourceUserIdMutingTargetUserId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['muting']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['users']>[0],
  params2: Parameters<ReturnType<(typeof client)['2']['users']>['muting']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['muting']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client)['2']['users']>['muting']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['2']['users']>['muting']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDelete2UsersSourceUserIdMutingTargetUserIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['2']['users']>['muting']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client)['2']['users']>['muting']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['2']['users']>['muting']>['delete']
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
              ReturnType<ReturnType<(typeof client)['2']['users']>['muting']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['2']['users']>['muting']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2']
          .users(params)
          .muting(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet2WebhooksKey(
  options?: Parameters<(typeof client)['2']['webhooks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2', '/2/webhooks', keyArgs] as const
}

export function useGet2Webhooks<
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['webhooks']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['2']['webhooks']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2']['webhooks']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2WebhooksKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['webhooks']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].webhooks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet2Webhooks<
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['webhooks']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['2']['webhooks']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2']['webhooks']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet2WebhooksKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['webhooks']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2'].webhooks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost2WebhooksKey() {
  return ['2', '/2/webhooks', 'POST'] as const
}

export function usePost2Webhooks<
  TError = Exclude<Awaited<ReturnType<(typeof client)['2']['webhooks']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['2']['webhooks']['post']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['2']['webhooks']['post']>[0]
      options?: Parameters<(typeof client)['2']['webhooks']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost2WebhooksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['webhooks']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['2']['webhooks']['post']>[0]
        options?: Parameters<(typeof client)['2']['webhooks']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['2']['webhooks']['post']>[0]
            options?: Parameters<(typeof client)['2']['webhooks']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2'].webhooks.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPost2WebhooksReplayKey() {
  return ['2', '/2/webhooks/replay', 'POST'] as const
}

export function usePost2WebhooksReplay<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2']['webhooks']['replay']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2']['webhooks']['replay']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['2']['webhooks']['replay']['post']>[0]
      options?: Parameters<(typeof client)['2']['webhooks']['replay']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost2WebhooksReplayKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['2']['webhooks']['replay']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['2']['webhooks']['replay']['post']>[0]
        options?: Parameters<(typeof client)['2']['webhooks']['replay']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['2']['webhooks']['replay']['post']>[0]
            options?: Parameters<(typeof client)['2']['webhooks']['replay']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2'].webhooks.replay.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPut2WebhooksWebhookIdKey() {
  return ['2', '/2/webhooks/{webhook_id}', 'PUT'] as const
}

export function usePut2WebhooksWebhookId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['webhooks']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['webhooks']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['webhooks']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['2']['webhooks']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['2']['webhooks']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPut2WebhooksWebhookIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['webhooks']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['2']['webhooks']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['2']['webhooks']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client)['2']['webhooks']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client)['2']['webhooks']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2'].webhooks(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDelete2WebhooksWebhookIdKey() {
  return ['2', '/2/webhooks/{webhook_id}', 'DELETE'] as const
}

export function useDelete2WebhooksWebhookId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2']['webhooks']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2']['webhooks']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['webhooks']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['2']['webhooks']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['2']['webhooks']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDelete2WebhooksWebhookIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2']['webhooks']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['2']['webhooks']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['2']['webhooks']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client)['2']['webhooks']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['2']['webhooks']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2'].webhooks(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
