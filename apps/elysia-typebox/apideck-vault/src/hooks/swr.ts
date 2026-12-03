import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getVaultKey() {
  return ['vault'] as const
}

export function getGetVaultAuthorizeServiceIdApplicationIdKey(
  params: Parameters<typeof client.vault.authorize>[0],
  params2: Parameters<ReturnType<typeof client.vault.authorize>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.vault.authorize>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'vault',
    '/vault/authorize/{service_id}/{application_id}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetVaultAuthorizeServiceIdApplicationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.vault.authorize>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.vault.authorize>[0],
  params2: Parameters<ReturnType<typeof client.vault.authorize>>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.vault.authorize>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<ReturnType<typeof client.vault.authorize>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVaultAuthorizeServiceIdApplicationIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.vault.authorize>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.vault.authorize(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetVaultAuthorizeServiceIdApplicationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.vault.authorize>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.vault.authorize>[0],
  params2: Parameters<ReturnType<typeof client.vault.authorize>>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.vault.authorize>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<ReturnType<typeof client.vault.authorize>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVaultAuthorizeServiceIdApplicationIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.vault.authorize>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.vault.authorize(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetVaultCallbackKey(options: Parameters<typeof client.vault.callback.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['vault', '/vault/callback', keyArgs] as const
}

export function useGetVaultCallback<
  TError = Exclude<Awaited<ReturnType<typeof client.vault.callback.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.vault.callback.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.vault.callback.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVaultCallbackKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.vault.callback.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.vault.callback.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetVaultCallback<
  TError = Exclude<Awaited<ReturnType<typeof client.vault.callback.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.vault.callback.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.vault.callback.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVaultCallbackKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.vault.callback.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.vault.callback.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetVaultConnectionsKey(
  options: Parameters<typeof client.vault.connections.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['vault', '/vault/connections', keyArgs] as const
}

export function useGetVaultConnections<
  TError = Exclude<Awaited<ReturnType<typeof client.vault.connections.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.vault.connections.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.vault.connections.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVaultConnectionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.vault.connections.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.vault.connections.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetVaultConnections<
  TError = Exclude<Awaited<ReturnType<typeof client.vault.connections.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.vault.connections.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.vault.connections.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVaultConnectionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.vault.connections.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.vault.connections.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetVaultConnectionsUnifiedApiServiceIdKey(
  params: Parameters<typeof client.vault.connections>[0],
  params2: Parameters<ReturnType<typeof client.vault.connections>>[0],
) {
  return ['vault', '/vault/connections/{unified_api}/{service_id}', params, params2] as const
}

export function useGetVaultConnectionsUnifiedApiServiceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.vault.connections>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.vault.connections>[0],
  params2: Parameters<ReturnType<typeof client.vault.connections>>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.vault.connections>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<ReturnType<typeof client.vault.connections>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVaultConnectionsUnifiedApiServiceIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.vault.connections>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.vault.connections(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetVaultConnectionsUnifiedApiServiceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.vault.connections>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.vault.connections>[0],
  params2: Parameters<ReturnType<typeof client.vault.connections>>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.vault.connections>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<ReturnType<typeof client.vault.connections>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVaultConnectionsUnifiedApiServiceIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.vault.connections>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.vault.connections(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostVaultConnectionsUnifiedApiServiceIdKey() {
  return ['vault', '/vault/connections/{unified_api}/{service_id}', 'POST'] as const
}

export function usePostVaultConnectionsUnifiedApiServiceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.vault.connections>>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.vault.connections>[0],
  params2: Parameters<ReturnType<typeof client.vault.connections>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.vault.connections>>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.vault.connections>>['post']>[0]
        options: Parameters<ReturnType<ReturnType<typeof client.vault.connections>>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostVaultConnectionsUnifiedApiServiceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.vault.connections>>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.vault.connections>>['post']>[0]
        options: Parameters<ReturnType<ReturnType<typeof client.vault.connections>>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.vault.connections>>['post']>[0]
            options: Parameters<ReturnType<ReturnType<typeof client.vault.connections>>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.vault
          .connections(params)(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteVaultConnectionsUnifiedApiServiceIdKey() {
  return ['vault', '/vault/connections/{unified_api}/{service_id}', 'DELETE'] as const
}

export function useDeleteVaultConnectionsUnifiedApiServiceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.vault.connections>>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.vault.connections>[0],
  params2: Parameters<ReturnType<typeof client.vault.connections>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.vault.connections>>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.vault.connections>>['delete']>[0]
        options: Parameters<ReturnType<ReturnType<typeof client.vault.connections>>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteVaultConnectionsUnifiedApiServiceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.vault.connections>>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.vault.connections>>['delete']>[0]
        options: Parameters<ReturnType<ReturnType<typeof client.vault.connections>>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.vault.connections>>['delete']>[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.vault.connections>>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.vault
          .connections(params)(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchVaultConnectionsUnifiedApiServiceIdKey() {
  return ['vault', '/vault/connections/{unified_api}/{service_id}', 'PATCH'] as const
}

export function usePatchVaultConnectionsUnifiedApiServiceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.vault.connections>>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.vault.connections>[0],
  params2: Parameters<ReturnType<typeof client.vault.connections>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.vault.connections>>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.vault.connections>>['patch']>[0]
        options: Parameters<ReturnType<ReturnType<typeof client.vault.connections>>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchVaultConnectionsUnifiedApiServiceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.vault.connections>>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.vault.connections>>['patch']>[0]
        options: Parameters<ReturnType<ReturnType<typeof client.vault.connections>>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.vault.connections>>['patch']>[0]
            options: Parameters<ReturnType<ReturnType<typeof client.vault.connections>>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.vault
          .connections(params)(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostVaultConnectionsUnifiedApiServiceIdImportKey() {
  return ['vault', '/vault/connections/{unified_api}/{service_id}/import', 'POST'] as const
}

export function usePostVaultConnectionsUnifiedApiServiceIdImport<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.vault.connections>>['import']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.vault.connections>[0],
  params2: Parameters<ReturnType<typeof client.vault.connections>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.vault.connections>>['import']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.vault.connections>>['import']['post']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.vault.connections>>['import']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostVaultConnectionsUnifiedApiServiceIdImportKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.vault.connections>>['import']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.vault.connections>>['import']['post']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.vault.connections>>['import']['post']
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
              ReturnType<ReturnType<typeof client.vault.connections>>['import']['post']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.vault.connections>>['import']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.vault
          .connections(params)(params2)
          .import.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostVaultConnectionsUnifiedApiServiceIdTokenKey() {
  return ['vault', '/vault/connections/{unified_api}/{service_id}/token', 'POST'] as const
}

export function usePostVaultConnectionsUnifiedApiServiceIdToken<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.vault.connections>>['token']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.vault.connections>[0],
  params2: Parameters<ReturnType<typeof client.vault.connections>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.vault.connections>>['token']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.vault.connections>>['token']['post']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.vault.connections>>['token']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostVaultConnectionsUnifiedApiServiceIdTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.vault.connections>>['token']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.vault.connections>>['token']['post']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.vault.connections>>['token']['post']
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
              ReturnType<ReturnType<typeof client.vault.connections>>['token']['post']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.vault.connections>>['token']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.vault
          .connections(params)(params2)
          .token.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetVaultConnectionsUnifiedApiServiceIdResourceConfigKey(
  params: Parameters<typeof client.vault.connections>[0],
  params2: Parameters<ReturnType<typeof client.vault.connections>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.vault.connections>>>[0],
) {
  return [
    'vault',
    '/vault/connections/{unified_api}/{service_id}/{resource}/config',
    params,
    params2,
    params3,
  ] as const
}

export function useGetVaultConnectionsUnifiedApiServiceIdResourceConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.vault.connections>>>['config']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.vault.connections>[0],
  params2: Parameters<ReturnType<typeof client.vault.connections>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.vault.connections>>>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.vault.connections>>>['config']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.vault.connections>>>['config']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVaultConnectionsUnifiedApiServiceIdResourceConfigKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.vault.connections>>>['config']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.vault
          .connections(params)(params2)(params3)
          .config.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetVaultConnectionsUnifiedApiServiceIdResourceConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.vault.connections>>>['config']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.vault.connections>[0],
  params2: Parameters<ReturnType<typeof client.vault.connections>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.vault.connections>>>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.vault.connections>>>['config']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.vault.connections>>>['config']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVaultConnectionsUnifiedApiServiceIdResourceConfigKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.vault.connections>>>['config']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.vault
          .connections(params)(params2)(params3)
          .config.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchVaultConnectionsUnifiedApiServiceIdResourceConfigKey() {
  return [
    'vault',
    '/vault/connections/{unified_api}/{service_id}/{resource}/config',
    'PATCH',
  ] as const
}

export function usePatchVaultConnectionsUnifiedApiServiceIdResourceConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.vault.connections>>>['config']['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.vault.connections>[0],
  params2: Parameters<ReturnType<typeof client.vault.connections>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.vault.connections>>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.vault.connections>>>['config']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.vault.connections>>>['config']['patch']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.vault.connections>>>['config']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchVaultConnectionsUnifiedApiServiceIdResourceConfigKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.vault.connections>>>['config']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.vault.connections>>>['config']['patch']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.vault.connections>>>['config']['patch']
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
              ReturnType<ReturnType<ReturnType<typeof client.vault.connections>>>['config']['patch']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.vault.connections>>>['config']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.vault
          .connections(params)(params2)(params3)
          .config.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetVaultConsumersKey(options: Parameters<typeof client.vault.consumers.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['vault', '/vault/consumers', keyArgs] as const
}

export function useGetVaultConsumers<
  TError = Exclude<Awaited<ReturnType<typeof client.vault.consumers.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.vault.consumers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.vault.consumers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVaultConsumersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.vault.consumers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.vault.consumers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetVaultConsumers<
  TError = Exclude<Awaited<ReturnType<typeof client.vault.consumers.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.vault.consumers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.vault.consumers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVaultConsumersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.vault.consumers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.vault.consumers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostVaultConsumersKey() {
  return ['vault', '/vault/consumers', 'POST'] as const
}

export function usePostVaultConsumers<
  TError = Exclude<Awaited<ReturnType<typeof client.vault.consumers.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.vault.consumers.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.vault.consumers.post>[0]
      options: Parameters<typeof client.vault.consumers.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostVaultConsumersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.vault.consumers.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.vault.consumers.post>[0]
        options: Parameters<typeof client.vault.consumers.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.vault.consumers.post>[0]
            options: Parameters<typeof client.vault.consumers.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.vault.consumers.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetVaultConsumersConsumerIdKey(
  params: Parameters<typeof client.vault.consumers>[0],
) {
  return ['vault', '/vault/consumers/{consumer_id}', params] as const
}

export function useGetVaultConsumersConsumerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.vault.consumers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.vault.consumers>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.vault.consumers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.vault.consumers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVaultConsumersConsumerIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.vault.consumers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.vault.consumers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetVaultConsumersConsumerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.vault.consumers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.vault.consumers>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.vault.consumers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.vault.consumers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVaultConsumersConsumerIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.vault.consumers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.vault.consumers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteVaultConsumersConsumerIdKey() {
  return ['vault', '/vault/consumers/{consumer_id}', 'DELETE'] as const
}

export function useDeleteVaultConsumersConsumerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.vault.consumers>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.vault.consumers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.vault.consumers>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.vault.consumers>['delete']>[0]
        options: Parameters<ReturnType<typeof client.vault.consumers>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteVaultConsumersConsumerIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.vault.consumers>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.vault.consumers>['delete']>[0]
        options: Parameters<ReturnType<typeof client.vault.consumers>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.vault.consumers>['delete']>[0]
            options: Parameters<ReturnType<typeof client.vault.consumers>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.vault.consumers(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchVaultConsumersConsumerIdKey() {
  return ['vault', '/vault/consumers/{consumer_id}', 'PATCH'] as const
}

export function usePatchVaultConsumersConsumerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.vault.consumers>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.vault.consumers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.vault.consumers>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.vault.consumers>['patch']>[0]
        options: Parameters<ReturnType<typeof client.vault.consumers>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchVaultConsumersConsumerIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.vault.consumers>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.vault.consumers>['patch']>[0]
        options: Parameters<ReturnType<typeof client.vault.consumers>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.vault.consumers>['patch']>[0]
            options: Parameters<ReturnType<typeof client.vault.consumers>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.vault.consumers(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetVaultConsumersConsumerIdStatsKey(
  params: Parameters<typeof client.vault.consumers>[0],
  options: Parameters<ReturnType<typeof client.vault.consumers>['stats']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['vault', '/vault/consumers/{consumer_id}/stats', params, keyArgs] as const
}

export function useGetVaultConsumersConsumerIdStats<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.vault.consumers>['stats']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.vault.consumers>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.vault.consumers>['stats']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.vault.consumers>['stats']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVaultConsumersConsumerIdStatsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.vault.consumers>['stats']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.vault.consumers(params).stats.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetVaultConsumersConsumerIdStats<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.vault.consumers>['stats']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.vault.consumers>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.vault.consumers>['stats']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.vault.consumers>['stats']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVaultConsumersConsumerIdStatsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.vault.consumers>['stats']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.vault.consumers(params).stats.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetVaultLogsKey(options: Parameters<typeof client.vault.logs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['vault', '/vault/logs', keyArgs] as const
}

export function useGetVaultLogs<
  TError = Exclude<Awaited<ReturnType<typeof client.vault.logs.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.vault.logs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.vault.logs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVaultLogsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.vault.logs.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.vault.logs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetVaultLogs<
  TError = Exclude<Awaited<ReturnType<typeof client.vault.logs.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.vault.logs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.vault.logs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVaultLogsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.vault.logs.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.vault.logs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetVaultRevokeServiceIdApplicationIdKey(
  params: Parameters<typeof client.vault.revoke>[0],
  params2: Parameters<ReturnType<typeof client.vault.revoke>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.vault.revoke>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['vault', '/vault/revoke/{service_id}/{application_id}', params, params2, keyArgs] as const
}

export function useGetVaultRevokeServiceIdApplicationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.vault.revoke>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.vault.revoke>[0],
  params2: Parameters<ReturnType<typeof client.vault.revoke>>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.vault.revoke>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<ReturnType<typeof client.vault.revoke>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVaultRevokeServiceIdApplicationIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.vault.revoke>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.vault.revoke(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetVaultRevokeServiceIdApplicationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.vault.revoke>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.vault.revoke>[0],
  params2: Parameters<ReturnType<typeof client.vault.revoke>>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.vault.revoke>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<ReturnType<typeof client.vault.revoke>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVaultRevokeServiceIdApplicationIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.vault.revoke>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.vault.revoke(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostVaultSessionsKey() {
  return ['vault', '/vault/sessions', 'POST'] as const
}

export function usePostVaultSessions<
  TError = Exclude<Awaited<ReturnType<typeof client.vault.sessions.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.vault.sessions.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.vault.sessions.post>[0]
      options: Parameters<typeof client.vault.sessions.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostVaultSessionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.vault.sessions.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.vault.sessions.post>[0]
        options: Parameters<typeof client.vault.sessions.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.vault.sessions.post>[0]
            options: Parameters<typeof client.vault.sessions.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.vault.sessions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
