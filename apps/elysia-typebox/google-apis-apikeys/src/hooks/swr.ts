import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getV2Key() {
  return ['v2'] as const
}

export function getGetV2KeysLookupKeyKey(
  options?: Parameters<(typeof client.v2)['keys:lookupKey']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/keys:lookupKey', keyArgs] as const
}

export function useGetV2KeysLookupKey<
  TError = Exclude<Awaited<ReturnType<(typeof client.v2)['keys:lookupKey']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['keys:lookupKey']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v2)['keys:lookupKey']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2KeysLookupKeyKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.v2)['keys:lookupKey']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['keys:lookupKey'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2KeysLookupKey<
  TError = Exclude<Awaited<ReturnType<(typeof client.v2)['keys:lookupKey']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['keys:lookupKey']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v2)['keys:lookupKey']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2KeysLookupKeyKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.v2)['keys:lookupKey']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['keys:lookupKey'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2NameKey(params: Parameters<typeof client.v2>[0]) {
  return ['v2', '/v2/{name}', params] as const
}

export function useGetV2Name<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.v2>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV2NameKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.v2>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2Name<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.v2>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV2NameKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.v2>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV2NameKey() {
  return ['v2', '/v2/{name}', 'DELETE'] as const
}

export function useDeleteV2Name<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.v2>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.v2>['delete']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v2>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2NameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<ReturnType<typeof client.v2>['delete']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v2>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v2>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v2>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV2NameKey() {
  return ['v2', '/v2/{name}', 'PATCH'] as const
}

export function usePatchV2Name<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2>['patch']>>['error'], null>,
>(
  params: Parameters<typeof client.v2>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.v2>['patch']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v2>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV2NameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<ReturnType<typeof client.v2>['patch']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v2>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v2>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2NameKeyStringKey(params: Parameters<typeof client.v2>[0]) {
  return ['v2', '/v2/{name}/keyString', params] as const
}

export function useGetV2NameKeyString<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2>['keyString']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2>['keyString']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2>['keyString']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2NameKeyStringKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2>['keyString']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2(params).keyString.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2NameKeyString<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2>['keyString']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2>['keyString']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2>['keyString']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2NameKeyStringKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2>['keyString']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2(params).keyString.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2ParentKeysKey(
  params: Parameters<typeof client.v2>[0],
  options?: Parameters<ReturnType<typeof client.v2>['keys']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/{parent}/keys', params, keyArgs] as const
}

export function useGetV2ParentKeys<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2>['keys']['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2>['keys']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2>['keys']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ParentKeysKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2>['keys']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2(params).keys.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2ParentKeys<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2>['keys']['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2>['keys']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2>['keys']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ParentKeysKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2>['keys']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2(params).keys.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2ParentKeysKey() {
  return ['v2', '/v2/{parent}/keys', 'POST'] as const
}

export function usePostV2ParentKeys<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2>['keys']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2>['keys']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2>['keys']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2>['keys']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2ParentKeysKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2>['keys']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2>['keys']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2>['keys']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2>['keys']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2>['keys']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2(params).keys.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
