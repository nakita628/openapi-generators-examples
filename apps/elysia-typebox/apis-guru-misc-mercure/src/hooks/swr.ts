import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getWellKnownKey() {
  return ['.well-known'] as const
}

export function getGetWellKnownMercureKey(
  options: Parameters<(typeof client)['.well-known']['mercure']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['.well-known', '/.well-known/mercure', keyArgs] as const
}

export function useGetWellKnownMercure<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['.well-known']['mercure']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['.well-known']['mercure']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['.well-known']['mercure']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWellKnownMercureKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['.well-known']['mercure']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['.well-known'].mercure.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWellKnownMercure<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['.well-known']['mercure']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['.well-known']['mercure']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['.well-known']['mercure']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWellKnownMercureKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['.well-known']['mercure']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['.well-known'].mercure.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostWellKnownMercureKey() {
  return ['.well-known', '/.well-known/mercure', 'POST'] as const
}

export function usePostWellKnownMercure<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['.well-known']['mercure']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['.well-known']['mercure']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['.well-known']['mercure']['post']>[0]
      options?: Parameters<(typeof client)['.well-known']['mercure']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWellKnownMercureKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['.well-known']['mercure']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['.well-known']['mercure']['post']>[0]
        options?: Parameters<(typeof client)['.well-known']['mercure']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['.well-known']['mercure']['post']>[0]
            options?: Parameters<(typeof client)['.well-known']['mercure']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['.well-known'].mercure.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWellKnownMercureSubscriptionsKey() {
  return ['.well-known', '/.well-known/mercure/subscriptions'] as const
}

export function useGetWellKnownMercureSubscriptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['.well-known']['mercure']['subscriptions']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['.well-known']['mercure']['subscriptions']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['.well-known']['mercure']['subscriptions']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWellKnownMercureSubscriptionsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['.well-known']['mercure']['subscriptions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['.well-known'].mercure.subscriptions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWellKnownMercureSubscriptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['.well-known']['mercure']['subscriptions']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['.well-known']['mercure']['subscriptions']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['.well-known']['mercure']['subscriptions']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWellKnownMercureSubscriptionsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['.well-known']['mercure']['subscriptions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['.well-known'].mercure.subscriptions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetWellKnownMercureSubscriptionsTopicKey(
  params: Parameters<(typeof client)['.well-known']['mercure']['subscriptions']>[0],
) {
  return ['.well-known', '/.well-known/mercure/subscriptions/{topic}', params] as const
}

export function useGetWellKnownMercureSubscriptionsTopic<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['.well-known']['mercure']['subscriptions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['.well-known']['mercure']['subscriptions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['.well-known']['mercure']['subscriptions']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['.well-known']['mercure']['subscriptions']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWellKnownMercureSubscriptionsTopicKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['.well-known']['mercure']['subscriptions']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['.well-known'].mercure
          .subscriptions(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWellKnownMercureSubscriptionsTopic<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['.well-known']['mercure']['subscriptions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['.well-known']['mercure']['subscriptions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['.well-known']['mercure']['subscriptions']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['.well-known']['mercure']['subscriptions']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWellKnownMercureSubscriptionsTopicKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['.well-known']['mercure']['subscriptions']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['.well-known'].mercure
          .subscriptions(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetWellKnownMercureSubscriptionsTopicSubscriberKey(
  params: Parameters<(typeof client)['.well-known']['mercure']['subscriptions']>[0],
  params2: Parameters<ReturnType<(typeof client)['.well-known']['mercure']['subscriptions']>>[0],
) {
  return [
    '.well-known',
    '/.well-known/mercure/subscriptions/{topic}/{subscriber}',
    params,
    params2,
  ] as const
}

export function useGetWellKnownMercureSubscriptionsTopicSubscriber<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['.well-known']['mercure']['subscriptions']>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['.well-known']['mercure']['subscriptions']>[0],
  params2: Parameters<ReturnType<(typeof client)['.well-known']['mercure']['subscriptions']>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['.well-known']['mercure']['subscriptions']>
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['.well-known']['mercure']['subscriptions']>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWellKnownMercureSubscriptionsTopicSubscriberKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['.well-known']['mercure']['subscriptions']>
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['.well-known'].mercure
          .subscriptions(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWellKnownMercureSubscriptionsTopicSubscriber<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['.well-known']['mercure']['subscriptions']>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['.well-known']['mercure']['subscriptions']>[0],
  params2: Parameters<ReturnType<(typeof client)['.well-known']['mercure']['subscriptions']>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['.well-known']['mercure']['subscriptions']>
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['.well-known']['mercure']['subscriptions']>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWellKnownMercureSubscriptionsTopicSubscriberKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['.well-known']['mercure']['subscriptions']>
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['.well-known'].mercure
          .subscriptions(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
