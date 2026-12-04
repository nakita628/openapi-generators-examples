import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getApiKey() {
  return ['api'] as const
}

export function getGetApiRnsPubCyclesKey(
  options: Parameters<typeof client.api.rns.pub.cycles.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/rns/pub/cycles', keyArgs] as const
}

export function useGetApiRnsPubCycles<
  TError = Exclude<Awaited<ReturnType<typeof client.api.rns.pub.cycles.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.rns.pub.cycles.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.rns.pub.cycles.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiRnsPubCyclesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.rns.pub.cycles.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.rns.pub.cycles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiRnsPubCycles<
  TError = Exclude<Awaited<ReturnType<typeof client.api.rns.pub.cycles.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.rns.pub.cycles.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.rns.pub.cycles.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiRnsPubCyclesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.rns.pub.cycles.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.rns.pub.cycles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiRnsPubCyclesCycleIdKey(
  params: Parameters<typeof client.api.rns.pub.cycles>[0],
) {
  return ['api', '/api/rns/pub/cycles/{cycleId}', params] as const
}

export function useGetApiRnsPubCyclesCycleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.rns.pub.cycles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.rns.pub.cycles>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.rns.pub.cycles>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.rns.pub.cycles>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiRnsPubCyclesCycleIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.rns.pub.cycles>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.rns.pub.cycles(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiRnsPubCyclesCycleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.rns.pub.cycles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.rns.pub.cycles>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.rns.pub.cycles>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.rns.pub.cycles>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiRnsPubCyclesCycleIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.rns.pub.cycles>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.rns.pub.cycles(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiRnsPubCyclesCycleIdRetryKey() {
  return ['api', '/api/rns/pub/cycles/{cycleId}/retry', 'POST'] as const
}

export function usePostApiRnsPubCyclesCycleIdRetry<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.rns.pub.cycles>['retry']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.rns.pub.cycles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.rns.pub.cycles>['retry']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.rns.pub.cycles>['retry']['post']>[0]
        options: Parameters<ReturnType<typeof client.api.rns.pub.cycles>['retry']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiRnsPubCyclesCycleIdRetryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.rns.pub.cycles>['retry']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.rns.pub.cycles>['retry']['post']>[0]
        options: Parameters<ReturnType<typeof client.api.rns.pub.cycles>['retry']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.rns.pub.cycles>['retry']['post']>[0]
            options: Parameters<ReturnType<typeof client.api.rns.pub.cycles>['retry']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.rns.pub
          .cycles(params)
          .retry.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiRnsPubSubscriptionsKey(
  options: Parameters<typeof client.api.rns.pub.subscriptions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/rns/pub/subscriptions', keyArgs] as const
}

export function useGetApiRnsPubSubscriptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.rns.pub.subscriptions.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.rns.pub.subscriptions.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.rns.pub.subscriptions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiRnsPubSubscriptionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.rns.pub.subscriptions.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.rns.pub.subscriptions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiRnsPubSubscriptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.rns.pub.subscriptions.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.rns.pub.subscriptions.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.rns.pub.subscriptions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiRnsPubSubscriptionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.rns.pub.subscriptions.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.rns.pub.subscriptions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiRnsPubSubscriptionsKey() {
  return ['api', '/api/rns/pub/subscriptions', 'POST'] as const
}

export function usePostApiRnsPubSubscriptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.rns.pub.subscriptions.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.rns.pub.subscriptions.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.rns.pub.subscriptions.post>[0]
      options: Parameters<typeof client.api.rns.pub.subscriptions.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiRnsPubSubscriptionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.rns.pub.subscriptions.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.rns.pub.subscriptions.post>[0]
        options: Parameters<typeof client.api.rns.pub.subscriptions.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.rns.pub.subscriptions.post>[0]
            options: Parameters<typeof client.api.rns.pub.subscriptions.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.rns.pub.subscriptions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiRnsPubSubscriptionsSimulateKey() {
  return ['api', '/api/rns/pub/subscriptions/simulate', 'POST'] as const
}

export function usePostApiRnsPubSubscriptionsSimulate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.rns.pub.subscriptions.simulate.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.rns.pub.subscriptions.simulate.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.rns.pub.subscriptions.simulate.post>[0]
      options: Parameters<typeof client.api.rns.pub.subscriptions.simulate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiRnsPubSubscriptionsSimulateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.rns.pub.subscriptions.simulate.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.rns.pub.subscriptions.simulate.post>[0]
        options: Parameters<typeof client.api.rns.pub.subscriptions.simulate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.rns.pub.subscriptions.simulate.post>[0]
            options: Parameters<typeof client.api.rns.pub.subscriptions.simulate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.rns.pub.subscriptions.simulate.post(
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

export function getGetApiRnsPubSubscriptionsIdKey(
  params: Parameters<typeof client.api.rns.pub.subscriptions>[0],
) {
  return ['api', '/api/rns/pub/subscriptions/{id}', params] as const
}

export function useGetApiRnsPubSubscriptionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.rns.pub.subscriptions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.rns.pub.subscriptions>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.rns.pub.subscriptions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.rns.pub.subscriptions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiRnsPubSubscriptionsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.rns.pub.subscriptions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.rns.pub.subscriptions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiRnsPubSubscriptionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.rns.pub.subscriptions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.rns.pub.subscriptions>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.rns.pub.subscriptions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.rns.pub.subscriptions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiRnsPubSubscriptionsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.rns.pub.subscriptions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.rns.pub.subscriptions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchApiRnsPubSubscriptionsIdKey() {
  return ['api', '/api/rns/pub/subscriptions/{id}', 'PATCH'] as const
}

export function usePatchApiRnsPubSubscriptionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.rns.pub.subscriptions>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.rns.pub.subscriptions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.rns.pub.subscriptions>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.rns.pub.subscriptions>['patch']>[0]
        options: Parameters<ReturnType<typeof client.api.rns.pub.subscriptions>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiRnsPubSubscriptionsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.rns.pub.subscriptions>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.rns.pub.subscriptions>['patch']>[0]
        options: Parameters<ReturnType<typeof client.api.rns.pub.subscriptions>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.rns.pub.subscriptions>['patch']>[0]
            options: Parameters<ReturnType<typeof client.api.rns.pub.subscriptions>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.rns.pub
          .subscriptions(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiRnsPubSubscriptionsIdItemsKey() {
  return ['api', '/api/rns/pub/subscriptions/{id}/items', 'POST'] as const
}

export function usePostApiRnsPubSubscriptionsIdItems<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.rns.pub.subscriptions>['items']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.rns.pub.subscriptions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.rns.pub.subscriptions>['items']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.rns.pub.subscriptions>['items']['post']>[0]
        options: Parameters<ReturnType<typeof client.api.rns.pub.subscriptions>['items']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiRnsPubSubscriptionsIdItemsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.rns.pub.subscriptions>['items']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.rns.pub.subscriptions>['items']['post']>[0]
        options: Parameters<ReturnType<typeof client.api.rns.pub.subscriptions>['items']['post']>[1]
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
              ReturnType<typeof client.api.rns.pub.subscriptions>['items']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.rns.pub.subscriptions>['items']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.rns.pub
          .subscriptions(params)
          .items.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiRnsPubSubscriptionsIdItemsItemIdKey() {
  return ['api', '/api/rns/pub/subscriptions/{id}/items/{itemId}', 'DELETE'] as const
}

export function useDeleteApiRnsPubSubscriptionsIdItemsItemId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.rns.pub.subscriptions>['items']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.rns.pub.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.api.rns.pub.subscriptions>['items']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.rns.pub.subscriptions>['items']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.rns.pub.subscriptions>['items']>['delete']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.api.rns.pub.subscriptions>['items']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiRnsPubSubscriptionsIdItemsItemIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.rns.pub.subscriptions>['items']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.rns.pub.subscriptions>['items']>['delete']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.api.rns.pub.subscriptions>['items']>['delete']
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
              ReturnType<ReturnType<typeof client.api.rns.pub.subscriptions>['items']>['delete']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.api.rns.pub.subscriptions>['items']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.rns.pub
          .subscriptions(params)
          .items(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiRnsPubSubscriptionsIdItemsItemIdKey() {
  return ['api', '/api/rns/pub/subscriptions/{id}/items/{itemId}', 'PATCH'] as const
}

export function usePatchApiRnsPubSubscriptionsIdItemsItemId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.rns.pub.subscriptions>['items']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.rns.pub.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.api.rns.pub.subscriptions>['items']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.rns.pub.subscriptions>['items']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.rns.pub.subscriptions>['items']>['patch']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.api.rns.pub.subscriptions>['items']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiRnsPubSubscriptionsIdItemsItemIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.rns.pub.subscriptions>['items']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.rns.pub.subscriptions>['items']>['patch']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.api.rns.pub.subscriptions>['items']>['patch']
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
              ReturnType<ReturnType<typeof client.api.rns.pub.subscriptions>['items']>['patch']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.api.rns.pub.subscriptions>['items']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.rns.pub
          .subscriptions(params)
          .items(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiRnsPubSubscriptionsIdSimulateKey() {
  return ['api', '/api/rns/pub/subscriptions/{id}/simulate', 'POST'] as const
}

export function usePostApiRnsPubSubscriptionsIdSimulate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.rns.pub.subscriptions>['simulate']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.rns.pub.subscriptions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.rns.pub.subscriptions>['simulate']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.api.rns.pub.subscriptions>['simulate']['post']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.rns.pub.subscriptions>['simulate']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiRnsPubSubscriptionsIdSimulateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.rns.pub.subscriptions>['simulate']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.api.rns.pub.subscriptions>['simulate']['post']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.rns.pub.subscriptions>['simulate']['post']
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
              ReturnType<typeof client.api.rns.pub.subscriptions>['simulate']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.rns.pub.subscriptions>['simulate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.rns.pub
          .subscriptions(params)
          .simulate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiRnsPubSubscriptionsSubscriptionIdConversationMessageKey(
  params: Parameters<typeof client.api.rns.pub.subscriptions>[0],
) {
  return [
    'api',
    '/api/rns/pub/subscriptions/{subscriptionId}/conversation-message',
    params,
  ] as const
}

export function useGetApiRnsPubSubscriptionsSubscriptionIdConversationMessage<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.rns.pub.subscriptions>['conversation-message']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.rns.pub.subscriptions>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.rns.pub.subscriptions>['conversation-message']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.api.rns.pub.subscriptions>['conversation-message']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiRnsPubSubscriptionsSubscriptionIdConversationMessageKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.rns.pub.subscriptions>['conversation-message']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.rns.pub
          .subscriptions(params)
          ['conversation-message'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiRnsPubSubscriptionsSubscriptionIdConversationMessage<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.rns.pub.subscriptions>['conversation-message']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.rns.pub.subscriptions>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.rns.pub.subscriptions>['conversation-message']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.api.rns.pub.subscriptions>['conversation-message']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiRnsPubSubscriptionsSubscriptionIdConversationMessageKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.rns.pub.subscriptions>['conversation-message']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.rns.pub
          .subscriptions(params)
          ['conversation-message'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiRnsPvtPlansKey(
  options: Parameters<typeof client.api.rns.pvt.plans.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/rns/pvt/plans', keyArgs] as const
}

export function useGetApiRnsPvtPlans<
  TError = Exclude<Awaited<ReturnType<typeof client.api.rns.pvt.plans.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.rns.pvt.plans.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.rns.pvt.plans.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiRnsPvtPlansKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.rns.pvt.plans.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.rns.pvt.plans.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiRnsPvtPlans<
  TError = Exclude<Awaited<ReturnType<typeof client.api.rns.pvt.plans.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.rns.pvt.plans.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.rns.pvt.plans.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiRnsPvtPlansKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.rns.pvt.plans.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.rns.pvt.plans.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiRnsPvtPlansIdKey(params: Parameters<typeof client.api.rns.pvt.plans>[0]) {
  return ['api', '/api/rns/pvt/plans/{id}', params] as const
}

export function useGetApiRnsPvtPlansId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.rns.pvt.plans>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.rns.pvt.plans>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.rns.pvt.plans>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.rns.pvt.plans>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiRnsPvtPlansIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.rns.pvt.plans>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.rns.pvt.plans(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiRnsPvtPlansId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.rns.pvt.plans>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.rns.pvt.plans>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.rns.pvt.plans>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.rns.pvt.plans>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiRnsPvtPlansIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.rns.pvt.plans>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.rns.pvt.plans(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiRnsPvtReportsKey() {
  return ['api', '/api/rns/pvt/reports'] as const
}

export function useGetApiRnsPvtReports<
  TError = Exclude<Awaited<ReturnType<typeof client.api.rns.pvt.reports.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.rns.pvt.reports.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.rns.pvt.reports.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiRnsPvtReportsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.rns.pvt.reports.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.rns.pvt.reports.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiRnsPvtReports<
  TError = Exclude<Awaited<ReturnType<typeof client.api.rns.pvt.reports.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.rns.pvt.reports.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.rns.pvt.reports.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiRnsPvtReportsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.rns.pvt.reports.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.rns.pvt.reports.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiRnsPvtReportsReportNameDocumentsKey() {
  return ['api', '/api/rns/pvt/reports/{reportName}/documents', 'POST'] as const
}

export function usePostApiRnsPvtReportsReportNameDocuments<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.rns.pvt.reports>['documents']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.rns.pvt.reports>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.rns.pvt.reports>['documents']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.rns.pvt.reports>['documents']['post']>[0]
        options: Parameters<ReturnType<typeof client.api.rns.pvt.reports>['documents']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiRnsPvtReportsReportNameDocumentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.rns.pvt.reports>['documents']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.rns.pvt.reports>['documents']['post']>[0]
        options: Parameters<ReturnType<typeof client.api.rns.pvt.reports>['documents']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.rns.pvt.reports>['documents']['post']>[0]
            options: Parameters<
              ReturnType<typeof client.api.rns.pvt.reports>['documents']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.rns.pvt
          .reports(params)
          .documents.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiRnsPvtReportsReportNameDocumentsDocumentIdKey(
  params: Parameters<typeof client.api.rns.pvt.reports>[0],
  params2: Parameters<ReturnType<typeof client.api.rns.pvt.reports>['documents']>[0],
) {
  return [
    'api',
    '/api/rns/pvt/reports/{reportName}/documents/{documentId}',
    params,
    params2,
  ] as const
}

export function useGetApiRnsPvtReportsReportNameDocumentsDocumentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.rns.pvt.reports>['documents']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.rns.pvt.reports>[0],
  params2: Parameters<ReturnType<typeof client.api.rns.pvt.reports>['documents']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.rns.pvt.reports>['documents']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client.api.rns.pvt.reports>['documents']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiRnsPvtReportsReportNameDocumentsDocumentIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.rns.pvt.reports>['documents']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.rns.pvt
          .reports(params)
          .documents(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiRnsPvtReportsReportNameDocumentsDocumentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.rns.pvt.reports>['documents']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.rns.pvt.reports>[0],
  params2: Parameters<ReturnType<typeof client.api.rns.pvt.reports>['documents']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.rns.pvt.reports>['documents']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client.api.rns.pvt.reports>['documents']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiRnsPvtReportsReportNameDocumentsDocumentIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.rns.pvt.reports>['documents']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.rns.pvt
          .reports(params)
          .documents(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiRnsSettingsKey() {
  return ['api', '/api/rns/settings'] as const
}

export function useGetApiRnsSettings<
  TError = Exclude<Awaited<ReturnType<typeof client.api.rns.settings.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.rns.settings.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.rns.settings.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiRnsSettingsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.rns.settings.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.rns.settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiRnsSettings<
  TError = Exclude<Awaited<ReturnType<typeof client.api.rns.settings.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.rns.settings.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.rns.settings.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiRnsSettingsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.rns.settings.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.rns.settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiRnsSettingsKey() {
  return ['api', '/api/rns/settings', 'POST'] as const
}

export function usePostApiRnsSettings<
  TError = Exclude<Awaited<ReturnType<typeof client.api.rns.settings.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.rns.settings.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.rns.settings.post>[0]
      options: Parameters<typeof client.api.rns.settings.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiRnsSettingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.rns.settings.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.rns.settings.post>[0]
        options: Parameters<typeof client.api.rns.settings.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.rns.settings.post>[0]
            options: Parameters<typeof client.api.rns.settings.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.rns.settings.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
