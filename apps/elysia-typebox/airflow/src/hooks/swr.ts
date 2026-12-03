import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getApiKey() {
  return ['api'] as const
}

export function getGetApiV2AssetsKey(options?: Parameters<typeof client.api.v2.assets.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/assets', keyArgs] as const
}

export function useGetApiV2Assets<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.assets.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.assets.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.assets.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2AssetsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v2.assets.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.assets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2Assets<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.assets.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.assets.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.assets.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2AssetsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v2.assets.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.assets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV2AssetsAliasesKey(
  options?: Parameters<typeof client.api.v2.assets.aliases.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/assets/aliases', keyArgs] as const
}

export function useGetApiV2AssetsAliases<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.assets.aliases.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.assets.aliases.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.assets.aliases.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2AssetsAliasesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v2.assets.aliases.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.assets.aliases.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2AssetsAliases<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.assets.aliases.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.assets.aliases.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.assets.aliases.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2AssetsAliasesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v2.assets.aliases.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.assets.aliases.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV2AssetsAliasesAssetAliasIdKey(
  params: Parameters<typeof client.api.v2.assets.aliases>[0],
) {
  return ['api', '/api/v2/assets/aliases/{asset_alias_id}', params] as const
}

export function useGetApiV2AssetsAliasesAssetAliasId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.assets.aliases>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.assets.aliases>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.assets.aliases>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.assets.aliases>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2AssetsAliasesAssetAliasIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.assets.aliases>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.assets.aliases(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2AssetsAliasesAssetAliasId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.assets.aliases>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.assets.aliases>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.assets.aliases>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.assets.aliases>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2AssetsAliasesAssetAliasIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.assets.aliases>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.assets.aliases(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV2AssetsEventsKey(
  options?: Parameters<typeof client.api.v2.assets.events.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/assets/events', keyArgs] as const
}

export function useGetApiV2AssetsEvents<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.assets.events.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.assets.events.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.assets.events.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2AssetsEventsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v2.assets.events.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.assets.events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2AssetsEvents<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.assets.events.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.assets.events.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.assets.events.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2AssetsEventsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v2.assets.events.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.assets.events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV2AssetsEventsKey() {
  return ['api', '/api/v2/assets/events', 'POST'] as const
}

export function usePostApiV2AssetsEvents<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.assets.events.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.assets.events.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v2.assets.events.post>[0]
      options?: Parameters<typeof client.api.v2.assets.events.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV2AssetsEventsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v2.assets.events.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v2.assets.events.post>[0]
        options?: Parameters<typeof client.api.v2.assets.events.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v2.assets.events.post>[0]
            options?: Parameters<typeof client.api.v2.assets.events.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2.assets.events.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV2AssetsAssetIdMaterializeKey() {
  return ['api', '/api/v2/assets/{asset_id}/materialize', 'POST'] as const
}

export function usePostApiV2AssetsAssetIdMaterialize<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.assets>['materialize']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.assets>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.assets>['materialize']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v2.assets>['materialize']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.assets>['materialize']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV2AssetsAssetIdMaterializeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.assets>['materialize']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v2.assets>['materialize']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.assets>['materialize']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v2.assets>['materialize']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v2.assets>['materialize']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2
          .assets(params)
          .materialize.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV2AssetsAssetIdQueuedEventsKey(
  params: Parameters<typeof client.api.v2.assets>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.assets>['queuedEvents']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/assets/{asset_id}/queuedEvents', params, keyArgs] as const
}

export function useGetApiV2AssetsAssetIdQueuedEvents<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.assets>['queuedEvents']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.assets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.assets>['queuedEvents']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.assets>['queuedEvents']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2AssetsAssetIdQueuedEventsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.assets>['queuedEvents']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.assets(params).queuedEvents.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2AssetsAssetIdQueuedEvents<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.assets>['queuedEvents']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.assets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.assets>['queuedEvents']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.assets>['queuedEvents']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2AssetsAssetIdQueuedEventsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.assets>['queuedEvents']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.assets(params).queuedEvents.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiV2AssetsAssetIdQueuedEventsKey() {
  return ['api', '/api/v2/assets/{asset_id}/queuedEvents', 'DELETE'] as const
}

export function useDeleteApiV2AssetsAssetIdQueuedEvents<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.assets>['queuedEvents']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.assets>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.assets>['queuedEvents']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v2.assets>['queuedEvents']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.assets>['queuedEvents']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV2AssetsAssetIdQueuedEventsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.assets>['queuedEvents']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v2.assets>['queuedEvents']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.assets>['queuedEvents']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v2.assets>['queuedEvents']['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v2.assets>['queuedEvents']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2
          .assets(params)
          .queuedEvents.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV2AssetsAssetIdKey(params: Parameters<typeof client.api.v2.assets>[0]) {
  return ['api', '/api/v2/assets/{asset_id}', params] as const
}

export function useGetApiV2AssetsAssetId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.assets>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.assets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.assets>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.assets>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2AssetsAssetIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.assets>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.assets(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2AssetsAssetId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.assets>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.assets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.assets>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.assets>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2AssetsAssetIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.assets>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.assets(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV2DagsDagIdAssetsQueuedEventsKey(
  params: Parameters<typeof client.api.v2.dags>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.dags>['assets']['queuedEvents']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/dags/{dag_id}/assets/queuedEvents', params, keyArgs] as const
}

export function useGetApiV2DagsDagIdAssetsQueuedEvents<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.dags>['assets']['queuedEvents']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['assets']['queuedEvents']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.dags>['assets']['queuedEvents']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2DagsDagIdAssetsQueuedEventsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['assets']['queuedEvents']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2
          .dags(params)
          .assets.queuedEvents.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2DagsDagIdAssetsQueuedEvents<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.dags>['assets']['queuedEvents']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['assets']['queuedEvents']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.dags>['assets']['queuedEvents']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2DagsDagIdAssetsQueuedEventsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['assets']['queuedEvents']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2
          .dags(params)
          .assets.queuedEvents.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiV2DagsDagIdAssetsQueuedEventsKey() {
  return ['api', '/api/v2/dags/{dag_id}/assets/queuedEvents', 'DELETE'] as const
}

export function useDeleteApiV2DagsDagIdAssetsQueuedEvents<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.dags>['assets']['queuedEvents']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v2.dags>['assets']['queuedEvents']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.api.v2.dags>['assets']['queuedEvents']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v2.dags>['assets']['queuedEvents']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV2DagsDagIdAssetsQueuedEventsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v2.dags>['assets']['queuedEvents']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.api.v2.dags>['assets']['queuedEvents']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v2.dags>['assets']['queuedEvents']['delete']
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
              ReturnType<typeof client.api.v2.dags>['assets']['queuedEvents']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v2.dags>['assets']['queuedEvents']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2
          .dags(params)
          .assets.queuedEvents.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV2DagsDagIdAssetsAssetIdQueuedEventsKey(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['assets']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['assets']>['queuedEvents']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v2/dags/{dag_id}/assets/{asset_id}/queuedEvents',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetApiV2DagsDagIdAssetsAssetIdQueuedEvents<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['assets']>['queuedEvents']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['assets']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v2.dags>['assets']>['queuedEvents']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v2.dags>['assets']>['queuedEvents']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2DagsDagIdAssetsAssetIdQueuedEventsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v2.dags>['assets']>['queuedEvents']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2
          .dags(params)
          .assets(params2)
          .queuedEvents.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2DagsDagIdAssetsAssetIdQueuedEvents<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['assets']>['queuedEvents']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['assets']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v2.dags>['assets']>['queuedEvents']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v2.dags>['assets']>['queuedEvents']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2DagsDagIdAssetsAssetIdQueuedEventsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v2.dags>['assets']>['queuedEvents']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2
          .dags(params)
          .assets(params2)
          .queuedEvents.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiV2DagsDagIdAssetsAssetIdQueuedEventsKey() {
  return ['api', '/api/v2/dags/{dag_id}/assets/{asset_id}/queuedEvents', 'DELETE'] as const
}

export function useDeleteApiV2DagsDagIdAssetsAssetIdQueuedEvents<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v2.dags>['assets']>['queuedEvents']['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['assets']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v2.dags>['assets']>['queuedEvents']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v2.dags>['assets']>['queuedEvents']['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v2.dags>['assets']>['queuedEvents']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV2DagsDagIdAssetsAssetIdQueuedEventsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v2.dags>['assets']>['queuedEvents']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v2.dags>['assets']>['queuedEvents']['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v2.dags>['assets']>['queuedEvents']['delete']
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
              ReturnType<ReturnType<typeof client.api.v2.dags>['assets']>['queuedEvents']['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v2.dags>['assets']>['queuedEvents']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2
          .dags(params)
          .assets(params2)
          .queuedEvents.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV2BackfillsKey(
  options: Parameters<typeof client.api.v2.backfills.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/backfills', keyArgs] as const
}

export function useGetApiV2Backfills<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.backfills.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.backfills.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v2.backfills.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2BackfillsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v2.backfills.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.backfills.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2Backfills<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.backfills.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.backfills.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v2.backfills.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2BackfillsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v2.backfills.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.backfills.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV2BackfillsKey() {
  return ['api', '/api/v2/backfills', 'POST'] as const
}

export function usePostApiV2Backfills<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.backfills.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.backfills.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v2.backfills.post>[0]
      options?: Parameters<typeof client.api.v2.backfills.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV2BackfillsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v2.backfills.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v2.backfills.post>[0]
        options?: Parameters<typeof client.api.v2.backfills.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v2.backfills.post>[0]
            options?: Parameters<typeof client.api.v2.backfills.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2.backfills.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV2BackfillsBackfillIdKey(
  params: Parameters<typeof client.api.v2.backfills>[0],
) {
  return ['api', '/api/v2/backfills/{backfill_id}', params] as const
}

export function useGetApiV2BackfillsBackfillId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.backfills>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.backfills>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.backfills>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.backfills>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2BackfillsBackfillIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.backfills>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.backfills(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2BackfillsBackfillId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.backfills>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.backfills>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.backfills>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.backfills>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2BackfillsBackfillIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.backfills>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.backfills(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV2BackfillsBackfillIdDagRunsKey(
  params: Parameters<typeof client.api.v2.backfills>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.backfills>['dag_runs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/backfills/{backfill_id}/dag_runs', params, keyArgs] as const
}

export function useGetApiV2BackfillsBackfillIdDagRuns<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.backfills>['dag_runs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.backfills>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.backfills>['dag_runs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.backfills>['dag_runs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2BackfillsBackfillIdDagRunsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.backfills>['dag_runs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.backfills(params).dag_runs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2BackfillsBackfillIdDagRuns<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.backfills>['dag_runs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.backfills>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.backfills>['dag_runs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.backfills>['dag_runs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2BackfillsBackfillIdDagRunsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.backfills>['dag_runs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.backfills(params).dag_runs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV2BackfillsBackfillIdPauseKey() {
  return ['api', '/api/v2/backfills/{backfill_id}/pause', 'PUT'] as const
}

export function usePutApiV2BackfillsBackfillIdPause<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.backfills>['pause']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.backfills>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.backfills>['pause']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v2.backfills>['pause']['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.backfills>['pause']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV2BackfillsBackfillIdPauseKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.backfills>['pause']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v2.backfills>['pause']['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.backfills>['pause']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v2.backfills>['pause']['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v2.backfills>['pause']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2
          .backfills(params)
          .pause.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutApiV2BackfillsBackfillIdUnpauseKey() {
  return ['api', '/api/v2/backfills/{backfill_id}/unpause', 'PUT'] as const
}

export function usePutApiV2BackfillsBackfillIdUnpause<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.backfills>['unpause']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.backfills>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.backfills>['unpause']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v2.backfills>['unpause']['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.backfills>['unpause']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV2BackfillsBackfillIdUnpauseKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.backfills>['unpause']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v2.backfills>['unpause']['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.backfills>['unpause']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v2.backfills>['unpause']['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v2.backfills>['unpause']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2
          .backfills(params)
          .unpause.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutApiV2BackfillsBackfillIdCancelKey() {
  return ['api', '/api/v2/backfills/{backfill_id}/cancel', 'PUT'] as const
}

export function usePutApiV2BackfillsBackfillIdCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.backfills>['cancel']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.backfills>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.backfills>['cancel']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v2.backfills>['cancel']['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.backfills>['cancel']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV2BackfillsBackfillIdCancelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.backfills>['cancel']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v2.backfills>['cancel']['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.backfills>['cancel']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v2.backfills>['cancel']['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v2.backfills>['cancel']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2
          .backfills(params)
          .cancel.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV2BackfillsDryRunKey() {
  return ['api', '/api/v2/backfills/dry_run', 'POST'] as const
}

export function usePostApiV2BackfillsDryRun<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.backfills.dry_run.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.backfills.dry_run.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v2.backfills.dry_run.post>[0]
      options?: Parameters<typeof client.api.v2.backfills.dry_run.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV2BackfillsDryRunKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v2.backfills.dry_run.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v2.backfills.dry_run.post>[0]
        options?: Parameters<typeof client.api.v2.backfills.dry_run.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v2.backfills.dry_run.post>[0]
            options?: Parameters<typeof client.api.v2.backfills.dry_run.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2.backfills.dry_run.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV2ConnectionsConnectionIdKey(
  params: Parameters<typeof client.api.v2.connections>[0],
) {
  return ['api', '/api/v2/connections/{connection_id}', params] as const
}

export function useGetApiV2ConnectionsConnectionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.connections>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.connections>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.connections>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.connections>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2ConnectionsConnectionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.connections>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.connections(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2ConnectionsConnectionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.connections>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.connections>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.connections>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.connections>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2ConnectionsConnectionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.connections>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.connections(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiV2ConnectionsConnectionIdKey() {
  return ['api', '/api/v2/connections/{connection_id}', 'DELETE'] as const
}

export function useDeleteApiV2ConnectionsConnectionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.connections>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.connections>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.connections>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v2.connections>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.connections>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV2ConnectionsConnectionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.connections>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v2.connections>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.connections>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v2.connections>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v2.connections>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2
          .connections(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiV2ConnectionsConnectionIdKey() {
  return ['api', '/api/v2/connections/{connection_id}', 'PATCH'] as const
}

export function usePatchApiV2ConnectionsConnectionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.connections>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.connections>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.connections>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v2.connections>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.connections>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiV2ConnectionsConnectionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.connections>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v2.connections>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.connections>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v2.connections>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.v2.connections>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2.connections(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV2ConnectionsEnqueueTestKey() {
  return ['api', '/api/v2/connections/enqueue-test'] as const
}

export function useGetApiV2ConnectionsEnqueueTest<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2.connections)['enqueue-test']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v2.connections)['enqueue-test']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.v2.connections)['enqueue-test']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2ConnectionsEnqueueTestKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.v2.connections)['enqueue-test']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.connections['enqueue-test'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2ConnectionsEnqueueTest<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2.connections)['enqueue-test']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v2.connections)['enqueue-test']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.v2.connections)['enqueue-test']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2ConnectionsEnqueueTestKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.v2.connections)['enqueue-test']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.connections['enqueue-test'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV2ConnectionsEnqueueTestKey() {
  return ['api', '/api/v2/connections/enqueue-test', 'POST'] as const
}

export function usePostApiV2ConnectionsEnqueueTest<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2.connections)['enqueue-test']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v2.connections)['enqueue-test']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.v2.connections)['enqueue-test']['post']>[0]
      options?: Parameters<(typeof client.api.v2.connections)['enqueue-test']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV2ConnectionsEnqueueTestKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.v2.connections)['enqueue-test']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.v2.connections)['enqueue-test']['post']>[0]
        options?: Parameters<(typeof client.api.v2.connections)['enqueue-test']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.v2.connections)['enqueue-test']['post']>[0]
            options?: Parameters<(typeof client.api.v2.connections)['enqueue-test']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2.connections['enqueue-test'].post(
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

export function getGetApiV2ConnectionsKey(
  options?: Parameters<typeof client.api.v2.connections.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/connections', keyArgs] as const
}

export function useGetApiV2Connections<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.connections.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.connections.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.connections.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2ConnectionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v2.connections.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.connections.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2Connections<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.connections.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.connections.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.connections.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2ConnectionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v2.connections.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.connections.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV2ConnectionsKey() {
  return ['api', '/api/v2/connections', 'POST'] as const
}

export function usePostApiV2Connections<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.connections.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.connections.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v2.connections.post>[0]
      options?: Parameters<typeof client.api.v2.connections.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV2ConnectionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v2.connections.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v2.connections.post>[0]
        options?: Parameters<typeof client.api.v2.connections.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v2.connections.post>[0]
            options?: Parameters<typeof client.api.v2.connections.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2.connections.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiV2ConnectionsKey() {
  return ['api', '/api/v2/connections', 'PATCH'] as const
}

export function usePatchApiV2Connections<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.connections.patch>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.connections.patch>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v2.connections.patch>[0]
      options?: Parameters<typeof client.api.v2.connections.patch>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiV2ConnectionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v2.connections.patch>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v2.connections.patch>[0]
        options?: Parameters<typeof client.api.v2.connections.patch>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v2.connections.patch>[0]
            options?: Parameters<typeof client.api.v2.connections.patch>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2.connections.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV2ConnectionsTestKey() {
  return ['api', '/api/v2/connections/test', 'POST'] as const
}

export function usePostApiV2ConnectionsTest<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.connections.test.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.connections.test.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v2.connections.test.post>[0]
      options?: Parameters<typeof client.api.v2.connections.test.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV2ConnectionsTestKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v2.connections.test.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v2.connections.test.post>[0]
        options?: Parameters<typeof client.api.v2.connections.test.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v2.connections.test.post>[0]
            options?: Parameters<typeof client.api.v2.connections.test.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2.connections.test.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV2ConnectionsDefaultsKey() {
  return ['api', '/api/v2/connections/defaults', 'POST'] as const
}

export function usePostApiV2ConnectionsDefaults<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.connections.defaults.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.connections.defaults.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.api.v2.connections.defaults.post>[0]
      options?: Parameters<typeof client.api.v2.connections.defaults.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV2ConnectionsDefaultsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v2.connections.defaults.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.api.v2.connections.defaults.post>[0]
        options?: Parameters<typeof client.api.v2.connections.defaults.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.api.v2.connections.defaults.post>[0]
            options?: Parameters<typeof client.api.v2.connections.defaults.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2.connections.defaults.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV2DagsDagIdDagRunsDagRunIdKey(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
) {
  return ['api', '/api/v2/dags/{dag_id}/dagRuns/{dag_run_id}', params, params2] as const
}

export function useGetApiV2DagsDagIdDagRunsDagRunId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2DagsDagIdDagRunsDagRunIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.dags(params).dagRuns(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2DagsDagIdDagRunsDagRunId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2DagsDagIdDagRunsDagRunIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.dags(params).dagRuns(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiV2DagsDagIdDagRunsDagRunIdKey() {
  return ['api', '/api/v2/dags/{dag_id}/dagRuns/{dag_run_id}', 'DELETE'] as const
}

export function useDeleteApiV2DagsDagIdDagRunsDagRunId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV2DagsDagIdDagRunsDagRunIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['delete']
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
              ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2
          .dags(params)
          .dagRuns(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiV2DagsDagIdDagRunsDagRunIdKey() {
  return ['api', '/api/v2/dags/{dag_id}/dagRuns/{dag_run_id}', 'PATCH'] as const
}

export function usePatchApiV2DagsDagIdDagRunsDagRunId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['patch']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiV2DagsDagIdDagRunsDagRunIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['patch']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['patch']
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
              ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2
          .dags(params)
          .dagRuns(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV2DagsDagIdDagRunsKey(
  params: Parameters<typeof client.api.v2.dags>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/dags/{dag_id}/dagRuns', params, keyArgs] as const
}

export function useGetApiV2DagsDagIdDagRuns<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2DagsDagIdDagRunsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.dags(params).dagRuns.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2DagsDagIdDagRuns<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2DagsDagIdDagRunsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.dags(params).dagRuns.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV2DagsDagIdDagRunsKey() {
  return ['api', '/api/v2/dags/{dag_id}/dagRuns', 'POST'] as const
}

export function usePostApiV2DagsDagIdDagRuns<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV2DagsDagIdDagRunsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2.dags(params).dagRuns.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiV2DagsDagIdDagRunsKey() {
  return ['api', '/api/v2/dags/{dag_id}/dagRuns', 'PATCH'] as const
}

export function usePatchApiV2DagsDagIdDagRuns<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiV2DagsDagIdDagRunsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2
          .dags(params)
          .dagRuns.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV2DagsDagIdDagRunsDagRunIdUpstreamAssetEventsKey(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
) {
  return [
    'api',
    '/api/v2/dags/{dag_id}/dagRuns/{dag_run_id}/upstreamAssetEvents',
    params,
    params2,
  ] as const
}

export function useGetApiV2DagsDagIdDagRunsDagRunIdUpstreamAssetEvents<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['upstreamAssetEvents']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v2.dags>['dagRuns']
            >['upstreamAssetEvents']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['upstreamAssetEvents']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2DagsDagIdDagRunsDagRunIdUpstreamAssetEventsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v2.dags>['dagRuns']
            >['upstreamAssetEvents']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2
          .dags(params)
          .dagRuns(params2)
          .upstreamAssetEvents.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2DagsDagIdDagRunsDagRunIdUpstreamAssetEvents<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['upstreamAssetEvents']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v2.dags>['dagRuns']
            >['upstreamAssetEvents']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['upstreamAssetEvents']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2DagsDagIdDagRunsDagRunIdUpstreamAssetEventsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v2.dags>['dagRuns']
            >['upstreamAssetEvents']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2
          .dags(params)
          .dagRuns(params2)
          .upstreamAssetEvents.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV2DagsDagIdDagRunsDagRunIdClearKey() {
  return ['api', '/api/v2/dags/{dag_id}/dagRuns/{dag_run_id}/clear', 'POST'] as const
}

export function usePostApiV2DagsDagIdDagRunsDagRunIdClear<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['clear']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['clear']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['clear']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['clear']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV2DagsDagIdDagRunsDagRunIdClearKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['clear']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['clear']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['clear']['post']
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
              ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['clear']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['clear']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2
          .dags(params)
          .dagRuns(params2)
          .clear.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV2DagsDagIdDagRunsDagRunIdWaitKey(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['wait']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v2/dags/{dag_id}/dagRuns/{dag_run_id}/wait',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetApiV2DagsDagIdDagRunsDagRunIdWait<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['wait']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['wait']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['wait']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2DagsDagIdDagRunsDagRunIdWaitKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['wait']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2
          .dags(params)
          .dagRuns(params2)
          .wait.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2DagsDagIdDagRunsDagRunIdWait<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['wait']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['wait']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['wait']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2DagsDagIdDagRunsDagRunIdWaitKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['wait']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2
          .dags(params)
          .dagRuns(params2)
          .wait.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV2DagsDagIdDagRunsListKey() {
  return ['api', '/api/v2/dags/{dag_id}/dagRuns/list', 'POST'] as const
}

export function usePostApiV2DagsDagIdDagRunsList<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']['list']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']['list']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']['list']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']['list']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV2DagsDagIdDagRunsListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']['list']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']['list']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']['list']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']['list']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v2.dags>['dagRuns']['list']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2
          .dags(params)
          .dagRuns.list.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV2DagsDagIdClearDagRunsKey() {
  return ['api', '/api/v2/dags/{dag_id}/clearDagRuns', 'POST'] as const
}

export function usePostApiV2DagsDagIdClearDagRuns<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['clearDagRuns']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['clearDagRuns']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v2.dags>['clearDagRuns']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.dags>['clearDagRuns']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV2DagsDagIdClearDagRunsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['clearDagRuns']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v2.dags>['clearDagRuns']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.dags>['clearDagRuns']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v2.dags>['clearDagRuns']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v2.dags>['clearDagRuns']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2
          .dags(params)
          .clearDagRuns.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV2DagsDagIdClearPartitionsKey() {
  return ['api', '/api/v2/dags/{dag_id}/clearPartitions', 'POST'] as const
}

export function usePostApiV2DagsDagIdClearPartitions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['clearPartitions']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['clearPartitions']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v2.dags>['clearPartitions']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.dags>['clearPartitions']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV2DagsDagIdClearPartitionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['clearPartitions']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v2.dags>['clearPartitions']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.dags>['clearPartitions']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v2.dags>['clearPartitions']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v2.dags>['clearPartitions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2
          .dags(params)
          .clearPartitions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV2DagSourcesDagIdKey(
  params: Parameters<typeof client.api.v2.dagSources>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.dagSources>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/dagSources/{dag_id}', params, keyArgs] as const
}

export function useGetApiV2DagSourcesDagId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.dagSources>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dagSources>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.dagSources>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.dagSources>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2DagSourcesDagIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.dagSources>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.dagSources(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2DagSourcesDagId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.dagSources>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dagSources>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.dagSources>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.dagSources>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2DagSourcesDagIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.dagSources>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.dagSources(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV2DagBundlesKey(
  options?: Parameters<typeof client.api.v2.dagBundles.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/dagBundles', keyArgs] as const
}

export function useGetApiV2DagBundles<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.dagBundles.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.dagBundles.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.dagBundles.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2DagBundlesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v2.dagBundles.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.dagBundles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2DagBundles<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.dagBundles.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.dagBundles.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.dagBundles.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2DagBundlesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v2.dagBundles.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.dagBundles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV2DagBundlesBundleNameKey(
  params: Parameters<typeof client.api.v2.dagBundles>[0],
) {
  return ['api', '/api/v2/dagBundles/{bundle_name}', params] as const
}

export function useGetApiV2DagBundlesBundleName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.dagBundles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dagBundles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.dagBundles>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.dagBundles>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2DagBundlesBundleNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.dagBundles>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.dagBundles(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2DagBundlesBundleName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.dagBundles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dagBundles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.dagBundles>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.dagBundles>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2DagBundlesBundleNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.dagBundles>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.dagBundles(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV2DagBundlesBundleNameFilesKey(
  params: Parameters<typeof client.api.v2.dagBundles>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.dagBundles>['files']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/dagBundles/{bundle_name}/files', params, keyArgs] as const
}

export function useGetApiV2DagBundlesBundleNameFiles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.dagBundles>['files']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dagBundles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.dagBundles>['files']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.dagBundles>['files']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2DagBundlesBundleNameFilesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.dagBundles>['files']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.dagBundles(params).files.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2DagBundlesBundleNameFiles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.dagBundles>['files']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dagBundles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.dagBundles>['files']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.dagBundles>['files']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2DagBundlesBundleNameFilesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.dagBundles>['files']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.dagBundles(params).files.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV2DagStatsKey(options?: Parameters<typeof client.api.v2.dagStats.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/dagStats', keyArgs] as const
}

export function useGetApiV2DagStats<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.dagStats.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.dagStats.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.dagStats.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2DagStatsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v2.dagStats.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.dagStats.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2DagStats<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.dagStats.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.dagStats.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.dagStats.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2DagStatsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v2.dagStats.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.dagStats.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV2ConfigKey(options?: Parameters<typeof client.api.v2.config.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/config', keyArgs] as const
}

export function useGetApiV2Config<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.config.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.config.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.config.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2ConfigKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v2.config.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.config.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2Config<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.config.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.config.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.config.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2ConfigKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v2.config.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.config.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV2ConfigSectionSectionOptionOptionKey(
  params: Parameters<typeof client.api.v2.config.section>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.config.section>['option']>[0],
) {
  return ['api', '/api/v2/config/section/{section}/option/{option}', params, params2] as const
}

export function useGetApiV2ConfigSectionSectionOptionOption<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.config.section>['option']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.config.section>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.config.section>['option']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v2.config.section>['option']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v2.config.section>['option']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2ConfigSectionSectionOptionOptionKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v2.config.section>['option']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.config
          .section(params)
          .option(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2ConfigSectionSectionOptionOption<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.config.section>['option']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.config.section>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.config.section>['option']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v2.config.section>['option']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v2.config.section>['option']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2ConfigSectionSectionOptionOptionKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v2.config.section>['option']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.config
          .section(params)
          .option(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV2DagWarningsKey(
  options?: Parameters<typeof client.api.v2.dagWarnings.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/dagWarnings', keyArgs] as const
}

export function useGetApiV2DagWarnings<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.dagWarnings.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.dagWarnings.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.dagWarnings.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2DagWarningsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v2.dagWarnings.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.dagWarnings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2DagWarnings<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.dagWarnings.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.dagWarnings.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.dagWarnings.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2DagWarningsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v2.dagWarnings.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.dagWarnings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV2DagsKey(options?: Parameters<typeof client.api.v2.dags.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/dags', keyArgs] as const
}

export function useGetApiV2Dags<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.dags.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.dags.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.dags.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2DagsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v2.dags.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.dags.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2Dags<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.dags.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.dags.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.dags.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2DagsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v2.dags.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.dags.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchApiV2DagsKey() {
  return ['api', '/api/v2/dags', 'PATCH'] as const
}

export function usePatchApiV2Dags<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.dags.patch>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.dags.patch>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v2.dags.patch>[0]
      options?: Parameters<typeof client.api.v2.dags.patch>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiV2DagsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v2.dags.patch>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v2.dags.patch>[0]
        options?: Parameters<typeof client.api.v2.dags.patch>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v2.dags.patch>[0]
            options?: Parameters<typeof client.api.v2.dags.patch>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2.dags.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV2DagsDagIdKey(params: Parameters<typeof client.api.v2.dags>[0]) {
  return ['api', '/api/v2/dags/{dag_id}', params] as const
}

export function useGetApiV2DagsDagId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.dags>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2DagsDagIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.dags(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2DagsDagId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.dags>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2DagsDagIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.dags(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiV2DagsDagIdKey() {
  return ['api', '/api/v2/dags/{dag_id}', 'DELETE'] as const
}

export function useDeleteApiV2DagsDagId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v2.dags>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.dags>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV2DagsDagIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v2.dags>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.dags>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v2.dags>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v2.dags>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2.dags(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiV2DagsDagIdKey() {
  return ['api', '/api/v2/dags/{dag_id}', 'PATCH'] as const
}

export function usePatchApiV2DagsDagId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v2.dags>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.dags>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiV2DagsDagIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v2.dags>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.dags>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v2.dags>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.v2.dags>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2.dags(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV2DagsDagIdDetailsKey(params: Parameters<typeof client.api.v2.dags>[0]) {
  return ['api', '/api/v2/dags/{dag_id}/details', params] as const
}

export function useGetApiV2DagsDagIdDetails<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['details']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['details']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.dags>['details']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2DagsDagIdDetailsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['details']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.dags(params).details.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2DagsDagIdDetails<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['details']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['details']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.dags>['details']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2DagsDagIdDetailsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['details']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.dags(params).details.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchApiV2DagsBulkKey() {
  return ['api', '/api/v2/dags/bulk', 'PATCH'] as const
}

export function usePatchApiV2DagsBulk<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.dags.bulk.patch>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.dags.bulk.patch>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v2.dags.bulk.patch>[0]
      options?: Parameters<typeof client.api.v2.dags.bulk.patch>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiV2DagsBulkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v2.dags.bulk.patch>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v2.dags.bulk.patch>[0]
        options?: Parameters<typeof client.api.v2.dags.bulk.patch>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v2.dags.bulk.patch>[0]
            options?: Parameters<typeof client.api.v2.dags.bulk.patch>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2.dags.bulk.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV2DagsDagIdFavoriteKey() {
  return ['api', '/api/v2/dags/{dag_id}/favorite', 'POST'] as const
}

export function usePostApiV2DagsDagIdFavorite<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['favorite']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['favorite']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v2.dags>['favorite']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.dags>['favorite']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV2DagsDagIdFavoriteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['favorite']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v2.dags>['favorite']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.dags>['favorite']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v2.dags>['favorite']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v2.dags>['favorite']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2
          .dags(params)
          .favorite.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV2DagsDagIdUnfavoriteKey() {
  return ['api', '/api/v2/dags/{dag_id}/unfavorite', 'POST'] as const
}

export function usePostApiV2DagsDagIdUnfavorite<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['unfavorite']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['unfavorite']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v2.dags>['unfavorite']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.dags>['unfavorite']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV2DagsDagIdUnfavoriteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['unfavorite']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v2.dags>['unfavorite']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.dags>['unfavorite']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v2.dags>['unfavorite']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v2.dags>['unfavorite']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2
          .dags(params)
          .unfavorite.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV2EventLogsEventLogIdKey(
  params: Parameters<typeof client.api.v2.eventLogs>[0],
) {
  return ['api', '/api/v2/eventLogs/{event_log_id}', params] as const
}

export function useGetApiV2EventLogsEventLogId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.eventLogs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.eventLogs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.eventLogs>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.eventLogs>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2EventLogsEventLogIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.eventLogs>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.eventLogs(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2EventLogsEventLogId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.eventLogs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.eventLogs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.eventLogs>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.eventLogs>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2EventLogsEventLogIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.eventLogs>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.eventLogs(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV2EventLogsKey(
  options?: Parameters<typeof client.api.v2.eventLogs.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/eventLogs', keyArgs] as const
}

export function useGetApiV2EventLogs<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.eventLogs.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.eventLogs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.eventLogs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2EventLogsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v2.eventLogs.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.eventLogs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2EventLogs<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.eventLogs.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.eventLogs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.eventLogs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2EventLogsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v2.eventLogs.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.eventLogs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdLinksKey(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
    >['links']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v2/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances/{task_id}/links',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function useGetApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdLinks<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
        >['links']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
            >['links']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
      >['links']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdLinksKey(
            params,
            params2,
            params3,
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
              ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
            >['links']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2
          .dags(params)
          .dagRuns(params2)
          .taskInstances(params3)
          .links.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdLinks<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
        >['links']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
            >['links']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
      >['links']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdLinksKey(
            params,
            params2,
            params3,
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
              ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
            >['links']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2
          .dags(params)
          .dagRuns(params2)
          .taskInstances(params3)
          .links.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV2ImportErrorsImportErrorIdKey(
  params: Parameters<typeof client.api.v2.importErrors>[0],
) {
  return ['api', '/api/v2/importErrors/{import_error_id}', params] as const
}

export function useGetApiV2ImportErrorsImportErrorId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.importErrors>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.importErrors>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.importErrors>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.importErrors>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2ImportErrorsImportErrorIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.importErrors>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.importErrors(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2ImportErrorsImportErrorId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.importErrors>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.importErrors>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.importErrors>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.importErrors>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2ImportErrorsImportErrorIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.importErrors>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.importErrors(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV2ImportErrorsKey(
  options?: Parameters<typeof client.api.v2.importErrors.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/importErrors', keyArgs] as const
}

export function useGetApiV2ImportErrors<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.importErrors.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.importErrors.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.importErrors.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2ImportErrorsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v2.importErrors.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.importErrors.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2ImportErrors<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.importErrors.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.importErrors.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.importErrors.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2ImportErrorsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v2.importErrors.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.importErrors.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV2JobsKey(options?: Parameters<typeof client.api.v2.jobs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/jobs', keyArgs] as const
}

export function useGetApiV2Jobs<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.jobs.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.jobs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.jobs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2JobsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v2.jobs.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.jobs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2Jobs<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.jobs.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.jobs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.jobs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2JobsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v2.jobs.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.jobs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV2PluginsKey(options?: Parameters<typeof client.api.v2.plugins.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/plugins', keyArgs] as const
}

export function useGetApiV2Plugins<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.plugins.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.plugins.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.plugins.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2PluginsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v2.plugins.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.plugins.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2Plugins<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.plugins.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.plugins.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.plugins.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2PluginsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v2.plugins.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.plugins.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV2PluginsImportErrorsKey() {
  return ['api', '/api/v2/plugins/importErrors'] as const
}

export function useGetApiV2PluginsImportErrors<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.plugins.importErrors.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.plugins.importErrors.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.plugins.importErrors.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2PluginsImportErrorsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v2.plugins.importErrors.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.plugins.importErrors.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2PluginsImportErrors<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.plugins.importErrors.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.plugins.importErrors.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.plugins.importErrors.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2PluginsImportErrorsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v2.plugins.importErrors.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.plugins.importErrors.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV2PoolsPoolNameKey(params: Parameters<typeof client.api.v2.pools>[0]) {
  return ['api', '/api/v2/pools/{pool_name}', params] as const
}

export function useGetApiV2PoolsPoolName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.pools>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.pools>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.pools>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.pools>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2PoolsPoolNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.pools>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.pools(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2PoolsPoolName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.pools>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.pools>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.pools>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.pools>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2PoolsPoolNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.pools>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.pools(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiV2PoolsPoolNameKey() {
  return ['api', '/api/v2/pools/{pool_name}', 'DELETE'] as const
}

export function useDeleteApiV2PoolsPoolName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.pools>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.pools>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.pools>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v2.pools>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.pools>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV2PoolsPoolNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.pools>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v2.pools>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.pools>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v2.pools>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v2.pools>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2.pools(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiV2PoolsPoolNameKey() {
  return ['api', '/api/v2/pools/{pool_name}', 'PATCH'] as const
}

export function usePatchApiV2PoolsPoolName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.pools>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.pools>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.pools>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v2.pools>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.pools>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiV2PoolsPoolNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.pools>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v2.pools>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.pools>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v2.pools>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.v2.pools>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2.pools(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV2PoolsKey(options?: Parameters<typeof client.api.v2.pools.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/pools', keyArgs] as const
}

export function useGetApiV2Pools<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.pools.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.pools.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.pools.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2PoolsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v2.pools.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.pools.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2Pools<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.pools.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.pools.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.pools.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2PoolsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v2.pools.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.pools.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV2PoolsKey() {
  return ['api', '/api/v2/pools', 'POST'] as const
}

export function usePostApiV2Pools<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.pools.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.pools.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v2.pools.post>[0]
      options?: Parameters<typeof client.api.v2.pools.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV2PoolsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v2.pools.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v2.pools.post>[0]
        options?: Parameters<typeof client.api.v2.pools.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v2.pools.post>[0]
            options?: Parameters<typeof client.api.v2.pools.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2.pools.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiV2PoolsKey() {
  return ['api', '/api/v2/pools', 'PATCH'] as const
}

export function usePatchApiV2Pools<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.pools.patch>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.pools.patch>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v2.pools.patch>[0]
      options?: Parameters<typeof client.api.v2.pools.patch>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiV2PoolsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v2.pools.patch>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v2.pools.patch>[0]
        options?: Parameters<typeof client.api.v2.pools.patch>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v2.pools.patch>[0]
            options?: Parameters<typeof client.api.v2.pools.patch>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2.pools.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV2ProvidersKey(
  options?: Parameters<typeof client.api.v2.providers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/providers', keyArgs] as const
}

export function useGetApiV2Providers<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.providers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.providers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.providers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2ProvidersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v2.providers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.providers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2Providers<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.providers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.providers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.providers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2ProvidersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v2.providers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.providers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV2ProvidersProviderNameKey(
  params: Parameters<typeof client.api.v2.providers>[0],
) {
  return ['api', '/api/v2/providers/{provider_name}', params] as const
}

export function useGetApiV2ProvidersProviderName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.providers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.providers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.providers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.providers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2ProvidersProviderNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.providers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.providers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2ProvidersProviderName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.providers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.providers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.providers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.providers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2ProvidersProviderNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.providers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.providers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV2AssetsAssetIdStateStoreKey(
  params: Parameters<typeof client.api.v2.assets>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.assets>['state-store']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/assets/{asset_id}/state-store', params, keyArgs] as const
}

export function useGetApiV2AssetsAssetIdStateStore<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.assets>['state-store']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.assets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.assets>['state-store']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.assets>['state-store']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2AssetsAssetIdStateStoreKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.assets>['state-store']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.assets(params)['state-store'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2AssetsAssetIdStateStore<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.assets>['state-store']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.assets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.assets>['state-store']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.assets>['state-store']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2AssetsAssetIdStateStoreKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.assets>['state-store']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.assets(params)['state-store'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiV2AssetsAssetIdStateStoreKey() {
  return ['api', '/api/v2/assets/{asset_id}/state-store', 'DELETE'] as const
}

export function useDeleteApiV2AssetsAssetIdStateStore<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.assets>['state-store']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.assets>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.assets>['state-store']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v2.assets>['state-store']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.assets>['state-store']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV2AssetsAssetIdStateStoreKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.assets>['state-store']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v2.assets>['state-store']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.assets>['state-store']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v2.assets>['state-store']['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v2.assets>['state-store']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2
          .assets(params)
          ['state-store'].delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV2AssetsAssetIdStateStoreKeyKey(
  params: Parameters<typeof client.api.v2.assets>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.assets>['state-store']>[0],
) {
  return ['api', '/api/v2/assets/{asset_id}/state-store/{key}', params, params2] as const
}

export function useGetApiV2AssetsAssetIdStateStoreKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.assets>['state-store']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.assets>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.assets>['state-store']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v2.assets>['state-store']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v2.assets>['state-store']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2AssetsAssetIdStateStoreKeyKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v2.assets>['state-store']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2
          .assets(params)
          ['state-store'](params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2AssetsAssetIdStateStoreKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.assets>['state-store']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.assets>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.assets>['state-store']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v2.assets>['state-store']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v2.assets>['state-store']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2AssetsAssetIdStateStoreKeyKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v2.assets>['state-store']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2
          .assets(params)
          ['state-store'](params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV2AssetsAssetIdStateStoreKeyKey() {
  return ['api', '/api/v2/assets/{asset_id}/state-store/{key}', 'PUT'] as const
}

export function usePutApiV2AssetsAssetIdStateStoreKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.assets>['state-store']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.assets>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.assets>['state-store']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v2.assets>['state-store']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v2.assets>['state-store']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v2.assets>['state-store']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV2AssetsAssetIdStateStoreKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v2.assets>['state-store']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v2.assets>['state-store']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v2.assets>['state-store']>['put']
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
              ReturnType<ReturnType<typeof client.api.v2.assets>['state-store']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v2.assets>['state-store']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2
          .assets(params)
          ['state-store'](params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV2AssetsAssetIdStateStoreKeyKey() {
  return ['api', '/api/v2/assets/{asset_id}/state-store/{key}', 'DELETE'] as const
}

export function useDeleteApiV2AssetsAssetIdStateStoreKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.assets>['state-store']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.assets>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.assets>['state-store']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v2.assets>['state-store']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v2.assets>['state-store']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v2.assets>['state-store']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV2AssetsAssetIdStateStoreKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v2.assets>['state-store']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v2.assets>['state-store']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v2.assets>['state-store']>['delete']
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
              ReturnType<ReturnType<typeof client.api.v2.assets>['state-store']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v2.assets>['state-store']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2
          .assets(params)
          ['state-store'](params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStoreKey(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
    >['state-store']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v2/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances/{task_id}/state-store',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function useGetApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStore<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
        >['state-store']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
            >['state-store']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
      >['state-store']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStoreKey(
            params,
            params2,
            params3,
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
              ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
            >['state-store']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2
          .dags(params)
          .dagRuns(params2)
          .taskInstances(params3)
          ['state-store'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStore<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
        >['state-store']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
            >['state-store']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
      >['state-store']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStoreKey(
            params,
            params2,
            params3,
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
              ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
            >['state-store']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2
          .dags(params)
          .dagRuns(params2)
          .taskInstances(params3)
          ['state-store'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStoreKey() {
  return [
    'api',
    '/api/v2/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances/{task_id}/state-store',
    'DELETE',
  ] as const
}

export function useDeleteApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStore<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
        >['state-store']['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
            >['state-store']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
          >['state-store']['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
          >['state-store']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStoreKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
            >['state-store']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
          >['state-store']['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
          >['state-store']['delete']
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
                ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
              >['state-store']['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
              >['state-store']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2
          .dags(params)
          .dagRuns(params2)
          .taskInstances(params3)
          ['state-store'].delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStoreKeyKey(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
    >['state-store']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
      >['state-store']
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v2/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances/{task_id}/state-store/{key}',
    params,
    params2,
    params3,
    params4,
    keyArgs,
  ] as const
}

export function useGetApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStoreKey<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
          >['state-store']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
    >['state-store']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
              >['state-store']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
        >['state-store']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStoreKeyKey(
            params,
            params2,
            params3,
            params4,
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
                ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
              >['state-store']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2
          .dags(params)
          .dagRuns(params2)
          .taskInstances(params3)
          ['state-store'](params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStoreKey<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
          >['state-store']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
    >['state-store']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
              >['state-store']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
        >['state-store']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStoreKeyKey(
            params,
            params2,
            params3,
            params4,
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
                ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
              >['state-store']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2
          .dags(params)
          .dagRuns(params2)
          .taskInstances(params3)
          ['state-store'](params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStoreKeyKey() {
  return [
    'api',
    '/api/v2/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances/{task_id}/state-store/{key}',
    'PUT',
  ] as const
}

export function usePutApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStoreKey<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
          >['state-store']
        >['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
    >['state-store']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
              >['state-store']
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
            >['state-store']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
            >['state-store']
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPutApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStoreKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
              >['state-store']
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
            >['state-store']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
            >['state-store']
          >['put']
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
                ReturnType<
                  ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
                >['state-store']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
                >['state-store']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2
          .dags(params)
          .dagRuns(params2)
          .taskInstances(params3)
          ['state-store'](params4)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStoreKeyKey() {
  return [
    'api',
    '/api/v2/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances/{task_id}/state-store/{key}',
    'DELETE',
  ] as const
}

export function useDeleteApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStoreKey<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
          >['state-store']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
    >['state-store']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
              >['state-store']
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
              ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
            >['state-store']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
            >['state-store']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStoreKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
              >['state-store']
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
              ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
            >['state-store']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
            >['state-store']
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
                  ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
                >['state-store']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
                >['state-store']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2
          .dags(params)
          .dagRuns(params2)
          .taskInstances(params3)
          ['state-store'](params4)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStoreKeyKey() {
  return [
    'api',
    '/api/v2/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances/{task_id}/state-store/{key}',
    'PATCH',
  ] as const
}

export function usePatchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStoreKey<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
          >['state-store']
        >['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
    >['state-store']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
              >['state-store']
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
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
            >['state-store']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
            >['state-store']
          >['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPatchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStoreKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
              >['state-store']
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
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
            >['state-store']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
            >['state-store']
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
                ReturnType<
                  ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
                >['state-store']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
                >['state-store']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2
          .dags(params)
          .dagRuns(params2)
          .taskInstances(params3)
          ['state-store'](params4)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesXcomKeyKey(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
    >['xcomEntries']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
      >['xcomEntries']
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v2/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances/{task_id}/xcomEntries/{xcom_key}',
    params,
    params2,
    params3,
    params4,
    keyArgs,
  ] as const
}

export function useGetApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesXcomKey<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
          >['xcomEntries']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
    >['xcomEntries']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
              >['xcomEntries']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
        >['xcomEntries']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesXcomKeyKey(
            params,
            params2,
            params3,
            params4,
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
                ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
              >['xcomEntries']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2
          .dags(params)
          .dagRuns(params2)
          .taskInstances(params3)
          .xcomEntries(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesXcomKey<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
          >['xcomEntries']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
    >['xcomEntries']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
              >['xcomEntries']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
        >['xcomEntries']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesXcomKeyKey(
            params,
            params2,
            params3,
            params4,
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
                ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
              >['xcomEntries']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2
          .dags(params)
          .dagRuns(params2)
          .taskInstances(params3)
          .xcomEntries(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesXcomKeyKey() {
  return [
    'api',
    '/api/v2/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances/{task_id}/xcomEntries/{xcom_key}',
    'DELETE',
  ] as const
}

export function useDeleteApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesXcomKey<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
          >['xcomEntries']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
    >['xcomEntries']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
              >['xcomEntries']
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
              ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
            >['xcomEntries']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
            >['xcomEntries']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesXcomKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
              >['xcomEntries']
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
              ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
            >['xcomEntries']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
            >['xcomEntries']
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
                  ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
                >['xcomEntries']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
                >['xcomEntries']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2
          .dags(params)
          .dagRuns(params2)
          .taskInstances(params3)
          .xcomEntries(params4)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesXcomKeyKey() {
  return [
    'api',
    '/api/v2/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances/{task_id}/xcomEntries/{xcom_key}',
    'PATCH',
  ] as const
}

export function usePatchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesXcomKey<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
          >['xcomEntries']
        >['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
    >['xcomEntries']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
              >['xcomEntries']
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
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
            >['xcomEntries']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
            >['xcomEntries']
          >['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPatchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesXcomKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
              >['xcomEntries']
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
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
            >['xcomEntries']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
            >['xcomEntries']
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
                ReturnType<
                  ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
                >['xcomEntries']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
                >['xcomEntries']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2
          .dags(params)
          .dagRuns(params2)
          .taskInstances(params3)
          .xcomEntries(params4)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesKey(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
    >['xcomEntries']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v2/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances/{task_id}/xcomEntries',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function useGetApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntries<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
        >['xcomEntries']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
            >['xcomEntries']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
      >['xcomEntries']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesKey(
            params,
            params2,
            params3,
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
              ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
            >['xcomEntries']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2
          .dags(params)
          .dagRuns(params2)
          .taskInstances(params3)
          .xcomEntries.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntries<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
        >['xcomEntries']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
            >['xcomEntries']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
      >['xcomEntries']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesKey(
            params,
            params2,
            params3,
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
              ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
            >['xcomEntries']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2
          .dags(params)
          .dagRuns(params2)
          .taskInstances(params3)
          .xcomEntries.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesKey() {
  return [
    'api',
    '/api/v2/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances/{task_id}/xcomEntries',
    'POST',
  ] as const
}

export function usePostApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntries<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
        >['xcomEntries']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
            >['xcomEntries']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
          >['xcomEntries']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
          >['xcomEntries']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
            >['xcomEntries']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
          >['xcomEntries']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
          >['xcomEntries']['post']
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
                ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
              >['xcomEntries']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
              >['xcomEntries']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2
          .dags(params)
          .dagRuns(params2)
          .taskInstances(params3)
          .xcomEntries.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdKey(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v2/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances/{task_id}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function useGetApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdKey(
            params,
            params2,
            params3,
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
              ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2
          .dags(params)
          .dagRuns(params2)
          .taskInstances(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdKey(
            params,
            params2,
            params3,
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
              ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2
          .dags(params)
          .dagRuns(params2)
          .taskInstances(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdKey() {
  return [
    'api',
    '/api/v2/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances/{task_id}',
    'DELETE',
  ] as const
}

export function useDeleteApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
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
            ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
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
            ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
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
                ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2
          .dags(params)
          .dagRuns(params2)
          .taskInstances(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdKey() {
  return [
    'api',
    '/api/v2/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances/{task_id}',
    'PATCH',
  ] as const
}

export function usePatchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
        >['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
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
            ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
          >['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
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
            ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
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
                ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2
          .dags(params)
          .dagRuns(params2)
          .taskInstances(params3)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdListMappedKey(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
    >['listMapped']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v2/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances/{task_id}/listMapped',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function useGetApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdListMapped<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
        >['listMapped']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
            >['listMapped']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
      >['listMapped']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdListMappedKey(
            params,
            params2,
            params3,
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
              ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
            >['listMapped']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2
          .dags(params)
          .dagRuns(params2)
          .taskInstances(params3)
          .listMapped.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdListMapped<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
        >['listMapped']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
            >['listMapped']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
      >['listMapped']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdListMappedKey(
            params,
            params2,
            params3,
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
              ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
            >['listMapped']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2
          .dags(params)
          .dagRuns(params2)
          .taskInstances(params3)
          .listMapped.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexDependenciesKey(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
    >['dependencies']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v2/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances/{task_id}/{map_index}/dependencies',
    params,
    params2,
    params3,
    params4,
    keyArgs,
  ] as const
}

export function useGetApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexDependencies<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
        >['dependencies']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
              >
            >['dependencies']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
      >['dependencies']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexDependenciesKey(
            params,
            params2,
            params3,
            params4,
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
                ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
              >
            >['dependencies']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2
          .dags(params)
          .dagRuns(params2)
          .taskInstances(params3)(params4)
          .dependencies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexDependencies<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
        >['dependencies']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
              >
            >['dependencies']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
      >['dependencies']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexDependenciesKey(
            params,
            params2,
            params3,
            params4,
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
                ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
              >
            >['dependencies']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2
          .dags(params)
          .dagRuns(params2)
          .taskInstances(params3)(params4)
          .dependencies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdDependenciesKey(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
    >['dependencies']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v2/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances/{task_id}/dependencies',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function useGetApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdDependencies<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
        >['dependencies']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
            >['dependencies']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
      >['dependencies']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdDependenciesKey(
            params,
            params2,
            params3,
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
              ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
            >['dependencies']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2
          .dags(params)
          .dagRuns(params2)
          .taskInstances(params3)
          .dependencies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdDependencies<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
        >['dependencies']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
            >['dependencies']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
      >['dependencies']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdDependenciesKey(
            params,
            params2,
            params3,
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
              ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
            >['dependencies']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2
          .dags(params)
          .dagRuns(params2)
          .taskInstances(params3)
          .dependencies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdTriesKey(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
    >['tries']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v2/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances/{task_id}/tries',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function useGetApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdTries<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
        >['tries']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
            >['tries']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
      >['tries']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdTriesKey(
            params,
            params2,
            params3,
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
              ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
            >['tries']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2
          .dags(params)
          .dagRuns(params2)
          .taskInstances(params3)
          .tries.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdTries<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
        >['tries']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
            >['tries']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
      >['tries']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdTriesKey(
            params,
            params2,
            params3,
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
              ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
            >['tries']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2
          .dags(params)
          .dagRuns(params2)
          .taskInstances(params3)
          .tries.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexTriesKey(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
    >['tries']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v2/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances/{task_id}/{map_index}/tries',
    params,
    params2,
    params3,
    params4,
    keyArgs,
  ] as const
}

export function useGetApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexTries<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
        >['tries']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
              >
            >['tries']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
      >['tries']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexTriesKey(
            params,
            params2,
            params3,
            params4,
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
                ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
              >
            >['tries']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2
          .dags(params)
          .dagRuns(params2)
          .taskInstances(params3)(params4)
          .tries.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexTries<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
        >['tries']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
              >
            >['tries']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
      >['tries']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexTriesKey(
            params,
            params2,
            params3,
            params4,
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
                ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
              >
            >['tries']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2
          .dags(params)
          .dagRuns(params2)
          .taskInstances(params3)(params4)
          .tries.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexKey(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v2/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances/{task_id}/{map_index}',
    params,
    params2,
    params3,
    params4,
    keyArgs,
  ] as const
}

export function useGetApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
              >
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexKey(
            params,
            params2,
            params3,
            params4,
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
                ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
              >
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2
          .dags(params)
          .dagRuns(params2)
          .taskInstances(params3)(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
              >
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexKey(
            params,
            params2,
            params3,
            params4,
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
                ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
              >
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2
          .dags(params)
          .dagRuns(params2)
          .taskInstances(params3)(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexKey() {
  return [
    'api',
    '/api/v2/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances/{task_id}/{map_index}',
    'PATCH',
  ] as const
}

export function usePatchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
        >['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
              >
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
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
            >
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
            >
          >['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
              >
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
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
            >
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
            >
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
                ReturnType<
                  ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
                >
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
                >
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2
          .dags(params)
          .dagRuns(params2)
          .taskInstances(params3)(params4)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV2DagsDagIdDagRunsDagRunIdTaskInstancesKey(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v2/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetApiV2DagsDagIdDagRunsDagRunIdTaskInstances<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2DagsDagIdDagRunsDagRunIdTaskInstancesKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2
          .dags(params)
          .dagRuns(params2)
          .taskInstances.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2DagsDagIdDagRunsDagRunIdTaskInstances<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2DagsDagIdDagRunsDagRunIdTaskInstancesKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2
          .dags(params)
          .dagRuns(params2)
          .taskInstances.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesKey() {
  return ['api', '/api/v2/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances', 'PATCH'] as const
}

export function usePatchApiV2DagsDagIdDagRunsDagRunIdTaskInstances<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']['patch']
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
              ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2
          .dags(params)
          .dagRuns(params2)
          .taskInstances.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV2DagsDagIdDagRunsDagRunIdTaskInstancesListKey() {
  return ['api', '/api/v2/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances/list', 'POST'] as const
}

export function usePostApiV2DagsDagIdDagRunsDagRunIdTaskInstancesList<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v2.dags>['dagRuns']
        >['taskInstances']['list']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v2.dags>['dagRuns']
            >['taskInstances']['list']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v2.dags>['dagRuns']
          >['taskInstances']['list']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v2.dags>['dagRuns']
          >['taskInstances']['list']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV2DagsDagIdDagRunsDagRunIdTaskInstancesListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v2.dags>['dagRuns']
            >['taskInstances']['list']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v2.dags>['dagRuns']
          >['taskInstances']['list']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v2.dags>['dagRuns']
          >['taskInstances']['list']['post']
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
                ReturnType<typeof client.api.v2.dags>['dagRuns']
              >['taskInstances']['list']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v2.dags>['dagRuns']
              >['taskInstances']['list']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2
          .dags(params)
          .dagRuns(params2)
          .taskInstances.list.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdTriesTaskTryNumberKey(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
    >['tries']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
      >['tries']
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v2/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances/{task_id}/tries/{task_try_number}',
    params,
    params2,
    params3,
    params4,
    keyArgs,
  ] as const
}

export function useGetApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdTriesTaskTryNumber<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
          >['tries']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
    >['tries']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
              >['tries']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
        >['tries']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdTriesTaskTryNumberKey(
            params,
            params2,
            params3,
            params4,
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
                ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
              >['tries']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2
          .dags(params)
          .dagRuns(params2)
          .taskInstances(params3)
          .tries(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdTriesTaskTryNumber<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
          >['tries']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
    >['tries']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
              >['tries']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
        >['tries']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdTriesTaskTryNumberKey(
            params,
            params2,
            params3,
            params4,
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
                ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
              >['tries']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2
          .dags(params)
          .dagRuns(params2)
          .taskInstances(params3)
          .tries(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexTriesTaskTryNumberKey(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
  >[0],
  params5: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
    >['tries']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
      >['tries']
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v2/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances/{task_id}/{map_index}/tries/{task_try_number}',
    params,
    params2,
    params3,
    params4,
    params5,
    keyArgs,
  ] as const
}

export function useGetApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexTriesTaskTryNumber<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
            >
          >['tries']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
  >[0],
  params5: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
    >['tries']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
                >
              >['tries']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
        >['tries']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexTriesTaskTryNumberKey(
            params,
            params2,
            params3,
            params4,
            params5,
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
                ReturnType<
                  ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
                >
              >['tries']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2
          .dags(params)
          .dagRuns(params2)
          .taskInstances(params3)(params4)
          .tries(params5)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexTriesTaskTryNumber<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
            >
          >['tries']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
  >[0],
  params5: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
    >['tries']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
                >
              >['tries']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
        >['tries']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexTriesTaskTryNumberKey(
            params,
            params2,
            params3,
            params4,
            params5,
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
                ReturnType<
                  ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
                >
              >['tries']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2
          .dags(params)
          .dagRuns(params2)
          .taskInstances(params3)(params4)
          .tries(params5)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV2DagsDagIdClearTaskInstancesKey() {
  return ['api', '/api/v2/dags/{dag_id}/clearTaskInstances', 'POST'] as const
}

export function usePostApiV2DagsDagIdClearTaskInstances<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.dags>['clearTaskInstances']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['clearTaskInstances']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v2.dags>['clearTaskInstances']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.dags>['clearTaskInstances']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV2DagsDagIdClearTaskInstancesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['clearTaskInstances']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v2.dags>['clearTaskInstances']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.dags>['clearTaskInstances']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v2.dags>['clearTaskInstances']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v2.dags>['clearTaskInstances']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2
          .dags(params)
          .clearTaskInstances.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiV2DagsDagIdDagRunsDagRunIdTaskGroupInstancesGroupIdKey() {
  return [
    'api',
    '/api/v2/dags/{dag_id}/dagRuns/{dag_run_id}/taskGroupInstances/{group_id}',
    'PATCH',
  ] as const
}

export function usePatchApiV2DagsDagIdDagRunsDagRunIdTaskGroupInstancesGroupId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskGroupInstances']
        >['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskGroupInstances']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskGroupInstances']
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
            ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskGroupInstances']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskGroupInstances']
          >['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiV2DagsDagIdDagRunsDagRunIdTaskGroupInstancesGroupIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskGroupInstances']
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
            ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskGroupInstances']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskGroupInstances']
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
                ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskGroupInstances']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskGroupInstances']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2
          .dags(params)
          .dagRuns(params2)
          .taskGroupInstances(params3)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiV2DagsDagIdDagRunsDagRunIdTaskGroupInstancesGroupIdDryRunKey() {
  return [
    'api',
    '/api/v2/dags/{dag_id}/dagRuns/{dag_run_id}/taskGroupInstances/{group_id}/dry_run',
    'PATCH',
  ] as const
}

export function usePatchApiV2DagsDagIdDagRunsDagRunIdTaskGroupInstancesGroupIdDryRun<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskGroupInstances']
        >['dry_run']['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskGroupInstances']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskGroupInstances']
            >['dry_run']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskGroupInstances']
          >['dry_run']['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskGroupInstances']
          >['dry_run']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPatchApiV2DagsDagIdDagRunsDagRunIdTaskGroupInstancesGroupIdDryRunKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskGroupInstances']
            >['dry_run']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskGroupInstances']
          >['dry_run']['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskGroupInstances']
          >['dry_run']['patch']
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
                ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskGroupInstances']
              >['dry_run']['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskGroupInstances']
              >['dry_run']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2
          .dags(params)
          .dagRuns(params2)
          .taskGroupInstances(params3)
          .dry_run.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexDryRunKey() {
  return [
    'api',
    '/api/v2/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances/{task_id}/{map_index}/dry_run',
    'PATCH',
  ] as const
}

export function usePatchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexDryRun<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
        >['dry_run']['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
              >
            >['dry_run']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
            >
          >['dry_run']['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
            >
          >['dry_run']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPatchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexDryRunKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
              >
            >['dry_run']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
            >
          >['dry_run']['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
            >
          >['dry_run']['patch']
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
                ReturnType<
                  ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
                >
              >['dry_run']['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
                >
              >['dry_run']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2
          .dags(params)
          .dagRuns(params2)
          .taskInstances(params3)(params4)
          .dry_run.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdDryRunKey() {
  return [
    'api',
    '/api/v2/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances/{task_id}/dry_run',
    'PATCH',
  ] as const
}

export function usePatchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdDryRun<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
        >['dry_run']['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
            >['dry_run']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
          >['dry_run']['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
          >['dry_run']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdDryRunKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
            >['dry_run']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
          >['dry_run']['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
          >['dry_run']['patch']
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
                ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
              >['dry_run']['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
              >['dry_run']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2
          .dags(params)
          .dagRuns(params2)
          .taskInstances(params3)
          .dry_run.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV2DagsDagIdTasksKey(
  params: Parameters<typeof client.api.v2.dags>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.dags>['tasks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/dags/{dag_id}/tasks', params, keyArgs] as const
}

export function useGetApiV2DagsDagIdTasks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['tasks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['tasks']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.dags>['tasks']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2DagsDagIdTasksKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['tasks']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.dags(params).tasks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2DagsDagIdTasks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['tasks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['tasks']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.dags>['tasks']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2DagsDagIdTasksKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['tasks']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.dags(params).tasks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV2DagsDagIdTasksTaskIdKey(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['tasks']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.api.v2.dags>['tasks']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/dags/{dag_id}/tasks/{task_id}', params, params2, keyArgs] as const
}

export function useGetApiV2DagsDagIdTasksTaskId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['tasks']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['tasks']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['tasks']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v2.dags>['tasks']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2DagsDagIdTasksTaskIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['tasks']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.dags(params).tasks(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2DagsDagIdTasksTaskId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['tasks']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['tasks']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['tasks']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v2.dags>['tasks']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2DagsDagIdTasksTaskIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['tasks']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.dags(params).tasks(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV2TriggersKey(options?: Parameters<typeof client.api.v2.triggers.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/triggers', keyArgs] as const
}

export function useGetApiV2Triggers<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.triggers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.triggers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.triggers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2TriggersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v2.triggers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.triggers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2Triggers<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.triggers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.triggers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.triggers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2TriggersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v2.triggers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.triggers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV2TriggersTriggerIdKey(
  params: Parameters<typeof client.api.v2.triggers>[0],
) {
  return ['api', '/api/v2/triggers/{trigger_id}', params] as const
}

export function useGetApiV2TriggersTriggerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.triggers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.triggers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.triggers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.triggers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2TriggersTriggerIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.triggers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.triggers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2TriggersTriggerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.triggers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.triggers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.triggers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.triggers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2TriggersTriggerIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.triggers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.triggers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV2VariablesVariableKeyKey(
  params: Parameters<typeof client.api.v2.variables>[0],
) {
  return ['api', '/api/v2/variables/{variable_key}', params] as const
}

export function useGetApiV2VariablesVariableKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.variables>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.variables>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.variables>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.variables>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2VariablesVariableKeyKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.variables>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.variables(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2VariablesVariableKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.variables>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.variables>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.variables>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.variables>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2VariablesVariableKeyKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.variables>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.variables(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiV2VariablesVariableKeyKey() {
  return ['api', '/api/v2/variables/{variable_key}', 'DELETE'] as const
}

export function useDeleteApiV2VariablesVariableKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.variables>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.variables>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.variables>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v2.variables>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.variables>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV2VariablesVariableKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.variables>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v2.variables>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.variables>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v2.variables>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v2.variables>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2.variables(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiV2VariablesVariableKeyKey() {
  return ['api', '/api/v2/variables/{variable_key}', 'PATCH'] as const
}

export function usePatchApiV2VariablesVariableKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.variables>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.variables>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.variables>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v2.variables>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.variables>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiV2VariablesVariableKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.variables>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v2.variables>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.variables>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v2.variables>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.v2.variables>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2.variables(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV2VariablesKey(
  options?: Parameters<typeof client.api.v2.variables.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/variables', keyArgs] as const
}

export function useGetApiV2Variables<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.variables.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.variables.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.variables.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2VariablesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v2.variables.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.variables.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2Variables<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.variables.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.variables.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.variables.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2VariablesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v2.variables.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.variables.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV2VariablesKey() {
  return ['api', '/api/v2/variables', 'POST'] as const
}

export function usePostApiV2Variables<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.variables.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.variables.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v2.variables.post>[0]
      options?: Parameters<typeof client.api.v2.variables.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV2VariablesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v2.variables.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v2.variables.post>[0]
        options?: Parameters<typeof client.api.v2.variables.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v2.variables.post>[0]
            options?: Parameters<typeof client.api.v2.variables.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2.variables.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiV2VariablesKey() {
  return ['api', '/api/v2/variables', 'PATCH'] as const
}

export function usePatchApiV2Variables<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.variables.patch>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.variables.patch>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v2.variables.patch>[0]
      options?: Parameters<typeof client.api.v2.variables.patch>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiV2VariablesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v2.variables.patch>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v2.variables.patch>[0]
        options?: Parameters<typeof client.api.v2.variables.patch>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v2.variables.patch>[0]
            options?: Parameters<typeof client.api.v2.variables.patch>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2.variables.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdLogsTryNumberKey(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
    >['logs']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
      >['logs']
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v2/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances/{task_id}/logs/{try_number}',
    params,
    params2,
    params3,
    params4,
    keyArgs,
  ] as const
}

export function useGetApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdLogsTryNumber<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
          >['logs']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
    >['logs']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
              >['logs']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
        >['logs']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdLogsTryNumberKey(
            params,
            params2,
            params3,
            params4,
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
                ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
              >['logs']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2
          .dags(params)
          .dagRuns(params2)
          .taskInstances(params3)
          .logs(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdLogsTryNumber<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
          >['logs']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
    >['logs']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
              >['logs']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
        >['logs']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdLogsTryNumberKey(
            params,
            params2,
            params3,
            params4,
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
                ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
              >['logs']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2
          .dags(params)
          .dagRuns(params2)
          .taskInstances(params3)
          .logs(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdExternalLogUrlTryNumberKey(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
    >['externalLogUrl']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
      >['externalLogUrl']
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v2/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances/{task_id}/externalLogUrl/{try_number}',
    params,
    params2,
    params3,
    params4,
    keyArgs,
  ] as const
}

export function useGetApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdExternalLogUrlTryNumber<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
          >['externalLogUrl']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
    >['externalLogUrl']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
              >['externalLogUrl']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
        >['externalLogUrl']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdExternalLogUrlTryNumberKey(
            params,
            params2,
            params3,
            params4,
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
                ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
              >['externalLogUrl']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2
          .dags(params)
          .dagRuns(params2)
          .taskInstances(params3)
          .externalLogUrl(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdExternalLogUrlTryNumber<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
          >['externalLogUrl']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
    >['externalLogUrl']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
              >['externalLogUrl']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
        >['externalLogUrl']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdExternalLogUrlTryNumberKey(
            params,
            params2,
            params3,
            params4,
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
                ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
              >['externalLogUrl']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2
          .dags(params)
          .dagRuns(params2)
          .taskInstances(params3)
          .externalLogUrl(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV2ParseDagFileFileTokenKey() {
  return ['api', '/api/v2/parseDagFile/{file_token}', 'PUT'] as const
}

export function usePutApiV2ParseDagFileFileToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.parseDagFile>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.parseDagFile>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.parseDagFile>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v2.parseDagFile>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.parseDagFile>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV2ParseDagFileFileTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.parseDagFile>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v2.parseDagFile>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.parseDagFile>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v2.parseDagFile>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v2.parseDagFile>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2.parseDagFile(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV2DagTagsKey(options?: Parameters<typeof client.api.v2.dagTags.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/dagTags', keyArgs] as const
}

export function useGetApiV2DagTags<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.dagTags.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.dagTags.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.dagTags.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2DagTagsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v2.dagTags.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.dagTags.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2DagTags<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.dagTags.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.dagTags.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.dagTags.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2DagTagsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v2.dagTags.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.dagTags.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV2DagsDagIdDagVersionsDiffKey(
  params: Parameters<typeof client.api.v2.dags>[0],
  options: Parameters<ReturnType<typeof client.api.v2.dags>['dagVersions']['diff']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/dags/{dag_id}/dagVersions/diff', params, keyArgs] as const
}

export function useGetApiV2DagsDagIdDagVersionsDiff<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.dags>['dagVersions']['diff']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['dagVersions']['diff']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v2.dags>['dagVersions']['diff']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2DagsDagIdDagVersionsDiffKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['dagVersions']['diff']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.dags(params).dagVersions.diff.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2DagsDagIdDagVersionsDiff<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.dags>['dagVersions']['diff']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['dagVersions']['diff']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v2.dags>['dagVersions']['diff']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2DagsDagIdDagVersionsDiffKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['dagVersions']['diff']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.dags(params).dagVersions.diff.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV2DagsDagIdDagVersionsVersionNumberKey(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagVersions']>[0],
) {
  return ['api', '/api/v2/dags/{dag_id}/dagVersions/{version_number}', params, params2] as const
}

export function useGetApiV2DagsDagIdDagVersionsVersionNumber<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagVersions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagVersions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagVersions']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v2.dags>['dagVersions']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2DagsDagIdDagVersionsVersionNumberKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagVersions']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2
          .dags(params)
          .dagVersions(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2DagsDagIdDagVersionsVersionNumber<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagVersions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagVersions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagVersions']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v2.dags>['dagVersions']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2DagsDagIdDagVersionsVersionNumberKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagVersions']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2
          .dags(params)
          .dagVersions(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV2DagsDagIdDagVersionsKey(
  params: Parameters<typeof client.api.v2.dags>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.dags>['dagVersions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/dags/{dag_id}/dagVersions', params, keyArgs] as const
}

export function useGetApiV2DagsDagIdDagVersions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['dagVersions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['dagVersions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.dags>['dagVersions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2DagsDagIdDagVersionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['dagVersions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.dags(params).dagVersions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2DagsDagIdDagVersions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['dagVersions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['dagVersions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.dags>['dagVersions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2DagsDagIdDagVersionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['dagVersions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.dags(params).dagVersions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexHitlDetailsKey(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
    >['hitlDetails']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v2/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances/{task_id}/{map_index}/hitlDetails',
    params,
    params2,
    params3,
    params4,
    keyArgs,
  ] as const
}

export function useGetApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexHitlDetails<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
        >['hitlDetails']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
              >
            >['hitlDetails']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
      >['hitlDetails']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexHitlDetailsKey(
            params,
            params2,
            params3,
            params4,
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
                ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
              >
            >['hitlDetails']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2
          .dags(params)
          .dagRuns(params2)
          .taskInstances(params3)(params4)
          .hitlDetails.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexHitlDetails<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
        >['hitlDetails']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
              >
            >['hitlDetails']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
      >['hitlDetails']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexHitlDetailsKey(
            params,
            params2,
            params3,
            params4,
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
                ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
              >
            >['hitlDetails']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2
          .dags(params)
          .dagRuns(params2)
          .taskInstances(params3)(params4)
          .hitlDetails.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexHitlDetailsKey() {
  return [
    'api',
    '/api/v2/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances/{task_id}/{map_index}/hitlDetails',
    'PATCH',
  ] as const
}

export function usePatchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexHitlDetails<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
        >['hitlDetails']['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
              >
            >['hitlDetails']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
            >
          >['hitlDetails']['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
            >
          >['hitlDetails']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPatchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexHitlDetailsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
              >
            >['hitlDetails']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
            >
          >['hitlDetails']['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
            >
          >['hitlDetails']['patch']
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
                ReturnType<
                  ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
                >
              >['hitlDetails']['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
                >
              >['hitlDetails']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2
          .dags(params)
          .dagRuns(params2)
          .taskInstances(params3)(params4)
          .hitlDetails.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexHitlDetailsTriesTryNumberKey(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
  >[0],
  params5: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
    >['hitlDetails']['tries']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
      >['hitlDetails']['tries']
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v2/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances/{task_id}/{map_index}/hitlDetails/tries/{try_number}',
    params,
    params2,
    params3,
    params4,
    params5,
    keyArgs,
  ] as const
}

export function useGetApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexHitlDetailsTriesTryNumber<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
            >
          >['hitlDetails']['tries']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
  >[0],
  params5: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
    >['hitlDetails']['tries']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
                >
              >['hitlDetails']['tries']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
        >['hitlDetails']['tries']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexHitlDetailsTriesTryNumberKey(
            params,
            params2,
            params3,
            params4,
            params5,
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
                ReturnType<
                  ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
                >
              >['hitlDetails']['tries']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2
          .dags(params)
          .dagRuns(params2)
          .taskInstances(params3)(params4)
          .hitlDetails.tries(params5)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexHitlDetailsTriesTryNumber<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
            >
          >['hitlDetails']['tries']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
  >[0],
  params5: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
    >['hitlDetails']['tries']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
                >
              >['hitlDetails']['tries']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
        >['hitlDetails']['tries']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexHitlDetailsTriesTryNumberKey(
            params,
            params2,
            params3,
            params4,
            params5,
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
                ReturnType<
                  ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
                >
              >['hitlDetails']['tries']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2
          .dags(params)
          .dagRuns(params2)
          .taskInstances(params3)(params4)
          .hitlDetails.tries(params5)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV2DagsDagIdDagRunsDagRunIdHitlDetailsKey(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['hitlDetails']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v2/dags/{dag_id}/dagRuns/{dag_run_id}/hitlDetails',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetApiV2DagsDagIdDagRunsDagRunIdHitlDetails<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['hitlDetails']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['hitlDetails']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['hitlDetails']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2DagsDagIdDagRunsDagRunIdHitlDetailsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['hitlDetails']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2
          .dags(params)
          .dagRuns(params2)
          .hitlDetails.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2DagsDagIdDagRunsDagRunIdHitlDetails<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['hitlDetails']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['hitlDetails']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['hitlDetails']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2DagsDagIdDagRunsDagRunIdHitlDetailsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['hitlDetails']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2
          .dags(params)
          .dagRuns(params2)
          .hitlDetails.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV2MonitorHealthKey() {
  return ['api', '/api/v2/monitor/health'] as const
}

export function useGetApiV2MonitorHealth<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.monitor.health.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.monitor.health.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.monitor.health.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV2MonitorHealthKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v2.monitor.health.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.monitor.health.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2MonitorHealth<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.monitor.health.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.monitor.health.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.monitor.health.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV2MonitorHealthKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v2.monitor.health.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.monitor.health.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV2VersionKey() {
  return ['api', '/api/v2/version'] as const
}

export function useGetApiV2Version<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.version.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.version.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.version.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV2VersionKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v2.version.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.version.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2Version<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.version.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.version.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.version.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV2VersionKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v2.version.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.version.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV2AuthLoginKey(
  options?: Parameters<typeof client.api.v2.auth.login.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/auth/login', keyArgs] as const
}

export function useGetApiV2AuthLogin<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.auth.login.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.auth.login.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.auth.login.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2AuthLoginKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v2.auth.login.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.auth.login.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2AuthLogin<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.auth.login.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.auth.login.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.auth.login.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2AuthLoginKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v2.auth.login.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.auth.login.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV2AuthCliMetadataKey() {
  return ['api', '/api/v2/auth/cli/metadata'] as const
}

export function useGetApiV2AuthCliMetadata<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.auth.cli.metadata.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.auth.cli.metadata.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.auth.cli.metadata.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2AuthCliMetadataKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v2.auth.cli.metadata.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.auth.cli.metadata.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2AuthCliMetadata<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.auth.cli.metadata.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.auth.cli.metadata.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.auth.cli.metadata.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2AuthCliMetadataKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v2.auth.cli.metadata.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.auth.cli.metadata.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV2AuthLogoutKey() {
  return ['api', '/api/v2/auth/logout'] as const
}

export function useGetApiV2AuthLogout<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.auth.logout.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.auth.logout.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.auth.logout.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV2AuthLogoutKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v2.auth.logout.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.auth.logout.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2AuthLogout<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.auth.logout.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.auth.logout.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.auth.logout.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV2AuthLogoutKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v2.auth.logout.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.auth.logout.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
