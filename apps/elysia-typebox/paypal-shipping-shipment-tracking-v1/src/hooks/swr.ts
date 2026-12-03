import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getV1Key() {
  return ['v1'] as const
}

export function getPostV1ShippingTrackersBatchKey() {
  return ['v1', '/v1/shipping/trackers-batch', 'POST'] as const
}

export function usePostV1ShippingTrackersBatch<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.shipping)['trackers-batch']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.shipping)['trackers-batch']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1.shipping)['trackers-batch']['post']>[0]
      options?: Parameters<(typeof client.v1.shipping)['trackers-batch']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ShippingTrackersBatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1.shipping)['trackers-batch']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1.shipping)['trackers-batch']['post']>[0]
        options?: Parameters<(typeof client.v1.shipping)['trackers-batch']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v1.shipping)['trackers-batch']['post']>[0]
            options?: Parameters<(typeof client.v1.shipping)['trackers-batch']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.shipping['trackers-batch'].post(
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

export function getGetV1ShippingTrackersKey(
  options: Parameters<typeof client.v1.shipping.trackers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/shipping/trackers', keyArgs] as const
}

export function useGetV1ShippingTrackers<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.shipping.trackers.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.shipping.trackers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.shipping.trackers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ShippingTrackersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.shipping.trackers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.shipping.trackers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ShippingTrackers<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.shipping.trackers.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.shipping.trackers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.shipping.trackers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ShippingTrackersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.shipping.trackers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.shipping.trackers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1ShippingTrackersKey() {
  return ['v1', '/v1/shipping/trackers', 'POST'] as const
}

export function usePostV1ShippingTrackers<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.shipping.trackers.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.shipping.trackers.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.shipping.trackers.post>[0]
      options?: Parameters<typeof client.v1.shipping.trackers.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ShippingTrackersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.shipping.trackers.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.shipping.trackers.post>[0]
        options?: Parameters<typeof client.v1.shipping.trackers.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.shipping.trackers.post>[0]
            options?: Parameters<typeof client.v1.shipping.trackers.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.shipping.trackers.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ShippingTrackersIdKey(
  params: Parameters<typeof client.v1.shipping.trackers>[0],
  options?: Parameters<ReturnType<typeof client.v1.shipping.trackers>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/shipping/trackers/{id}', params, keyArgs] as const
}

export function useGetV1ShippingTrackersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.shipping.trackers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.shipping.trackers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.shipping.trackers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.shipping.trackers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ShippingTrackersIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.shipping.trackers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.shipping.trackers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ShippingTrackersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.shipping.trackers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.shipping.trackers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.shipping.trackers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.shipping.trackers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ShippingTrackersIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.shipping.trackers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.shipping.trackers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1ShippingTrackersIdKey() {
  return ['v1', '/v1/shipping/trackers/{id}', 'PUT'] as const
}

export function usePutV1ShippingTrackersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.shipping.trackers>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.shipping.trackers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.shipping.trackers>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.shipping.trackers>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.shipping.trackers>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1ShippingTrackersIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.shipping.trackers>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.shipping.trackers>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.shipping.trackers>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.shipping.trackers>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.shipping.trackers>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.shipping.trackers(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
