import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getEdgeConfigKey() {
  return ['edge-config'] as const
}

export function getRegistrationKey() {
  return ['registration'] as const
}

export function getV1Key() {
  return ['v1'] as const
}

export function getV10Key() {
  return ['v10'] as const
}

export function getV11Key() {
  return ['v11'] as const
}

export function getV12Key() {
  return ['v12'] as const
}

export function getV13Key() {
  return ['v13'] as const
}

export function getV2Key() {
  return ['v2'] as const
}

export function getV3Key() {
  return ['v3'] as const
}

export function getV4Key() {
  return ['v4'] as const
}

export function getV5Key() {
  return ['v5'] as const
}

export function getV6Key() {
  return ['v6'] as const
}

export function getV7Key() {
  return ['v7'] as const
}

export function getV8Key() {
  return ['v8'] as const
}

export function getV9Key() {
  return ['v9'] as const
}

export function getGetEdgeConfigKey(
  options?: Parameters<(typeof client)['edge-config']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['edge-config', '/edge-config', keyArgs] as const
}

export function useGetEdgeConfig<
  TError = Exclude<Awaited<ReturnType<(typeof client)['edge-config']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['edge-config']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['edge-config']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEdgeConfigKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<(typeof client)['edge-config']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['edge-config'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEdgeConfig<
  TError = Exclude<Awaited<ReturnType<(typeof client)['edge-config']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['edge-config']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['edge-config']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEdgeConfigKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<(typeof client)['edge-config']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['edge-config'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostEdgeConfigKey() {
  return ['edge-config', '/edge-config', 'POST'] as const
}

export function usePostEdgeConfig<
  TError = Exclude<Awaited<ReturnType<(typeof client)['edge-config']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['edge-config']['post']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['edge-config']['post']>[0]
      options?: Parameters<(typeof client)['edge-config']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEdgeConfigKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<(typeof client)['edge-config']['post']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['edge-config']['post']>[0]
        options?: Parameters<(typeof client)['edge-config']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['edge-config']['post']>[0]
            options?: Parameters<(typeof client)['edge-config']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['edge-config'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetEdgeConfigEdgeConfigIdKey(
  params: Parameters<(typeof client)['edge-config']>[0],
  options?: Parameters<ReturnType<(typeof client)['edge-config']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['edge-config', '/edge-config/{edgeConfigId}', params, keyArgs] as const
}

export function useGetEdgeConfigEdgeConfigId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['edge-config']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['edge-config']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['edge-config']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['edge-config']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEdgeConfigEdgeConfigIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['edge-config']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['edge-config'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEdgeConfigEdgeConfigId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['edge-config']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['edge-config']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['edge-config']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['edge-config']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEdgeConfigEdgeConfigIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['edge-config']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['edge-config'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutEdgeConfigEdgeConfigIdKey() {
  return ['edge-config', '/edge-config/{edgeConfigId}', 'PUT'] as const
}

export function usePutEdgeConfigEdgeConfigId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['edge-config']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['edge-config']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['edge-config']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['edge-config']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['edge-config']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutEdgeConfigEdgeConfigIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['edge-config']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['edge-config']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['edge-config']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['edge-config']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client)['edge-config']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['edge-config'](params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteEdgeConfigEdgeConfigIdKey() {
  return ['edge-config', '/edge-config/{edgeConfigId}', 'DELETE'] as const
}

export function useDeleteEdgeConfigEdgeConfigId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['edge-config']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['edge-config']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['edge-config']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['edge-config']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['edge-config']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteEdgeConfigEdgeConfigIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['edge-config']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['edge-config']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['edge-config']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client)['edge-config']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['edge-config']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client['edge-config'](params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetEdgeConfigEdgeConfigIdItemEdgeConfigItemKeyKey(
  params: Parameters<(typeof client)['edge-config']>[0],
  params2: Parameters<ReturnType<(typeof client)['edge-config']>['item']>[0],
  options?: Parameters<ReturnType<ReturnType<(typeof client)['edge-config']>['item']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'edge-config',
    '/edge-config/{edgeConfigId}/item/{edgeConfigItemKey}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetEdgeConfigEdgeConfigIdItemEdgeConfigItemKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['edge-config']>['item']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['edge-config']>[0],
  params2: Parameters<ReturnType<(typeof client)['edge-config']>['item']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['edge-config']>['item']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<(typeof client)['edge-config']>['item']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEdgeConfigEdgeConfigIdItemEdgeConfigItemKeyKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['edge-config']>['item']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['edge-config'](params).item(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEdgeConfigEdgeConfigIdItemEdgeConfigItemKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['edge-config']>['item']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['edge-config']>[0],
  params2: Parameters<ReturnType<(typeof client)['edge-config']>['item']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['edge-config']>['item']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<(typeof client)['edge-config']>['item']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEdgeConfigEdgeConfigIdItemEdgeConfigItemKeyKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['edge-config']>['item']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['edge-config'](params).item(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEdgeConfigEdgeConfigIdItemsKey(
  params: Parameters<(typeof client)['edge-config']>[0],
  options?: Parameters<ReturnType<(typeof client)['edge-config']>['items']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['edge-config', '/edge-config/{edgeConfigId}/items', params, keyArgs] as const
}

export function useGetEdgeConfigEdgeConfigIdItems<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['edge-config']>['items']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['edge-config']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['edge-config']>['items']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['edge-config']>['items']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEdgeConfigEdgeConfigIdItemsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['edge-config']>['items']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['edge-config'](params).items.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEdgeConfigEdgeConfigIdItems<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['edge-config']>['items']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['edge-config']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['edge-config']>['items']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['edge-config']>['items']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEdgeConfigEdgeConfigIdItemsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['edge-config']>['items']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['edge-config'](params).items.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchEdgeConfigEdgeConfigIdItemsKey() {
  return ['edge-config', '/edge-config/{edgeConfigId}/items', 'PATCH'] as const
}

export function usePatchEdgeConfigEdgeConfigIdItems<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['edge-config']>['items']['patch']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['edge-config']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['edge-config']>['items']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['edge-config']>['items']['patch']>[0]
        options?: Parameters<ReturnType<(typeof client)['edge-config']>['items']['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchEdgeConfigEdgeConfigIdItemsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['edge-config']>['items']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['edge-config']>['items']['patch']>[0]
        options?: Parameters<ReturnType<(typeof client)['edge-config']>['items']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['edge-config']>['items']['patch']>[0]
            options?: Parameters<ReturnType<(typeof client)['edge-config']>['items']['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client['edge-config'](params).items.patch(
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

export function getPostEdgeConfigEdgeConfigIdTokenKey() {
  return ['edge-config', '/edge-config/{edgeConfigId}/token', 'POST'] as const
}

export function usePostEdgeConfigEdgeConfigIdToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['edge-config']>['token']['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['edge-config']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['edge-config']>['token']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['edge-config']>['token']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['edge-config']>['token']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEdgeConfigEdgeConfigIdTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['edge-config']>['token']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['edge-config']>['token']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['edge-config']>['token']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['edge-config']>['token']['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['edge-config']>['token']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['edge-config'](params).token.post(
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

export function getGetEdgeConfigEdgeConfigIdTokenTokenKey(
  params: Parameters<(typeof client)['edge-config']>[0],
  params2: Parameters<ReturnType<(typeof client)['edge-config']>['token']>[0],
  options?: Parameters<ReturnType<ReturnType<(typeof client)['edge-config']>['token']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'edge-config',
    '/edge-config/{edgeConfigId}/token/{token}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetEdgeConfigEdgeConfigIdTokenToken<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['edge-config']>['token']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['edge-config']>[0],
  params2: Parameters<ReturnType<(typeof client)['edge-config']>['token']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['edge-config']>['token']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<(typeof client)['edge-config']>['token']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEdgeConfigEdgeConfigIdTokenTokenKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['edge-config']>['token']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['edge-config'](params)
          .token(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEdgeConfigEdgeConfigIdTokenToken<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['edge-config']>['token']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['edge-config']>[0],
  params2: Parameters<ReturnType<(typeof client)['edge-config']>['token']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['edge-config']>['token']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<(typeof client)['edge-config']>['token']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEdgeConfigEdgeConfigIdTokenTokenKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['edge-config']>['token']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['edge-config'](params)
          .token(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEdgeConfigEdgeConfigIdTokensKey(
  params: Parameters<(typeof client)['edge-config']>[0],
  options?: Parameters<ReturnType<(typeof client)['edge-config']>['tokens']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['edge-config', '/edge-config/{edgeConfigId}/tokens', params, keyArgs] as const
}

export function useGetEdgeConfigEdgeConfigIdTokens<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['edge-config']>['tokens']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['edge-config']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['edge-config']>['tokens']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['edge-config']>['tokens']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEdgeConfigEdgeConfigIdTokensKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['edge-config']>['tokens']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['edge-config'](params).tokens.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEdgeConfigEdgeConfigIdTokens<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['edge-config']>['tokens']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['edge-config']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['edge-config']>['tokens']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['edge-config']>['tokens']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEdgeConfigEdgeConfigIdTokensKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['edge-config']>['tokens']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['edge-config'](params).tokens.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteEdgeConfigEdgeConfigIdTokensKey() {
  return ['edge-config', '/edge-config/{edgeConfigId}/tokens', 'DELETE'] as const
}

export function useDeleteEdgeConfigEdgeConfigIdTokens<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['edge-config']>['tokens']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['edge-config']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['edge-config']>['tokens']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['edge-config']>['tokens']['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['edge-config']>['tokens']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteEdgeConfigEdgeConfigIdTokensKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['edge-config']>['tokens']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['edge-config']>['tokens']['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['edge-config']>['tokens']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['edge-config']>['tokens']['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['edge-config']>['tokens']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client['edge-config'](params).tokens.delete(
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

export function getPostRegistrationKey() {
  return ['registration', '/registration', 'POST'] as const
}

export function usePostRegistration<
  TError = Exclude<Awaited<ReturnType<typeof client.registration.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.registration.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.registration.post>[0]
      options?: Parameters<typeof client.registration.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRegistrationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.registration.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.registration.post>[0]
        options?: Parameters<typeof client.registration.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.registration.post>[0]
            options?: Parameters<typeof client.registration.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.registration.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRegistrationVerifyKey(
  options: Parameters<typeof client.registration.verify.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['registration', '/registration/verify', keyArgs] as const
}

export function useGetRegistrationVerify<
  TError = Exclude<Awaited<ReturnType<typeof client.registration.verify.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.registration.verify.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.registration.verify.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRegistrationVerifyKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.registration.verify.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.registration.verify.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRegistrationVerify<
  TError = Exclude<Awaited<ReturnType<typeof client.registration.verify.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.registration.verify.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.registration.verify.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRegistrationVerifyKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.registration.verify.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.registration.verify.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1DeploymentsDeploymentIdChecksKey(
  params: Parameters<typeof client.v1.deployments>[0],
  options?: Parameters<ReturnType<typeof client.v1.deployments>['checks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/deployments/{deploymentId}/checks', params, keyArgs] as const
}

export function useGetV1DeploymentsDeploymentIdChecks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.deployments>['checks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.deployments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.deployments>['checks']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.deployments>['checks']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1DeploymentsDeploymentIdChecksKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.deployments>['checks']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.deployments(params).checks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1DeploymentsDeploymentIdChecks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.deployments>['checks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.deployments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.deployments>['checks']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.deployments>['checks']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1DeploymentsDeploymentIdChecksKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.deployments>['checks']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.deployments(params).checks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1DeploymentsDeploymentIdChecksKey() {
  return ['v1', '/v1/deployments/{deploymentId}/checks', 'POST'] as const
}

export function usePostV1DeploymentsDeploymentIdChecks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.deployments>['checks']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.deployments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.deployments>['checks']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.deployments>['checks']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.deployments>['checks']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1DeploymentsDeploymentIdChecksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.deployments>['checks']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.deployments>['checks']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.deployments>['checks']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.deployments>['checks']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.deployments>['checks']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .deployments(params)
          .checks.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1DeploymentsDeploymentIdChecksCheckIdKey(
  params: Parameters<typeof client.v1.deployments>[0],
  params2: Parameters<ReturnType<typeof client.v1.deployments>['checks']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.deployments>['checks']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/deployments/{deploymentId}/checks/{checkId}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetV1DeploymentsDeploymentIdChecksCheckId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.deployments>['checks']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.deployments>[0],
  params2: Parameters<ReturnType<typeof client.v1.deployments>['checks']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.deployments>['checks']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.deployments>['checks']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1DeploymentsDeploymentIdChecksCheckIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.deployments>['checks']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .deployments(params)
          .checks(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1DeploymentsDeploymentIdChecksCheckId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.deployments>['checks']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.deployments>[0],
  params2: Parameters<ReturnType<typeof client.v1.deployments>['checks']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.deployments>['checks']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.deployments>['checks']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1DeploymentsDeploymentIdChecksCheckIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.deployments>['checks']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .deployments(params)
          .checks(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchV1DeploymentsDeploymentIdChecksCheckIdKey() {
  return ['v1', '/v1/deployments/{deploymentId}/checks/{checkId}', 'PATCH'] as const
}

export function usePatchV1DeploymentsDeploymentIdChecksCheckId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.deployments>['checks']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.deployments>[0],
  params2: Parameters<ReturnType<typeof client.v1.deployments>['checks']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.deployments>['checks']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.v1.deployments>['checks']>['patch']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.deployments>['checks']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1DeploymentsDeploymentIdChecksCheckIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.deployments>['checks']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.v1.deployments>['checks']>['patch']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.deployments>['checks']>['patch']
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
              ReturnType<ReturnType<typeof client.v1.deployments>['checks']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.deployments>['checks']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .deployments(params)
          .checks(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1DeploymentsDeploymentIdChecksCheckIdRerequestKey() {
  return ['v1', '/v1/deployments/{deploymentId}/checks/{checkId}/rerequest', 'POST'] as const
}

export function usePostV1DeploymentsDeploymentIdChecksCheckIdRerequest<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.deployments>['checks']>['rerequest']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.deployments>[0],
  params2: Parameters<ReturnType<typeof client.v1.deployments>['checks']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.deployments>['checks']>['rerequest']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v1.deployments>['checks']>['rerequest']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.deployments>['checks']>['rerequest']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1DeploymentsDeploymentIdChecksCheckIdRerequestKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.deployments>['checks']>['rerequest']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v1.deployments>['checks']>['rerequest']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.deployments>['checks']>['rerequest']['post']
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
              ReturnType<ReturnType<typeof client.v1.deployments>['checks']>['rerequest']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.deployments>['checks']>['rerequest']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .deployments(params)
          .checks(params2)
          .rerequest.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV1DomainsRecordsRecordIdKey() {
  return ['v1', '/v1/domains/records/{recordId}', 'PATCH'] as const
}

export function usePatchV1DomainsRecordsRecordId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.domains.records>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.domains.records>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.domains.records>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.domains.records>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.domains.records>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1DomainsRecordsRecordIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.domains.records>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.domains.records>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.domains.records>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.domains.records>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.domains.records>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.domains.records(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1IntegrationsConfigurationIdKey(
  params: Parameters<typeof client.v1.integrations.configuration>[0],
  options?: Parameters<ReturnType<typeof client.v1.integrations.configuration>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/integrations/configuration/{id}', params, keyArgs] as const
}

export function useGetV1IntegrationsConfigurationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.integrations.configuration>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.integrations.configuration>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.integrations.configuration>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.integrations.configuration>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1IntegrationsConfigurationIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.integrations.configuration>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.integrations
          .configuration(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1IntegrationsConfigurationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.integrations.configuration>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.integrations.configuration>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.integrations.configuration>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.integrations.configuration>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1IntegrationsConfigurationIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.integrations.configuration>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.integrations
          .configuration(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1IntegrationsConfigurationIdKey() {
  return ['v1', '/v1/integrations/configuration/{id}', 'DELETE'] as const
}

export function useDeleteV1IntegrationsConfigurationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.integrations.configuration>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.integrations.configuration>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.integrations.configuration>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.integrations.configuration>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.integrations.configuration>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1IntegrationsConfigurationIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.integrations.configuration>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.integrations.configuration>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.integrations.configuration>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.integrations.configuration>['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.v1.integrations.configuration>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.integrations
          .configuration(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1IntegrationsConfigurationsKey(
  options: Parameters<typeof client.v1.integrations.configurations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/integrations/configurations', keyArgs] as const
}

export function useGetV1IntegrationsConfigurations<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.integrations.configurations.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.integrations.configurations.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.integrations.configurations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1IntegrationsConfigurationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v1.integrations.configurations.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.integrations.configurations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1IntegrationsConfigurations<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.integrations.configurations.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.integrations.configurations.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.integrations.configurations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1IntegrationsConfigurationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v1.integrations.configurations.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.integrations.configurations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1IntegrationsGitNamespacesKey(
  options?: Parameters<(typeof client.v1.integrations)['git-namespaces']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/integrations/git-namespaces', keyArgs] as const
}

export function useGetV1IntegrationsGitNamespaces<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.integrations)['git-namespaces']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.integrations)['git-namespaces']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v1.integrations)['git-namespaces']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1IntegrationsGitNamespacesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.v1.integrations)['git-namespaces']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.integrations['git-namespaces'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1IntegrationsGitNamespaces<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.integrations)['git-namespaces']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.integrations)['git-namespaces']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v1.integrations)['git-namespaces']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1IntegrationsGitNamespacesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.v1.integrations)['git-namespaces']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.integrations['git-namespaces'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1IntegrationsLogDrainsIdKey() {
  return ['v1', '/v1/integrations/log-drains/{id}', 'DELETE'] as const
}

export function useDeleteV1IntegrationsLogDrainsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.integrations)['log-drains']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.integrations)['log-drains']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1.integrations)['log-drains']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.v1.integrations)['log-drains']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.v1.integrations)['log-drains']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1IntegrationsLogDrainsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1.integrations)['log-drains']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.v1.integrations)['log-drains']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.v1.integrations)['log-drains']>['delete']>[1]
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
              ReturnType<(typeof client.v1.integrations)['log-drains']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.v1.integrations)['log-drains']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.integrations['log-drains'](params).delete(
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

export function getGetV1IntegrationsSearchRepoKey(
  options?: Parameters<(typeof client.v1.integrations)['search-repo']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/integrations/search-repo', keyArgs] as const
}

export function useGetV1IntegrationsSearchRepo<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.integrations)['search-repo']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.integrations)['search-repo']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v1.integrations)['search-repo']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1IntegrationsSearchRepoKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.v1.integrations)['search-repo']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.integrations['search-repo'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1IntegrationsSearchRepo<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.integrations)['search-repo']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.integrations)['search-repo']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v1.integrations)['search-repo']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1IntegrationsSearchRepoKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.v1.integrations)['search-repo']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.integrations['search-repo'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1LogDrainsKey(
  options?: Parameters<(typeof client.v1)['log-drains']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/log-drains', keyArgs] as const
}

export function useGetV1LogDrains<
  TError = Exclude<Awaited<ReturnType<(typeof client.v1)['log-drains']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client.v1)['log-drains']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v1)['log-drains']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1LogDrainsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.v1)['log-drains']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1['log-drains'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1LogDrains<
  TError = Exclude<Awaited<ReturnType<(typeof client.v1)['log-drains']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client.v1)['log-drains']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v1)['log-drains']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1LogDrainsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.v1)['log-drains']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1['log-drains'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1LogDrainsKey() {
  return ['v1', '/v1/log-drains', 'POST'] as const
}

export function usePostV1LogDrains<
  TError = Exclude<Awaited<ReturnType<(typeof client.v1)['log-drains']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client.v1)['log-drains']['post']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1)['log-drains']['post']>[0]
      options?: Parameters<(typeof client.v1)['log-drains']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1LogDrainsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1)['log-drains']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1)['log-drains']['post']>[0]
        options?: Parameters<(typeof client.v1)['log-drains']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v1)['log-drains']['post']>[0]
            options?: Parameters<(typeof client.v1)['log-drains']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1['log-drains'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1LogDrainsIdKey(
  params: Parameters<(typeof client.v1)['log-drains']>[0],
  options?: Parameters<ReturnType<(typeof client.v1)['log-drains']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/log-drains/{id}', params, keyArgs] as const
}

export function useGetV1LogDrainsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['log-drains']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['log-drains']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1)['log-drains']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v1)['log-drains']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1LogDrainsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1)['log-drains']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1['log-drains'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1LogDrainsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['log-drains']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['log-drains']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1)['log-drains']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v1)['log-drains']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1LogDrainsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1)['log-drains']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1['log-drains'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1LogDrainsIdKey() {
  return ['v1', '/v1/log-drains/{id}', 'DELETE'] as const
}

export function useDeleteV1LogDrainsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['log-drains']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['log-drains']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1)['log-drains']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.v1)['log-drains']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.v1)['log-drains']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1LogDrainsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1)['log-drains']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.v1)['log-drains']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.v1)['log-drains']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.v1)['log-drains']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.v1)['log-drains']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1['log-drains'](params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ProjectsIdOrNameEnvIdKey(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['env']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.projects>['env']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/projects/{idOrName}/env/{id}', params, params2, keyArgs] as const
}

export function useGetV1ProjectsIdOrNameEnvId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['env']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['env']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['env']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.projects>['env']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ProjectsIdOrNameEnvIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['env']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.projects(params).env(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ProjectsIdOrNameEnvId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['env']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['env']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['env']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.projects>['env']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ProjectsIdOrNameEnvIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['env']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.projects(params).env(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1TeamsKey() {
  return ['v1', '/v1/teams', 'POST'] as const
}

export function usePostV1Teams<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.teams.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.teams.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.teams.post>[0]
      options?: Parameters<typeof client.v1.teams.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1TeamsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.teams.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.teams.post>[0]
        options?: Parameters<typeof client.v1.teams.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.teams.post>[0]
            options?: Parameters<typeof client.v1.teams.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.teams.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1TeamsTeamIdKey() {
  return ['v1', '/v1/teams/{teamId}', 'DELETE'] as const
}

export function useDeleteV1TeamsTeamId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.teams>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.teams>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.teams>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.teams>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.teams>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1TeamsTeamIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.teams>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.teams>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.teams>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.teams>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.teams>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.teams(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1TeamsTeamIdInvitesInviteIdKey() {
  return ['v1', '/v1/teams/{teamId}/invites/{inviteId}', 'DELETE'] as const
}

export function useDeleteV1TeamsTeamIdInvitesInviteId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.teams>['invites']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.teams>[0],
  params2: Parameters<ReturnType<typeof client.v1.teams>['invites']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.teams>['invites']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.v1.teams>['invites']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.v1.teams>['invites']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1TeamsTeamIdInvitesInviteIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.teams>['invites']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.v1.teams>['invites']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.v1.teams>['invites']>['delete']>[1]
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
              ReturnType<ReturnType<typeof client.v1.teams>['invites']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.teams>['invites']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .teams(params)
          .invites(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1TeamsTeamIdMembersKey() {
  return ['v1', '/v1/teams/{teamId}/members', 'POST'] as const
}

export function usePostV1TeamsTeamIdMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.teams>['members']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.teams>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.teams>['members']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.teams>['members']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.teams>['members']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1TeamsTeamIdMembersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.teams>['members']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.teams>['members']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.teams>['members']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.teams>['members']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.teams>['members']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.teams(params).members.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1TeamsTeamIdMembersTeamsJoinKey() {
  return ['v1', '/v1/teams/{teamId}/members/teams/join', 'POST'] as const
}

export function usePostV1TeamsTeamIdMembersTeamsJoin<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.teams>['members']['teams']['join']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.teams>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.teams>['members']['teams']['join']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.teams>['members']['teams']['join']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.v1.teams>['members']['teams']['join']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1TeamsTeamIdMembersTeamsJoinKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.teams>['members']['teams']['join']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.teams>['members']['teams']['join']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.v1.teams>['members']['teams']['join']['post']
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
              ReturnType<typeof client.v1.teams>['members']['teams']['join']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.teams>['members']['teams']['join']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .teams(params)
          .members.teams.join.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1TeamsTeamIdMembersUidKey() {
  return ['v1', '/v1/teams/{teamId}/members/{uid}', 'DELETE'] as const
}

export function useDeleteV1TeamsTeamIdMembersUid<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.teams>['members']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.teams>[0],
  params2: Parameters<ReturnType<typeof client.v1.teams>['members']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.teams>['members']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.v1.teams>['members']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.v1.teams>['members']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1TeamsTeamIdMembersUidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.teams>['members']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.v1.teams>['members']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.v1.teams>['members']>['delete']>[1]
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
              ReturnType<ReturnType<typeof client.v1.teams>['members']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.teams>['members']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .teams(params)
          .members(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV1TeamsTeamIdMembersUidKey() {
  return ['v1', '/v1/teams/{teamId}/members/{uid}', 'PATCH'] as const
}

export function usePatchV1TeamsTeamIdMembersUid<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.teams>['members']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.teams>[0],
  params2: Parameters<ReturnType<typeof client.v1.teams>['members']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.teams>['members']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.v1.teams>['members']>['patch']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.v1.teams>['members']>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1TeamsTeamIdMembersUidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.teams>['members']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.v1.teams>['members']>['patch']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.v1.teams>['members']>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.v1.teams>['members']>['patch']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.teams>['members']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .teams(params)
          .members(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1TeamsTeamIdRequestKey() {
  return ['v1', '/v1/teams/{teamId}/request', 'POST'] as const
}

export function usePostV1TeamsTeamIdRequest<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.teams>['request']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.teams>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.teams>['request']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.teams>['request']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.teams>['request']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1TeamsTeamIdRequestKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.teams>['request']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.teams>['request']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.teams>['request']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.teams>['request']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.teams>['request']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.teams(params).request.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1TeamsTeamIdRequestUserIdKey(
  params: Parameters<typeof client.v1.teams>[0],
  params2: Parameters<ReturnType<typeof client.v1.teams>['request']>[0],
) {
  return ['v1', '/v1/teams/{teamId}/request/{userId}', params, params2] as const
}

export function useGetV1TeamsTeamIdRequestUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.teams>['request']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.teams>[0],
  params2: Parameters<ReturnType<typeof client.v1.teams>['request']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.teams>['request']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.teams>['request']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TeamsTeamIdRequestUserIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.teams>['request']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.teams(params).request(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1TeamsTeamIdRequestUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.teams>['request']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.teams>[0],
  params2: Parameters<ReturnType<typeof client.v1.teams>['request']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.teams>['request']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.teams>['request']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TeamsTeamIdRequestUserIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.teams>['request']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.teams(params).request(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1UserKey() {
  return ['v1', '/v1/user', 'DELETE'] as const
}

export function useDeleteV1User<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.user.delete>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.user.delete>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.user.delete>[0]
      options?: Parameters<typeof client.v1.user.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1UserKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.user.delete>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.user.delete>[0]
        options?: Parameters<typeof client.v1.user.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.user.delete>[0]
            options?: Parameters<typeof client.v1.user.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.user.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1WebhooksKey(options?: Parameters<typeof client.v1.webhooks.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/webhooks', keyArgs] as const
}

export function useGetV1Webhooks<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.webhooks.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.webhooks.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.webhooks.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WebhooksKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.webhooks.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.webhooks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1Webhooks<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.webhooks.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.webhooks.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.webhooks.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WebhooksKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.webhooks.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.webhooks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1WebhooksKey() {
  return ['v1', '/v1/webhooks', 'POST'] as const
}

export function usePostV1Webhooks<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.webhooks.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.webhooks.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.webhooks.post>[0]
      options?: Parameters<typeof client.v1.webhooks.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1WebhooksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.webhooks.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.webhooks.post>[0]
        options?: Parameters<typeof client.v1.webhooks.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.webhooks.post>[0]
            options?: Parameters<typeof client.v1.webhooks.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.webhooks.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1WebhooksIdKey(
  params: Parameters<typeof client.v1.webhooks>[0],
  options?: Parameters<ReturnType<typeof client.v1.webhooks>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/webhooks/{id}', params, keyArgs] as const
}

export function useGetV1WebhooksId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.webhooks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.webhooks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.webhooks>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.webhooks>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WebhooksIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.webhooks>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.webhooks(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1WebhooksId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.webhooks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.webhooks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.webhooks>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.webhooks>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WebhooksIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.webhooks>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.webhooks(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1WebhooksIdKey() {
  return ['v1', '/v1/webhooks/{id}', 'DELETE'] as const
}

export function useDeleteV1WebhooksId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.webhooks>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.webhooks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.webhooks>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.webhooks>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.webhooks>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1WebhooksIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.webhooks>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.webhooks>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.webhooks>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.webhooks>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.webhooks>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.webhooks(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV10ProjectsIdOrNameEnvKey() {
  return ['v10', '/v10/projects/{idOrName}/env', 'POST'] as const
}

export function usePostV10ProjectsIdOrNameEnv<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v10.projects>['env']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v10.projects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v10.projects>['env']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v10.projects>['env']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v10.projects>['env']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV10ProjectsIdOrNameEnvKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v10.projects>['env']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v10.projects>['env']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v10.projects>['env']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v10.projects>['env']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v10.projects>['env']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v10.projects(params).env.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV11DeploymentsDeploymentIdBuildsKey(
  params: Parameters<typeof client.v11.deployments>[0],
  options?: Parameters<ReturnType<typeof client.v11.deployments>['builds']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v11', '/v11/deployments/{deploymentId}/builds', params, keyArgs] as const
}

export function useGetV11DeploymentsDeploymentIdBuilds<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v11.deployments>['builds']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v11.deployments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v11.deployments>['builds']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v11.deployments>['builds']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV11DeploymentsDeploymentIdBuildsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v11.deployments>['builds']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v11.deployments(params).builds.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV11DeploymentsDeploymentIdBuilds<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v11.deployments>['builds']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v11.deployments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v11.deployments>['builds']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v11.deployments>['builds']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV11DeploymentsDeploymentIdBuildsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v11.deployments>['builds']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v11.deployments(params).builds.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchV12DeploymentsIdCancelKey() {
  return ['v12', '/v12/deployments/{id}/cancel', 'PATCH'] as const
}

export function usePatchV12DeploymentsIdCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v12.deployments>['cancel']['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v12.deployments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v12.deployments>['cancel']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v12.deployments>['cancel']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v12.deployments>['cancel']['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV12DeploymentsIdCancelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v12.deployments>['cancel']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v12.deployments>['cancel']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v12.deployments>['cancel']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v12.deployments>['cancel']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v12.deployments>['cancel']['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v12
          .deployments(params)
          .cancel.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV13DeploymentsKey() {
  return ['v13', '/v13/deployments', 'POST'] as const
}

export function usePostV13Deployments<
  TError = Exclude<Awaited<ReturnType<typeof client.v13.deployments.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v13.deployments.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v13.deployments.post>[0]
      options?: Parameters<typeof client.v13.deployments.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV13DeploymentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v13.deployments.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v13.deployments.post>[0]
        options?: Parameters<typeof client.v13.deployments.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v13.deployments.post>[0]
            options?: Parameters<typeof client.v13.deployments.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v13.deployments.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV13DeploymentsIdOrUrlKey(
  params: Parameters<typeof client.v13.deployments>[0],
  options?: Parameters<ReturnType<typeof client.v13.deployments>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v13', '/v13/deployments/{idOrUrl}', params, keyArgs] as const
}

export function useGetV13DeploymentsIdOrUrl<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v13.deployments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v13.deployments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v13.deployments>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v13.deployments>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV13DeploymentsIdOrUrlKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v13.deployments>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v13.deployments(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV13DeploymentsIdOrUrl<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v13.deployments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v13.deployments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v13.deployments>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v13.deployments>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV13DeploymentsIdOrUrlKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v13.deployments>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v13.deployments(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV13DeploymentsIdKey() {
  return ['v13', '/v13/deployments/{id}', 'DELETE'] as const
}

export function useDeleteV13DeploymentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v13.deployments>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v13.deployments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v13.deployments>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v13.deployments>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v13.deployments>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV13DeploymentsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v13.deployments>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v13.deployments>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v13.deployments>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v13.deployments>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v13.deployments>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v13.deployments(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV2AliasesAliasIdKey() {
  return ['v2', '/v2/aliases/{aliasId}', 'DELETE'] as const
}

export function useDeleteV2AliasesAliasId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.aliases>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.aliases>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.aliases>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.aliases>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v2.aliases>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2AliasesAliasIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.aliases>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.aliases>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v2.aliases>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v2.aliases>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v2.aliases>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.aliases(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2DeploymentsIdOrUrlEventsKey(
  params: Parameters<typeof client.v2.deployments>[0],
  options?: Parameters<ReturnType<typeof client.v2.deployments>['events']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/deployments/{idOrUrl}/events', params, keyArgs] as const
}

export function useGetV2DeploymentsIdOrUrlEvents<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.deployments>['events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.deployments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.deployments>['events']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.deployments>['events']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2DeploymentsIdOrUrlEventsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.deployments>['events']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.deployments(params).events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2DeploymentsIdOrUrlEvents<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.deployments>['events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.deployments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.deployments>['events']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.deployments>['events']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2DeploymentsIdOrUrlEventsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.deployments>['events']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.deployments(params).events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2DeploymentsIdAliasesKey(
  params: Parameters<typeof client.v2.deployments>[0],
  options?: Parameters<ReturnType<typeof client.v2.deployments>['aliases']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/deployments/{id}/aliases', params, keyArgs] as const
}

export function useGetV2DeploymentsIdAliases<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.deployments>['aliases']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.deployments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.deployments>['aliases']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.deployments>['aliases']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2DeploymentsIdAliasesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.deployments>['aliases']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.deployments(params).aliases.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2DeploymentsIdAliases<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.deployments>['aliases']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.deployments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.deployments>['aliases']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.deployments>['aliases']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2DeploymentsIdAliasesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.deployments>['aliases']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.deployments(params).aliases.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2DeploymentsIdAliasesKey() {
  return ['v2', '/v2/deployments/{id}/aliases', 'POST'] as const
}

export function usePostV2DeploymentsIdAliases<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.deployments>['aliases']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.deployments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.deployments>['aliases']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.deployments>['aliases']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.deployments>['aliases']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2DeploymentsIdAliasesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.deployments>['aliases']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.deployments>['aliases']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.deployments>['aliases']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.deployments>['aliases']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2.deployments>['aliases']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .deployments(params)
          .aliases.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2DomainsDomainRecordsKey() {
  return ['v2', '/v2/domains/{domain}/records', 'POST'] as const
}

export function usePostV2DomainsDomainRecords<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.domains>['records']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.domains>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.domains>['records']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.domains>['records']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.domains>['records']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2DomainsDomainRecordsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.domains>['records']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.domains>['records']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.domains>['records']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.domains>['records']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2.domains>['records']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.domains(params).records.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV2DomainsDomainRecordsRecordIdKey() {
  return ['v2', '/v2/domains/{domain}/records/{recordId}', 'DELETE'] as const
}

export function useDeleteV2DomainsDomainRecordsRecordId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.domains>['records']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.domains>[0],
  params2: Parameters<ReturnType<typeof client.v2.domains>['records']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.domains>['records']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.v2.domains>['records']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.domains>['records']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2DomainsDomainRecordsRecordIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.domains>['records']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.v2.domains>['records']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.domains>['records']>['delete']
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
              ReturnType<ReturnType<typeof client.v2.domains>['records']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v2.domains>['records']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .domains(params)
          .records(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2FilesKey() {
  return ['v2', '/v2/files', 'POST'] as const
}

export function usePostV2Files<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.files.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.files.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.v2.files.post>[0]
      options?: Parameters<typeof client.v2.files.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2FilesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v2.files.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.v2.files.post>[0]
        options?: Parameters<typeof client.v2.files.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.v2.files.post>[0]
            options?: Parameters<typeof client.v2.files.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.files.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2IntegrationsLogDrainsKey(
  options?: Parameters<(typeof client.v2.integrations)['log-drains']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/integrations/log-drains', keyArgs] as const
}

export function useGetV2IntegrationsLogDrains<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.integrations)['log-drains']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2.integrations)['log-drains']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v2.integrations)['log-drains']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2IntegrationsLogDrainsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.v2.integrations)['log-drains']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.integrations['log-drains'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2IntegrationsLogDrains<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.integrations)['log-drains']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2.integrations)['log-drains']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v2.integrations)['log-drains']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2IntegrationsLogDrainsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.v2.integrations)['log-drains']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.integrations['log-drains'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2IntegrationsLogDrainsKey() {
  return ['v2', '/v2/integrations/log-drains', 'POST'] as const
}

export function usePostV2IntegrationsLogDrains<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.integrations)['log-drains']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2.integrations)['log-drains']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v2.integrations)['log-drains']['post']>[0]
      options?: Parameters<(typeof client.v2.integrations)['log-drains']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2IntegrationsLogDrainsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v2.integrations)['log-drains']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v2.integrations)['log-drains']['post']>[0]
        options?: Parameters<(typeof client.v2.integrations)['log-drains']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v2.integrations)['log-drains']['post']>[0]
            options?: Parameters<(typeof client.v2.integrations)['log-drains']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.integrations['log-drains'].post(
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

export function getDeleteV2SecretsIdOrNameKey() {
  return ['v2', '/v2/secrets/{idOrName}', 'DELETE'] as const
}

export function useDeleteV2SecretsIdOrName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.secrets>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.secrets>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.secrets>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.secrets>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v2.secrets>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2SecretsIdOrNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.secrets>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.secrets>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v2.secrets>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v2.secrets>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v2.secrets>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.secrets(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2SecretsNameKey() {
  return ['v2', '/v2/secrets/{name}', 'POST'] as const
}

export function usePostV2SecretsName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.secrets>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.secrets>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.secrets>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.secrets>['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.secrets>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2SecretsNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.secrets>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.secrets>['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.secrets>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.secrets>['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2.secrets>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.secrets(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV2SecretsNameKey() {
  return ['v2', '/v2/secrets/{name}', 'PATCH'] as const
}

export function usePatchV2SecretsName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.secrets>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.secrets>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.secrets>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.secrets>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v2.secrets>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV2SecretsNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.secrets>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.secrets>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v2.secrets>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.secrets>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v2.secrets>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.secrets(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2TeamsKey(options?: Parameters<typeof client.v2.teams.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/teams', keyArgs] as const
}

export function useGetV2Teams<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.teams.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.teams.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.teams.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2TeamsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v2.teams.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.teams.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2Teams<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.teams.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.teams.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.teams.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2TeamsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v2.teams.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.teams.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2TeamsTeamIdKey(
  params: Parameters<typeof client.v2.teams>[0],
  options?: Parameters<ReturnType<typeof client.v2.teams>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/teams/{teamId}', params, keyArgs] as const
}

export function useGetV2TeamsTeamId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.teams>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2.teams>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.teams>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.teams>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2TeamsTeamIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.teams>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.teams(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2TeamsTeamId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.teams>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2.teams>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.teams>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.teams>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2TeamsTeamIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.teams>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.teams(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchV2TeamsTeamIdKey() {
  return ['v2', '/v2/teams/{teamId}', 'PATCH'] as const
}

export function usePatchV2TeamsTeamId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.teams>['patch']>>['error'], null>,
>(
  params: Parameters<typeof client.v2.teams>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.teams>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.teams>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v2.teams>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV2TeamsTeamIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.teams>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.teams>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v2.teams>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.teams>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v2.teams>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.teams(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2TeamsTeamIdMembersKey(
  params: Parameters<typeof client.v2.teams>[0],
  options?: Parameters<ReturnType<typeof client.v2.teams>['members']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/teams/{teamId}/members', params, keyArgs] as const
}

export function useGetV2TeamsTeamIdMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.teams>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.teams>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.teams>['members']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.teams>['members']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2TeamsTeamIdMembersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.teams>['members']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.teams(params).members.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2TeamsTeamIdMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.teams>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.teams>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.teams>['members']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.teams>['members']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2TeamsTeamIdMembersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.teams>['members']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.teams(params).members.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2UserKey() {
  return ['v2', '/v2/user'] as const
}

export function useGetV2User<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.user.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.user.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.user.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV2UserKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v2.user.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2User<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.user.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.user.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.user.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV2UserKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v2.user.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV3EventsKey(options?: Parameters<typeof client.v3.events.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/events', keyArgs] as const
}

export function useGetV3Events<
  TError = Exclude<Awaited<ReturnType<typeof client.v3.events.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v3.events.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v3.events.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3EventsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v3.events.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3.events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV3Events<
  TError = Exclude<Awaited<ReturnType<typeof client.v3.events.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v3.events.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v3.events.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3EventsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v3.events.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3.events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV3SecretsKey(options?: Parameters<typeof client.v3.secrets.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/secrets', keyArgs] as const
}

export function useGetV3Secrets<
  TError = Exclude<Awaited<ReturnType<typeof client.v3.secrets.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v3.secrets.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v3.secrets.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3SecretsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v3.secrets.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3.secrets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV3Secrets<
  TError = Exclude<Awaited<ReturnType<typeof client.v3.secrets.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v3.secrets.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v3.secrets.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3SecretsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v3.secrets.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3.secrets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV3SecretsIdOrNameKey(
  params: Parameters<typeof client.v3.secrets>[0],
  options?: Parameters<ReturnType<typeof client.v3.secrets>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/secrets/{idOrName}', params, keyArgs] as const
}

export function useGetV3SecretsIdOrName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3.secrets>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v3.secrets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.secrets>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v3.secrets>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3SecretsIdOrNameKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.secrets>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3.secrets(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV3SecretsIdOrName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3.secrets>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v3.secrets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.secrets>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v3.secrets>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3SecretsIdOrNameKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.secrets>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3.secrets(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV3UserTokensKey() {
  return ['v3', '/v3/user/tokens', 'POST'] as const
}

export function usePostV3UserTokens<
  TError = Exclude<Awaited<ReturnType<typeof client.v3.user.tokens.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v3.user.tokens.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v3.user.tokens.post>[0]
      options?: Parameters<typeof client.v3.user.tokens.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV3UserTokensKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v3.user.tokens.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v3.user.tokens.post>[0]
        options?: Parameters<typeof client.v3.user.tokens.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v3.user.tokens.post>[0]
            options?: Parameters<typeof client.v3.user.tokens.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v3.user.tokens.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV3UserTokensTokenIdKey() {
  return ['v3', '/v3/user/tokens/{tokenId}', 'DELETE'] as const
}

export function useDeleteV3UserTokensTokenId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.user.tokens>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.user.tokens>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.user.tokens>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v3.user.tokens>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v3.user.tokens>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV3UserTokensTokenIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.user.tokens>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v3.user.tokens>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v3.user.tokens>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v3.user.tokens>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v3.user.tokens>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v3.user.tokens(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV4AliasesKey(options?: Parameters<typeof client.v4.aliases.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/aliases', keyArgs] as const
}

export function useGetV4Aliases<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.aliases.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v4.aliases.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.aliases.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4AliasesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v4.aliases.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.aliases.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4Aliases<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.aliases.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v4.aliases.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v4.aliases.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4AliasesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v4.aliases.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.aliases.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV4AliasesIdOrAliasKey(
  params: Parameters<typeof client.v4.aliases>[0],
  options?: Parameters<ReturnType<typeof client.v4.aliases>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/aliases/{idOrAlias}', params, keyArgs] as const
}

export function useGetV4AliasesIdOrAlias<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v4.aliases>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v4.aliases>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.aliases>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v4.aliases>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4AliasesIdOrAliasKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.aliases>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.aliases(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4AliasesIdOrAlias<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v4.aliases>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v4.aliases>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.aliases>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v4.aliases>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4AliasesIdOrAliasKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.aliases>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.aliases(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV4DomainsKey() {
  return ['v4', '/v4/domains', 'POST'] as const
}

export function usePostV4Domains<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.domains.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v4.domains.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v4.domains.post>[0]
      options?: Parameters<typeof client.v4.domains.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV4DomainsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v4.domains.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v4.domains.post>[0]
        options?: Parameters<typeof client.v4.domains.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v4.domains.post>[0]
            options?: Parameters<typeof client.v4.domains.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.domains.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV4DomainsBuyKey() {
  return ['v4', '/v4/domains/buy', 'POST'] as const
}

export function usePostV4DomainsBuy<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.domains.buy.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v4.domains.buy.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v4.domains.buy.post>[0]
      options?: Parameters<typeof client.v4.domains.buy.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV4DomainsBuyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v4.domains.buy.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v4.domains.buy.post>[0]
        options?: Parameters<typeof client.v4.domains.buy.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v4.domains.buy.post>[0]
            options?: Parameters<typeof client.v4.domains.buy.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.domains.buy.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV4DomainsPriceKey(
  options: Parameters<typeof client.v4.domains.price.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/domains/price', keyArgs] as const
}

export function useGetV4DomainsPrice<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.domains.price.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v4.domains.price.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v4.domains.price.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4DomainsPriceKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v4.domains.price.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.domains.price.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4DomainsPrice<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.domains.price.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v4.domains.price.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v4.domains.price.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4DomainsPriceKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v4.domains.price.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.domains.price.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV4DomainsStatusKey(
  options: Parameters<typeof client.v4.domains.status.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/domains/status', keyArgs] as const
}

export function useGetV4DomainsStatus<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.domains.status.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v4.domains.status.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v4.domains.status.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4DomainsStatusKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v4.domains.status.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.domains.status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4DomainsStatus<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.domains.status.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v4.domains.status.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v4.domains.status.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4DomainsStatusKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v4.domains.status.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.domains.status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV4DomainsDomainRecordsKey(
  params: Parameters<typeof client.v4.domains>[0],
  options?: Parameters<ReturnType<typeof client.v4.domains>['records']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/domains/{domain}/records', params, keyArgs] as const
}

export function useGetV4DomainsDomainRecords<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.domains>['records']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.domains>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.domains>['records']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v4.domains>['records']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4DomainsDomainRecordsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.domains>['records']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.domains(params).records.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4DomainsDomainRecords<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.domains>['records']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.domains>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.domains>['records']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v4.domains>['records']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4DomainsDomainRecordsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.domains>['records']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.domains(params).records.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV5DomainsKey(options?: Parameters<typeof client.v5.domains.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v5', '/v5/domains', keyArgs] as const
}

export function useGetV5Domains<
  TError = Exclude<Awaited<ReturnType<typeof client.v5.domains.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v5.domains.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v5.domains.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV5DomainsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v5.domains.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v5.domains.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV5Domains<
  TError = Exclude<Awaited<ReturnType<typeof client.v5.domains.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v5.domains.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v5.domains.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV5DomainsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v5.domains.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v5.domains.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV5DomainsDomainKey(
  params: Parameters<typeof client.v5.domains>[0],
  options?: Parameters<ReturnType<typeof client.v5.domains>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v5', '/v5/domains/{domain}', params, keyArgs] as const
}

export function useGetV5DomainsDomain<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v5.domains>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v5.domains>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v5.domains>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v5.domains>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV5DomainsDomainKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v5.domains>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v5.domains(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV5DomainsDomain<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v5.domains>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v5.domains>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v5.domains>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v5.domains>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV5DomainsDomainKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v5.domains>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v5.domains(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV5UserTokensKey() {
  return ['v5', '/v5/user/tokens'] as const
}

export function useGetV5UserTokens<
  TError = Exclude<Awaited<ReturnType<typeof client.v5.user.tokens.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v5.user.tokens.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v5.user.tokens.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV5UserTokensKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v5.user.tokens.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v5.user.tokens.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV5UserTokens<
  TError = Exclude<Awaited<ReturnType<typeof client.v5.user.tokens.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v5.user.tokens.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v5.user.tokens.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV5UserTokensKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v5.user.tokens.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v5.user.tokens.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV5UserTokensTokenIdKey(params: Parameters<typeof client.v5.user.tokens>[0]) {
  return ['v5', '/v5/user/tokens/{tokenId}', params] as const
}

export function useGetV5UserTokensTokenId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v5.user.tokens>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v5.user.tokens>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v5.user.tokens>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v5.user.tokens>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV5UserTokensTokenIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v5.user.tokens>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v5.user.tokens(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV5UserTokensTokenId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v5.user.tokens>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v5.user.tokens>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v5.user.tokens>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v5.user.tokens>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV5UserTokensTokenIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v5.user.tokens>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v5.user.tokens(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV6DeploymentsKey(options?: Parameters<typeof client.v6.deployments.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v6', '/v6/deployments', keyArgs] as const
}

export function useGetV6Deployments<
  TError = Exclude<Awaited<ReturnType<typeof client.v6.deployments.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v6.deployments.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v6.deployments.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV6DeploymentsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v6.deployments.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v6.deployments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV6Deployments<
  TError = Exclude<Awaited<ReturnType<typeof client.v6.deployments.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v6.deployments.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v6.deployments.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV6DeploymentsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v6.deployments.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v6.deployments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV6DeploymentsIdFilesKey(
  params: Parameters<typeof client.v6.deployments>[0],
  options?: Parameters<ReturnType<typeof client.v6.deployments>['files']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v6', '/v6/deployments/{id}/files', params, keyArgs] as const
}

export function useGetV6DeploymentsIdFiles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v6.deployments>['files']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v6.deployments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v6.deployments>['files']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v6.deployments>['files']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV6DeploymentsIdFilesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v6.deployments>['files']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v6.deployments(params).files.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV6DeploymentsIdFiles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v6.deployments>['files']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v6.deployments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v6.deployments>['files']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v6.deployments>['files']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV6DeploymentsIdFilesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v6.deployments>['files']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v6.deployments(params).files.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV6DeploymentsIdFilesFileIdKey(
  params: Parameters<typeof client.v6.deployments>[0],
  params2: Parameters<ReturnType<typeof client.v6.deployments>['files']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v6.deployments>['files']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v6', '/v6/deployments/{id}/files/{fileId}', params, params2, keyArgs] as const
}

export function useGetV6DeploymentsIdFilesFileId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v6.deployments>['files']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v6.deployments>[0],
  params2: Parameters<ReturnType<typeof client.v6.deployments>['files']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v6.deployments>['files']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v6.deployments>['files']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV6DeploymentsIdFilesFileIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v6.deployments>['files']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v6
          .deployments(params)
          .files(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV6DeploymentsIdFilesFileId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v6.deployments>['files']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v6.deployments>[0],
  params2: Parameters<ReturnType<typeof client.v6.deployments>['files']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v6.deployments>['files']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v6.deployments>['files']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV6DeploymentsIdFilesFileIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v6.deployments>['files']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v6
          .deployments(params)
          .files(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV6DomainsDomainKey() {
  return ['v6', '/v6/domains/{domain}', 'DELETE'] as const
}

export function useDeleteV6DomainsDomain<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v6.domains>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v6.domains>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v6.domains>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v6.domains>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v6.domains>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV6DomainsDomainKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v6.domains>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v6.domains>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v6.domains>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v6.domains>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v6.domains>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v6.domains(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV6DomainsDomainConfigKey(
  params: Parameters<typeof client.v6.domains>[0],
  options?: Parameters<ReturnType<typeof client.v6.domains>['config']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v6', '/v6/domains/{domain}/config', params, keyArgs] as const
}

export function useGetV6DomainsDomainConfig<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v6.domains>['config']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v6.domains>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v6.domains>['config']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v6.domains>['config']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV6DomainsDomainConfigKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v6.domains>['config']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v6.domains(params).config.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV6DomainsDomainConfig<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v6.domains>['config']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v6.domains>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v6.domains>['config']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v6.domains>['config']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV6DomainsDomainConfigKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v6.domains>['config']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v6.domains(params).config.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV7CertsKey() {
  return ['v7', '/v7/certs', 'PUT'] as const
}

export function usePutV7Certs<
  TError = Exclude<Awaited<ReturnType<typeof client.v7.certs.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v7.certs.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v7.certs.put>[0]
      options?: Parameters<typeof client.v7.certs.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV7CertsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v7.certs.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v7.certs.put>[0]
        options?: Parameters<typeof client.v7.certs.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v7.certs.put>[0]
            options?: Parameters<typeof client.v7.certs.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.v7.certs.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV7CertsKey() {
  return ['v7', '/v7/certs', 'POST'] as const
}

export function usePostV7Certs<
  TError = Exclude<Awaited<ReturnType<typeof client.v7.certs.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v7.certs.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v7.certs.post>[0]
      options?: Parameters<typeof client.v7.certs.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV7CertsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v7.certs.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v7.certs.post>[0]
        options?: Parameters<typeof client.v7.certs.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v7.certs.post>[0]
            options?: Parameters<typeof client.v7.certs.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v7.certs.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV7CertsIdKey(
  params: Parameters<typeof client.v7.certs>[0],
  options?: Parameters<ReturnType<typeof client.v7.certs>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v7', '/v7/certs/{id}', params, keyArgs] as const
}

export function useGetV7CertsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v7.certs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v7.certs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v7.certs>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v7.certs>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV7CertsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v7.certs>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v7.certs(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV7CertsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v7.certs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v7.certs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v7.certs>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v7.certs>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV7CertsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v7.certs>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v7.certs(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV7CertsIdKey() {
  return ['v7', '/v7/certs/{id}', 'DELETE'] as const
}

export function useDeleteV7CertsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v7.certs>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v7.certs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v7.certs>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v7.certs>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v7.certs>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV7CertsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v7.certs>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v7.certs>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v7.certs>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v7.certs>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v7.certs>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v7.certs(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV8ArtifactsKey() {
  return ['v8', '/v8/artifacts', 'POST'] as const
}

export function usePostV8Artifacts<
  TError = Exclude<Awaited<ReturnType<typeof client.v8.artifacts.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v8.artifacts.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v8.artifacts.post>[0]
      options?: Parameters<typeof client.v8.artifacts.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV8ArtifactsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v8.artifacts.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v8.artifacts.post>[0]
        options?: Parameters<typeof client.v8.artifacts.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v8.artifacts.post>[0]
            options?: Parameters<typeof client.v8.artifacts.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v8.artifacts.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV8ArtifactsEventsKey() {
  return ['v8', '/v8/artifacts/events', 'POST'] as const
}

export function usePostV8ArtifactsEvents<
  TError = Exclude<Awaited<ReturnType<typeof client.v8.artifacts.events.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v8.artifacts.events.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v8.artifacts.events.post>[0]
      options?: Parameters<typeof client.v8.artifacts.events.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV8ArtifactsEventsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v8.artifacts.events.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v8.artifacts.events.post>[0]
        options?: Parameters<typeof client.v8.artifacts.events.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v8.artifacts.events.post>[0]
            options?: Parameters<typeof client.v8.artifacts.events.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v8.artifacts.events.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV8ArtifactsStatusKey(
  options?: Parameters<typeof client.v8.artifacts.status.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v8', '/v8/artifacts/status', keyArgs] as const
}

export function useGetV8ArtifactsStatus<
  TError = Exclude<Awaited<ReturnType<typeof client.v8.artifacts.status.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v8.artifacts.status.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v8.artifacts.status.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV8ArtifactsStatusKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v8.artifacts.status.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v8.artifacts.status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV8ArtifactsStatus<
  TError = Exclude<Awaited<ReturnType<typeof client.v8.artifacts.status.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v8.artifacts.status.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v8.artifacts.status.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV8ArtifactsStatusKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v8.artifacts.status.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v8.artifacts.status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV8ArtifactsHashKey(
  params: Parameters<typeof client.v8.artifacts>[0],
  options?: Parameters<ReturnType<typeof client.v8.artifacts>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v8', '/v8/artifacts/{hash}', params, keyArgs] as const
}

export function useGetV8ArtifactsHash<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v8.artifacts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v8.artifacts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v8.artifacts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v8.artifacts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV8ArtifactsHashKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v8.artifacts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v8.artifacts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV8ArtifactsHash<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v8.artifacts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v8.artifacts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v8.artifacts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v8.artifacts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV8ArtifactsHashKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v8.artifacts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v8.artifacts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV8ArtifactsHashKey() {
  return ['v8', '/v8/artifacts/{hash}', 'PUT'] as const
}

export function usePutV8ArtifactsHash<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v8.artifacts>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v8.artifacts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v8.artifacts>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v8.artifacts>['put']>[0]
        options: Parameters<ReturnType<typeof client.v8.artifacts>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV8ArtifactsHashKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v8.artifacts>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v8.artifacts>['put']>[0]
        options: Parameters<ReturnType<typeof client.v8.artifacts>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v8.artifacts>['put']>[0]
            options: Parameters<ReturnType<typeof client.v8.artifacts>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v8.artifacts(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getHeadV8ArtifactsHashKey(
  params: Parameters<typeof client.v8.artifacts>[0],
  options?: Parameters<ReturnType<typeof client.v8.artifacts>['head']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v8', '/v8/artifacts/{hash}', params, keyArgs] as const
}

export function useHeadV8ArtifactsHash<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v8.artifacts>['head']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v8.artifacts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v8.artifacts>['head']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v8.artifacts>['head']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getHeadV8ArtifactsHashKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v8.artifacts>['head']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v8.artifacts(params).head(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableHeadV8ArtifactsHash<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v8.artifacts>['head']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v8.artifacts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v8.artifacts>['head']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v8.artifacts>['head']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getHeadV8ArtifactsHashKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v8.artifacts>['head']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v8.artifacts(params).head(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV9ProjectsKey(options?: Parameters<typeof client.v9.projects.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v9', '/v9/projects', keyArgs] as const
}

export function useGetV9Projects<
  TError = Exclude<Awaited<ReturnType<typeof client.v9.projects.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v9.projects.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v9.projects.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV9ProjectsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v9.projects.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v9.projects.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV9Projects<
  TError = Exclude<Awaited<ReturnType<typeof client.v9.projects.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v9.projects.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v9.projects.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV9ProjectsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v9.projects.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v9.projects.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV9ProjectsKey() {
  return ['v9', '/v9/projects', 'POST'] as const
}

export function usePostV9Projects<
  TError = Exclude<Awaited<ReturnType<typeof client.v9.projects.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v9.projects.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v9.projects.post>[0]
      options?: Parameters<typeof client.v9.projects.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV9ProjectsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v9.projects.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v9.projects.post>[0]
        options?: Parameters<typeof client.v9.projects.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v9.projects.post>[0]
            options?: Parameters<typeof client.v9.projects.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v9.projects.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV9ProjectsIdOrNameKey(
  params: Parameters<typeof client.v9.projects>[0],
  options?: Parameters<ReturnType<typeof client.v9.projects>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v9', '/v9/projects/{idOrName}', params, keyArgs] as const
}

export function useGetV9ProjectsIdOrName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v9.projects>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v9.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v9.projects>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v9.projects>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV9ProjectsIdOrNameKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v9.projects>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v9.projects(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV9ProjectsIdOrName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v9.projects>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v9.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v9.projects>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v9.projects>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV9ProjectsIdOrNameKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v9.projects>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v9.projects(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV9ProjectsIdOrNameKey() {
  return ['v9', '/v9/projects/{idOrName}', 'DELETE'] as const
}

export function useDeleteV9ProjectsIdOrName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v9.projects>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v9.projects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v9.projects>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v9.projects>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v9.projects>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV9ProjectsIdOrNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v9.projects>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v9.projects>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v9.projects>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v9.projects>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v9.projects>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v9.projects(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV9ProjectsIdOrNameKey() {
  return ['v9', '/v9/projects/{idOrName}', 'PATCH'] as const
}

export function usePatchV9ProjectsIdOrName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v9.projects>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v9.projects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v9.projects>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v9.projects>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v9.projects>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV9ProjectsIdOrNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v9.projects>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v9.projects>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v9.projects>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v9.projects>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v9.projects>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v9.projects(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV9ProjectsIdOrNameDomainsKey(
  params: Parameters<typeof client.v9.projects>[0],
  options?: Parameters<ReturnType<typeof client.v9.projects>['domains']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v9', '/v9/projects/{idOrName}/domains', params, keyArgs] as const
}

export function useGetV9ProjectsIdOrNameDomains<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v9.projects>['domains']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v9.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v9.projects>['domains']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v9.projects>['domains']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV9ProjectsIdOrNameDomainsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v9.projects>['domains']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v9.projects(params).domains.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV9ProjectsIdOrNameDomains<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v9.projects>['domains']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v9.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v9.projects>['domains']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v9.projects>['domains']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV9ProjectsIdOrNameDomainsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v9.projects>['domains']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v9.projects(params).domains.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV9ProjectsIdOrNameDomainsKey() {
  return ['v9', '/v9/projects/{idOrName}/domains', 'POST'] as const
}

export function usePostV9ProjectsIdOrNameDomains<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v9.projects>['domains']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v9.projects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v9.projects>['domains']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v9.projects>['domains']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v9.projects>['domains']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV9ProjectsIdOrNameDomainsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v9.projects>['domains']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v9.projects>['domains']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v9.projects>['domains']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v9.projects>['domains']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v9.projects>['domains']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v9.projects(params).domains.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV9ProjectsIdOrNameDomainsDomainKey(
  params: Parameters<typeof client.v9.projects>[0],
  params2: Parameters<ReturnType<typeof client.v9.projects>['domains']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v9.projects>['domains']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v9', '/v9/projects/{idOrName}/domains/{domain}', params, params2, keyArgs] as const
}

export function useGetV9ProjectsIdOrNameDomainsDomain<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v9.projects>['domains']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v9.projects>[0],
  params2: Parameters<ReturnType<typeof client.v9.projects>['domains']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v9.projects>['domains']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v9.projects>['domains']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV9ProjectsIdOrNameDomainsDomainKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v9.projects>['domains']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v9.projects(params).domains(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV9ProjectsIdOrNameDomainsDomain<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v9.projects>['domains']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v9.projects>[0],
  params2: Parameters<ReturnType<typeof client.v9.projects>['domains']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v9.projects>['domains']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v9.projects>['domains']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV9ProjectsIdOrNameDomainsDomainKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v9.projects>['domains']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v9.projects(params).domains(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV9ProjectsIdOrNameDomainsDomainKey() {
  return ['v9', '/v9/projects/{idOrName}/domains/{domain}', 'DELETE'] as const
}

export function useDeleteV9ProjectsIdOrNameDomainsDomain<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v9.projects>['domains']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v9.projects>[0],
  params2: Parameters<ReturnType<typeof client.v9.projects>['domains']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v9.projects>['domains']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.v9.projects>['domains']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v9.projects>['domains']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV9ProjectsIdOrNameDomainsDomainKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v9.projects>['domains']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.v9.projects>['domains']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v9.projects>['domains']>['delete']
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
              ReturnType<ReturnType<typeof client.v9.projects>['domains']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v9.projects>['domains']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v9
          .projects(params)
          .domains(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV9ProjectsIdOrNameDomainsDomainKey() {
  return ['v9', '/v9/projects/{idOrName}/domains/{domain}', 'PATCH'] as const
}

export function usePatchV9ProjectsIdOrNameDomainsDomain<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v9.projects>['domains']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v9.projects>[0],
  params2: Parameters<ReturnType<typeof client.v9.projects>['domains']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v9.projects>['domains']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.v9.projects>['domains']>['patch']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v9.projects>['domains']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV9ProjectsIdOrNameDomainsDomainKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v9.projects>['domains']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.v9.projects>['domains']>['patch']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v9.projects>['domains']>['patch']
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
              ReturnType<ReturnType<typeof client.v9.projects>['domains']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v9.projects>['domains']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v9
          .projects(params)
          .domains(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV9ProjectsIdOrNameDomainsDomainVerifyKey() {
  return ['v9', '/v9/projects/{idOrName}/domains/{domain}/verify', 'POST'] as const
}

export function usePostV9ProjectsIdOrNameDomainsDomainVerify<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v9.projects>['domains']>['verify']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v9.projects>[0],
  params2: Parameters<ReturnType<typeof client.v9.projects>['domains']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v9.projects>['domains']>['verify']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v9.projects>['domains']>['verify']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v9.projects>['domains']>['verify']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV9ProjectsIdOrNameDomainsDomainVerifyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v9.projects>['domains']>['verify']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v9.projects>['domains']>['verify']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v9.projects>['domains']>['verify']['post']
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
              ReturnType<ReturnType<typeof client.v9.projects>['domains']>['verify']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v9.projects>['domains']>['verify']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v9
          .projects(params)
          .domains(params2)
          .verify.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV9ProjectsIdOrNameEnvKey(
  params: Parameters<typeof client.v9.projects>[0],
  options?: Parameters<ReturnType<typeof client.v9.projects>['env']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v9', '/v9/projects/{idOrName}/env', params, keyArgs] as const
}

export function useGetV9ProjectsIdOrNameEnv<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v9.projects>['env']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v9.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v9.projects>['env']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v9.projects>['env']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV9ProjectsIdOrNameEnvKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v9.projects>['env']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v9.projects(params).env.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV9ProjectsIdOrNameEnv<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v9.projects>['env']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v9.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v9.projects>['env']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v9.projects>['env']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV9ProjectsIdOrNameEnvKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v9.projects>['env']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v9.projects(params).env.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV9ProjectsIdOrNameEnvIdKey() {
  return ['v9', '/v9/projects/{idOrName}/env/{id}', 'DELETE'] as const
}

export function useDeleteV9ProjectsIdOrNameEnvId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v9.projects>['env']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v9.projects>[0],
  params2: Parameters<ReturnType<typeof client.v9.projects>['env']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v9.projects>['env']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.v9.projects>['env']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.v9.projects>['env']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV9ProjectsIdOrNameEnvIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v9.projects>['env']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.v9.projects>['env']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.v9.projects>['env']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.v9.projects>['env']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v9.projects>['env']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v9
          .projects(params)
          .env(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV9ProjectsIdOrNameEnvIdKey() {
  return ['v9', '/v9/projects/{idOrName}/env/{id}', 'PATCH'] as const
}

export function usePatchV9ProjectsIdOrNameEnvId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v9.projects>['env']>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v9.projects>[0],
  params2: Parameters<ReturnType<typeof client.v9.projects>['env']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v9.projects>['env']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.v9.projects>['env']>['patch']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.v9.projects>['env']>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV9ProjectsIdOrNameEnvIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v9.projects>['env']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.v9.projects>['env']>['patch']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.v9.projects>['env']>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.v9.projects>['env']>['patch']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v9.projects>['env']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v9
          .projects(params)
          .env(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
