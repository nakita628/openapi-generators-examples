import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getChannelKey() {
  return ['channel'] as const
}

export function getConnKey() {
  return ['conn'] as const
}

export function getConnzKey() {
  return ['connz'] as const
}

export function getConversationKey() {
  return ['conversation'] as const
}

export function getConversationsKey() {
  return ['conversations'] as const
}

export function getDocsKey() {
  return ['docs'] as const
}

export function getHealthKey() {
  return ['health'] as const
}

export function getManagerKey() {
  return ['manager'] as const
}

export function getMessageKey() {
  return ['message'] as const
}

export function getMessagesKey() {
  return ['messages'] as const
}

export function getMigrateKey() {
  return ['migrate'] as const
}

export function getRouteKey() {
  return ['route'] as const
}

export function getTagKey() {
  return ['tag'] as const
}

export function getTagsKey() {
  return ['tags'] as const
}

export function getTmpchannelKey() {
  return ['tmpchannel'] as const
}

export function getUserKey() {
  return ['user'] as const
}

export function getVarzKey() {
  return ['varz'] as const
}

export function getGetHealthKey() {
  return ['health', '/health'] as const
}

export function useGetHealth<
  TError = Exclude<Awaited<ReturnType<typeof client.health.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.health.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetHealthKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.health.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetHealth<
  TError = Exclude<Awaited<ReturnType<typeof client.health.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.health.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetHealthKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.health.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMigrateResultKey() {
  return ['migrate', '/migrate/result'] as const
}

export function useGetMigrateResult<
  TError = Exclude<Awaited<ReturnType<typeof client.migrate.result.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.migrate.result.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.migrate.result.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetMigrateResultKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.migrate.result.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.migrate.result.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMigrateResult<
  TError = Exclude<Awaited<ReturnType<typeof client.migrate.result.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.migrate.result.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.migrate.result.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetMigrateResultKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.migrate.result.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.migrate.result.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDocsKey() {
  return ['docs', '/docs'] as const
}

export function useGetDocs<
  TError = Exclude<Awaited<ReturnType<typeof client.docs.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.docs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.docs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey = enabled !== false ? (customKey === undefined ? getGetDocsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.docs.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.docs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDocs<
  TError = Exclude<Awaited<ReturnType<typeof client.docs.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.docs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.docs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey = enabled !== false ? (customKey === undefined ? getGetDocsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.docs.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.docs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDocsOpenapiJsonKey() {
  return ['docs', '/docs/openapi.json'] as const
}

export function useGetDocsOpenapiJson<
  TError = Exclude<Awaited<ReturnType<(typeof client.docs)['openapi.json']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.docs)['openapi.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.docs)['openapi.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetDocsOpenapiJsonKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.docs)['openapi.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.docs['openapi.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDocsOpenapiJson<
  TError = Exclude<Awaited<ReturnType<(typeof client.docs)['openapi.json']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.docs)['openapi.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.docs)['openapi.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetDocsOpenapiJsonKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.docs)['openapi.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.docs['openapi.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDocsHealthKey() {
  return ['docs', '/docs/health'] as const
}

export function useGetDocsHealth<
  TError = Exclude<Awaited<ReturnType<typeof client.docs.health.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.docs.health.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.docs.health.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetDocsHealthKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.docs.health.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.docs.health.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDocsHealth<
  TError = Exclude<Awaited<ReturnType<typeof client.docs.health.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.docs.health.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.docs.health.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetDocsHealthKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.docs.health.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.docs.health.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetRouteKey(options?: Parameters<typeof client.route.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['route', '/route', keyArgs] as const
}

export function useGetRoute<
  TError = Exclude<Awaited<ReturnType<typeof client.route.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.route.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.route.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetRouteKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.route.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.route.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRoute<
  TError = Exclude<Awaited<ReturnType<typeof client.route.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.route.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.route.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetRouteKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.route.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.route.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostRouteBatchKey() {
  return ['route', '/route/batch', 'POST'] as const
}

export function usePostRouteBatch<
  TError = Exclude<Awaited<ReturnType<typeof client.route.batch.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.route.batch.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.route.batch.post>[0]
      options?: Parameters<typeof client.route.batch.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRouteBatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.route.batch.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.route.batch.post>[0]
        options?: Parameters<typeof client.route.batch.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.route.batch.post>[0]
            options?: Parameters<typeof client.route.batch.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.route.batch.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUserTokenKey() {
  return ['user', '/user/token', 'POST'] as const
}

export function usePostUserToken<
  TError = Exclude<Awaited<ReturnType<typeof client.user.token.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.user.token.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.user.token.post>[0]
      options?: Parameters<typeof client.user.token.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUserTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.user.token.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.user.token.post>[0]
        options?: Parameters<typeof client.user.token.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.user.token.post>[0]
            options?: Parameters<typeof client.user.token.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.user.token.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUserDeviceQuitKey() {
  return ['user', '/user/device_quit', 'POST'] as const
}

export function usePostUserDeviceQuit<
  TError = Exclude<Awaited<ReturnType<typeof client.user.device_quit.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.user.device_quit.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.user.device_quit.post>[0]
      options?: Parameters<typeof client.user.device_quit.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUserDeviceQuitKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.user.device_quit.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.user.device_quit.post>[0]
        options?: Parameters<typeof client.user.device_quit.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.user.device_quit.post>[0]
            options?: Parameters<typeof client.user.device_quit.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.user.device_quit.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUserOnlinestatusKey() {
  return ['user', '/user/onlinestatus', 'POST'] as const
}

export function usePostUserOnlinestatus<
  TError = Exclude<Awaited<ReturnType<typeof client.user.onlinestatus.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.user.onlinestatus.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.user.onlinestatus.post>[0]
      options?: Parameters<typeof client.user.onlinestatus.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUserOnlinestatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.user.onlinestatus.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.user.onlinestatus.post>[0]
        options?: Parameters<typeof client.user.onlinestatus.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.user.onlinestatus.post>[0]
            options?: Parameters<typeof client.user.onlinestatus.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.user.onlinestatus.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUserSystemuidsKey() {
  return ['user', '/user/systemuids'] as const
}

export function useGetUserSystemuids<
  TError = Exclude<Awaited<ReturnType<typeof client.user.systemuids.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.user.systemuids.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.user.systemuids.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetUserSystemuidsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.user.systemuids.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.user.systemuids.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserSystemuids<
  TError = Exclude<Awaited<ReturnType<typeof client.user.systemuids.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.user.systemuids.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.user.systemuids.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetUserSystemuidsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.user.systemuids.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.user.systemuids.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostUserSystemuidsAddKey() {
  return ['user', '/user/systemuids_add', 'POST'] as const
}

export function usePostUserSystemuidsAdd<
  TError = Exclude<Awaited<ReturnType<typeof client.user.systemuids_add.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.user.systemuids_add.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.user.systemuids_add.post>[0]
      options?: Parameters<typeof client.user.systemuids_add.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUserSystemuidsAddKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.user.systemuids_add.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.user.systemuids_add.post>[0]
        options?: Parameters<typeof client.user.systemuids_add.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.user.systemuids_add.post>[0]
            options?: Parameters<typeof client.user.systemuids_add.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.user.systemuids_add.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUserSystemuidsRemoveKey() {
  return ['user', '/user/systemuids_remove', 'POST'] as const
}

export function usePostUserSystemuidsRemove<
  TError = Exclude<Awaited<ReturnType<typeof client.user.systemuids_remove.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.user.systemuids_remove.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.user.systemuids_remove.post>[0]
      options?: Parameters<typeof client.user.systemuids_remove.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUserSystemuidsRemoveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.user.systemuids_remove.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.user.systemuids_remove.post>[0]
        options?: Parameters<typeof client.user.systemuids_remove.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.user.systemuids_remove.post>[0]
            options?: Parameters<typeof client.user.systemuids_remove.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.user.systemuids_remove.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUserSystemuidsAddToCacheKey() {
  return ['user', '/user/systemuids_add_to_cache', 'POST'] as const
}

export function usePostUserSystemuidsAddToCache<
  TError = Exclude<
    Awaited<ReturnType<typeof client.user.systemuids_add_to_cache.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.user.systemuids_add_to_cache.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.user.systemuids_add_to_cache.post>[0]
      options?: Parameters<typeof client.user.systemuids_add_to_cache.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUserSystemuidsAddToCacheKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.user.systemuids_add_to_cache.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.user.systemuids_add_to_cache.post>[0]
        options?: Parameters<typeof client.user.systemuids_add_to_cache.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.user.systemuids_add_to_cache.post>[0]
            options?: Parameters<typeof client.user.systemuids_add_to_cache.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.user.systemuids_add_to_cache.post(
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

export function getPostUserSystemuidsRemoveFromCacheKey() {
  return ['user', '/user/systemuids_remove_from_cache', 'POST'] as const
}

export function usePostUserSystemuidsRemoveFromCache<
  TError = Exclude<
    Awaited<ReturnType<typeof client.user.systemuids_remove_from_cache.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.user.systemuids_remove_from_cache.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.user.systemuids_remove_from_cache.post>[0]
      options?: Parameters<typeof client.user.systemuids_remove_from_cache.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUserSystemuidsRemoveFromCacheKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.user.systemuids_remove_from_cache.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.user.systemuids_remove_from_cache.post>[0]
        options?: Parameters<typeof client.user.systemuids_remove_from_cache.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.user.systemuids_remove_from_cache.post>[0]
            options?: Parameters<typeof client.user.systemuids_remove_from_cache.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.user.systemuids_remove_from_cache.post(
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

export function getPostUserUpdatePluginNoKey() {
  return ['user', '/user/update_plugin_no', 'POST'] as const
}

export function usePostUserUpdatePluginNo<
  TError = Exclude<Awaited<ReturnType<typeof client.user.update_plugin_no.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.user.update_plugin_no.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.user.update_plugin_no.post>[0]
      options?: Parameters<typeof client.user.update_plugin_no.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUserUpdatePluginNoKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.user.update_plugin_no.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.user.update_plugin_no.post>[0]
        options?: Parameters<typeof client.user.update_plugin_no.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.user.update_plugin_no.post>[0]
            options?: Parameters<typeof client.user.update_plugin_no.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.user.update_plugin_no.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostConnRemoveKey() {
  return ['conn', '/conn/remove', 'POST'] as const
}

export function usePostConnRemove<
  TError = Exclude<Awaited<ReturnType<typeof client.conn.remove.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.conn.remove.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.conn.remove.post>[0]
      options?: Parameters<typeof client.conn.remove.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostConnRemoveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.conn.remove.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.conn.remove.post>[0]
        options?: Parameters<typeof client.conn.remove.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.conn.remove.post>[0]
            options?: Parameters<typeof client.conn.remove.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.conn.remove.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostConnKickKey() {
  return ['conn', '/conn/kick', 'POST'] as const
}

export function usePostConnKick<
  TError = Exclude<Awaited<ReturnType<typeof client.conn.kick.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.conn.kick.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.conn.kick.post>[0]
      options?: Parameters<typeof client.conn.kick.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostConnKickKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.conn.kick.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.conn.kick.post>[0]
        options?: Parameters<typeof client.conn.kick.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.conn.kick.post>[0]
            options?: Parameters<typeof client.conn.kick.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.conn.kick.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostChannelKey() {
  return ['channel', '/channel', 'POST'] as const
}

export function usePostChannel<
  TError = Exclude<Awaited<ReturnType<typeof client.channel.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.channel.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.channel.post>[0]
      options?: Parameters<typeof client.channel.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostChannelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.channel.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.channel.post>[0]
        options?: Parameters<typeof client.channel.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.channel.post>[0]
            options?: Parameters<typeof client.channel.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.channel.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostChannelInfoKey() {
  return ['channel', '/channel/info', 'POST'] as const
}

export function usePostChannelInfo<
  TError = Exclude<Awaited<ReturnType<typeof client.channel.info.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.channel.info.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.channel.info.post>[0]
      options?: Parameters<typeof client.channel.info.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostChannelInfoKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.channel.info.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.channel.info.post>[0]
        options?: Parameters<typeof client.channel.info.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.channel.info.post>[0]
            options?: Parameters<typeof client.channel.info.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.channel.info.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostChannelDeleteKey() {
  return ['channel', '/channel/delete', 'POST'] as const
}

export function usePostChannelDelete<
  TError = Exclude<Awaited<ReturnType<typeof client.channel.delete.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.channel.delete.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.channel.delete.post>[0]
      options?: Parameters<typeof client.channel.delete.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostChannelDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.channel.delete.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.channel.delete.post>[0]
        options?: Parameters<typeof client.channel.delete.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.channel.delete.post>[0]
            options?: Parameters<typeof client.channel.delete.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.channel.delete.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostChannelSubscriberAddKey() {
  return ['channel', '/channel/subscriber_add', 'POST'] as const
}

export function usePostChannelSubscriberAdd<
  TError = Exclude<Awaited<ReturnType<typeof client.channel.subscriber_add.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.channel.subscriber_add.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.channel.subscriber_add.post>[0]
      options?: Parameters<typeof client.channel.subscriber_add.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostChannelSubscriberAddKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.channel.subscriber_add.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.channel.subscriber_add.post>[0]
        options?: Parameters<typeof client.channel.subscriber_add.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.channel.subscriber_add.post>[0]
            options?: Parameters<typeof client.channel.subscriber_add.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.channel.subscriber_add.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostChannelSubscriberRemoveKey() {
  return ['channel', '/channel/subscriber_remove', 'POST'] as const
}

export function usePostChannelSubscriberRemove<
  TError = Exclude<
    Awaited<ReturnType<typeof client.channel.subscriber_remove.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.channel.subscriber_remove.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.channel.subscriber_remove.post>[0]
      options?: Parameters<typeof client.channel.subscriber_remove.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostChannelSubscriberRemoveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.channel.subscriber_remove.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.channel.subscriber_remove.post>[0]
        options?: Parameters<typeof client.channel.subscriber_remove.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.channel.subscriber_remove.post>[0]
            options?: Parameters<typeof client.channel.subscriber_remove.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.channel.subscriber_remove.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostChannelSubscriberRemoveAllKey() {
  return ['channel', '/channel/subscriber_remove_all', 'POST'] as const
}

export function usePostChannelSubscriberRemoveAll<
  TError = Exclude<
    Awaited<ReturnType<typeof client.channel.subscriber_remove_all.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.channel.subscriber_remove_all.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.channel.subscriber_remove_all.post>[0]
      options?: Parameters<typeof client.channel.subscriber_remove_all.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostChannelSubscriberRemoveAllKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.channel.subscriber_remove_all.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.channel.subscriber_remove_all.post>[0]
        options?: Parameters<typeof client.channel.subscriber_remove_all.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.channel.subscriber_remove_all.post>[0]
            options?: Parameters<typeof client.channel.subscriber_remove_all.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.channel.subscriber_remove_all.post(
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

export function getPostTmpchannelSubscriberSetKey() {
  return ['tmpchannel', '/tmpchannel/subscriber_set', 'POST'] as const
}

export function usePostTmpchannelSubscriberSet<
  TError = Exclude<
    Awaited<ReturnType<typeof client.tmpchannel.subscriber_set.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.tmpchannel.subscriber_set.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.tmpchannel.subscriber_set.post>[0]
      options?: Parameters<typeof client.tmpchannel.subscriber_set.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTmpchannelSubscriberSetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.tmpchannel.subscriber_set.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.tmpchannel.subscriber_set.post>[0]
        options?: Parameters<typeof client.tmpchannel.subscriber_set.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.tmpchannel.subscriber_set.post>[0]
            options?: Parameters<typeof client.tmpchannel.subscriber_set.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.tmpchannel.subscriber_set.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMessageSendKey() {
  return ['message', '/message/send', 'POST'] as const
}

export function usePostMessageSend<
  TError = Exclude<Awaited<ReturnType<typeof client.message.send.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.message.send.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.message.send.post>[0]
      options?: Parameters<typeof client.message.send.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMessageSendKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.message.send.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.message.send.post>[0]
        options?: Parameters<typeof client.message.send.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.message.send.post>[0]
            options?: Parameters<typeof client.message.send.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.message.send.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMessageSendbatchKey() {
  return ['message', '/message/sendbatch', 'POST'] as const
}

export function usePostMessageSendbatch<
  TError = Exclude<Awaited<ReturnType<typeof client.message.sendbatch.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.message.sendbatch.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.message.sendbatch.post>[0]
      options?: Parameters<typeof client.message.sendbatch.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMessageSendbatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.message.sendbatch.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.message.sendbatch.post>[0]
        options?: Parameters<typeof client.message.sendbatch.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.message.sendbatch.post>[0]
            options?: Parameters<typeof client.message.sendbatch.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.message.sendbatch.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMessageSyncKey() {
  return ['message', '/message/sync', 'POST'] as const
}

export function usePostMessageSync<
  TError = Exclude<Awaited<ReturnType<typeof client.message.sync.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.message.sync.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.message.sync.post>[0]
      options?: Parameters<typeof client.message.sync.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMessageSyncKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.message.sync.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.message.sync.post>[0]
        options?: Parameters<typeof client.message.sync.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.message.sync.post>[0]
            options?: Parameters<typeof client.message.sync.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.message.sync.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMessageSyncackKey() {
  return ['message', '/message/syncack', 'POST'] as const
}

export function usePostMessageSyncack<
  TError = Exclude<Awaited<ReturnType<typeof client.message.syncack.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.message.syncack.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.message.syncack.post>[0]
      options?: Parameters<typeof client.message.syncack.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMessageSyncackKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.message.syncack.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.message.syncack.post>[0]
        options?: Parameters<typeof client.message.syncack.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.message.syncack.post>[0]
            options?: Parameters<typeof client.message.syncack.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.message.syncack.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMessagesKey() {
  return ['messages', '/messages', 'POST'] as const
}

export function usePostMessages<
  TError = Exclude<Awaited<ReturnType<typeof client.messages.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.messages.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.messages.post>[0]
      options?: Parameters<typeof client.messages.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMessagesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.messages.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.messages.post>[0]
        options?: Parameters<typeof client.messages.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.messages.post>[0]
            options?: Parameters<typeof client.messages.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.messages.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMessageKey() {
  return ['message', '/message', 'POST'] as const
}

export function usePostMessage<
  TError = Exclude<Awaited<ReturnType<typeof client.message.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.message.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.message.post>[0]
      options?: Parameters<typeof client.message.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMessageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.message.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.message.post>[0]
        options?: Parameters<typeof client.message.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.message.post>[0]
            options?: Parameters<typeof client.message.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.message.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMessageEventKey() {
  return ['message', '/message/event', 'POST'] as const
}

export function usePostMessageEvent<
  TError = Exclude<Awaited<ReturnType<typeof client.message.event.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.message.event.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.message.event.post>[0]
      options?: Parameters<typeof client.message.event.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMessageEventKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.message.event.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.message.event.post>[0]
        options?: Parameters<typeof client.message.event.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.message.event.post>[0]
            options?: Parameters<typeof client.message.event.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.message.event.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMessageEventsyncKey() {
  return ['message', '/message/eventsync', 'POST'] as const
}

export function usePostMessageEventsync<
  TError = Exclude<Awaited<ReturnType<typeof client.message.eventsync.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.message.eventsync.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.message.eventsync.post>[0]
      options?: Parameters<typeof client.message.eventsync.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMessageEventsyncKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.message.eventsync.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.message.eventsync.post>[0]
        options?: Parameters<typeof client.message.eventsync.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.message.eventsync.post>[0]
            options?: Parameters<typeof client.message.eventsync.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.message.eventsync.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostChannelMessagesyncKey() {
  return ['channel', '/channel/messagesync', 'POST'] as const
}

export function usePostChannelMessagesync<
  TError = Exclude<Awaited<ReturnType<typeof client.channel.messagesync.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.channel.messagesync.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.channel.messagesync.post>[0]
      options?: Parameters<typeof client.channel.messagesync.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostChannelMessagesyncKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.channel.messagesync.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.channel.messagesync.post>[0]
        options?: Parameters<typeof client.channel.messagesync.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.channel.messagesync.post>[0]
            options?: Parameters<typeof client.channel.messagesync.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.channel.messagesync.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetChannelMaxMessageSeqKey(
  options: Parameters<typeof client.channel.max_message_seq.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['channel', '/channel/max_message_seq', keyArgs] as const
}

export function useGetChannelMaxMessageSeq<
  TError = Exclude<Awaited<ReturnType<typeof client.channel.max_message_seq.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.channel.max_message_seq.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.channel.max_message_seq.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetChannelMaxMessageSeqKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.channel.max_message_seq.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.channel.max_message_seq.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetChannelMaxMessageSeq<
  TError = Exclude<Awaited<ReturnType<typeof client.channel.max_message_seq.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.channel.max_message_seq.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.channel.max_message_seq.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetChannelMaxMessageSeqKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.channel.max_message_seq.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.channel.max_message_seq.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetChannelLastMessageKey(
  options: Parameters<typeof client.channel.last_message.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['channel', '/channel/last_message', keyArgs] as const
}

export function useGetChannelLastMessage<
  TError = Exclude<Awaited<ReturnType<typeof client.channel.last_message.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.channel.last_message.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.channel.last_message.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetChannelLastMessageKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.channel.last_message.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.channel.last_message.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetChannelLastMessage<
  TError = Exclude<Awaited<ReturnType<typeof client.channel.last_message.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.channel.last_message.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.channel.last_message.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetChannelLastMessageKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.channel.last_message.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.channel.last_message.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostConversationsClearUnreadKey() {
  return ['conversations', '/conversations/clearUnread', 'POST'] as const
}

export function usePostConversationsClearUnread<
  TError = Exclude<
    Awaited<ReturnType<typeof client.conversations.clearUnread.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.conversations.clearUnread.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.conversations.clearUnread.post>[0]
      options?: Parameters<typeof client.conversations.clearUnread.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostConversationsClearUnreadKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.conversations.clearUnread.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.conversations.clearUnread.post>[0]
        options?: Parameters<typeof client.conversations.clearUnread.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.conversations.clearUnread.post>[0]
            options?: Parameters<typeof client.conversations.clearUnread.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.conversations.clearUnread.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostConversationsSetUnreadKey() {
  return ['conversations', '/conversations/setUnread', 'POST'] as const
}

export function usePostConversationsSetUnread<
  TError = Exclude<Awaited<ReturnType<typeof client.conversations.setUnread.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.conversations.setUnread.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.conversations.setUnread.post>[0]
      options?: Parameters<typeof client.conversations.setUnread.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostConversationsSetUnreadKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.conversations.setUnread.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.conversations.setUnread.post>[0]
        options?: Parameters<typeof client.conversations.setUnread.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.conversations.setUnread.post>[0]
            options?: Parameters<typeof client.conversations.setUnread.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.conversations.setUnread.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostConversationsDeleteKey() {
  return ['conversations', '/conversations/delete', 'POST'] as const
}

export function usePostConversationsDelete<
  TError = Exclude<Awaited<ReturnType<typeof client.conversations.delete.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.conversations.delete.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.conversations.delete.post>[0]
      options?: Parameters<typeof client.conversations.delete.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostConversationsDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.conversations.delete.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.conversations.delete.post>[0]
        options?: Parameters<typeof client.conversations.delete.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.conversations.delete.post>[0]
            options?: Parameters<typeof client.conversations.delete.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.conversations.delete.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostConversationListKey() {
  return ['conversation', '/conversation/list', 'POST'] as const
}

export function usePostConversationList<
  TError = Exclude<Awaited<ReturnType<typeof client.conversation.list.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.conversation.list.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.conversation.list.post>[0]
      options?: Parameters<typeof client.conversation.list.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostConversationListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.conversation.list.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.conversation.list.post>[0]
        options?: Parameters<typeof client.conversation.list.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.conversation.list.post>[0]
            options?: Parameters<typeof client.conversation.list.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.conversation.list.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostConversationSyncKey() {
  return ['conversation', '/conversation/sync', 'POST'] as const
}

export function usePostConversationSync<
  TError = Exclude<Awaited<ReturnType<typeof client.conversation.sync.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.conversation.sync.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.conversation.sync.post>[0]
      options?: Parameters<typeof client.conversation.sync.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostConversationSyncKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.conversation.sync.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.conversation.sync.post>[0]
        options?: Parameters<typeof client.conversation.sync.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.conversation.sync.post>[0]
            options?: Parameters<typeof client.conversation.sync.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.conversation.sync.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostConversationsActivateKey() {
  return ['conversations', '/conversations/activate', 'POST'] as const
}

export function usePostConversationsActivate<
  TError = Exclude<Awaited<ReturnType<typeof client.conversations.activate.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.conversations.activate.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.conversations.activate.post>[0]
      options?: Parameters<typeof client.conversations.activate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostConversationsActivateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.conversations.activate.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.conversations.activate.post>[0]
        options?: Parameters<typeof client.conversations.activate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.conversations.activate.post>[0]
            options?: Parameters<typeof client.conversations.activate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.conversations.activate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetConnzKey(options?: Parameters<typeof client.connz.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['connz', '/connz', keyArgs] as const
}

export function useGetConnz<
  TError = Exclude<Awaited<ReturnType<typeof client.connz.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.connz.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.connz.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetConnzKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.connz.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.connz.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetConnz<
  TError = Exclude<Awaited<ReturnType<typeof client.connz.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.connz.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.connz.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetConnzKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.connz.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.connz.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetVarzKey(options?: Parameters<typeof client.varz.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['varz', '/varz', keyArgs] as const
}

export function useGetVarz<
  TError = Exclude<Awaited<ReturnType<typeof client.varz.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.varz.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.varz.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetVarzKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.varz.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.varz.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetVarz<
  TError = Exclude<Awaited<ReturnType<typeof client.varz.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.varz.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.varz.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetVarzKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.varz.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.varz.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostChannelBlacklistAddKey() {
  return ['channel', '/channel/blacklist_add', 'POST'] as const
}

export function usePostChannelBlacklistAdd<
  TError = Exclude<Awaited<ReturnType<typeof client.channel.blacklist_add.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.channel.blacklist_add.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.channel.blacklist_add.post>[0]
      options?: Parameters<typeof client.channel.blacklist_add.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostChannelBlacklistAddKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.channel.blacklist_add.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.channel.blacklist_add.post>[0]
        options?: Parameters<typeof client.channel.blacklist_add.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.channel.blacklist_add.post>[0]
            options?: Parameters<typeof client.channel.blacklist_add.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.channel.blacklist_add.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostChannelBlacklistSetKey() {
  return ['channel', '/channel/blacklist_set', 'POST'] as const
}

export function usePostChannelBlacklistSet<
  TError = Exclude<Awaited<ReturnType<typeof client.channel.blacklist_set.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.channel.blacklist_set.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.channel.blacklist_set.post>[0]
      options?: Parameters<typeof client.channel.blacklist_set.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostChannelBlacklistSetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.channel.blacklist_set.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.channel.blacklist_set.post>[0]
        options?: Parameters<typeof client.channel.blacklist_set.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.channel.blacklist_set.post>[0]
            options?: Parameters<typeof client.channel.blacklist_set.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.channel.blacklist_set.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostChannelBlacklistRemoveKey() {
  return ['channel', '/channel/blacklist_remove', 'POST'] as const
}

export function usePostChannelBlacklistRemove<
  TError = Exclude<Awaited<ReturnType<typeof client.channel.blacklist_remove.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.channel.blacklist_remove.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.channel.blacklist_remove.post>[0]
      options?: Parameters<typeof client.channel.blacklist_remove.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostChannelBlacklistRemoveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.channel.blacklist_remove.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.channel.blacklist_remove.post>[0]
        options?: Parameters<typeof client.channel.blacklist_remove.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.channel.blacklist_remove.post>[0]
            options?: Parameters<typeof client.channel.blacklist_remove.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.channel.blacklist_remove.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostChannelBlacklistRemoveAllKey() {
  return ['channel', '/channel/blacklist_remove_all', 'POST'] as const
}

export function usePostChannelBlacklistRemoveAll<
  TError = Exclude<
    Awaited<ReturnType<typeof client.channel.blacklist_remove_all.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.channel.blacklist_remove_all.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.channel.blacklist_remove_all.post>[0]
      options?: Parameters<typeof client.channel.blacklist_remove_all.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostChannelBlacklistRemoveAllKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.channel.blacklist_remove_all.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.channel.blacklist_remove_all.post>[0]
        options?: Parameters<typeof client.channel.blacklist_remove_all.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.channel.blacklist_remove_all.post>[0]
            options?: Parameters<typeof client.channel.blacklist_remove_all.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.channel.blacklist_remove_all.post(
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

export function getPostChannelWhitelistAddKey() {
  return ['channel', '/channel/whitelist_add', 'POST'] as const
}

export function usePostChannelWhitelistAdd<
  TError = Exclude<Awaited<ReturnType<typeof client.channel.whitelist_add.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.channel.whitelist_add.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.channel.whitelist_add.post>[0]
      options?: Parameters<typeof client.channel.whitelist_add.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostChannelWhitelistAddKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.channel.whitelist_add.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.channel.whitelist_add.post>[0]
        options?: Parameters<typeof client.channel.whitelist_add.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.channel.whitelist_add.post>[0]
            options?: Parameters<typeof client.channel.whitelist_add.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.channel.whitelist_add.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostChannelWhitelistSetKey() {
  return ['channel', '/channel/whitelist_set', 'POST'] as const
}

export function usePostChannelWhitelistSet<
  TError = Exclude<Awaited<ReturnType<typeof client.channel.whitelist_set.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.channel.whitelist_set.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.channel.whitelist_set.post>[0]
      options?: Parameters<typeof client.channel.whitelist_set.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostChannelWhitelistSetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.channel.whitelist_set.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.channel.whitelist_set.post>[0]
        options?: Parameters<typeof client.channel.whitelist_set.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.channel.whitelist_set.post>[0]
            options?: Parameters<typeof client.channel.whitelist_set.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.channel.whitelist_set.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostChannelWhitelistRemoveKey() {
  return ['channel', '/channel/whitelist_remove', 'POST'] as const
}

export function usePostChannelWhitelistRemove<
  TError = Exclude<Awaited<ReturnType<typeof client.channel.whitelist_remove.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.channel.whitelist_remove.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.channel.whitelist_remove.post>[0]
      options?: Parameters<typeof client.channel.whitelist_remove.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostChannelWhitelistRemoveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.channel.whitelist_remove.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.channel.whitelist_remove.post>[0]
        options?: Parameters<typeof client.channel.whitelist_remove.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.channel.whitelist_remove.post>[0]
            options?: Parameters<typeof client.channel.whitelist_remove.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.channel.whitelist_remove.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostChannelWhitelistRemoveAllKey() {
  return ['channel', '/channel/whitelist_remove_all', 'POST'] as const
}

export function usePostChannelWhitelistRemoveAll<
  TError = Exclude<
    Awaited<ReturnType<typeof client.channel.whitelist_remove_all.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.channel.whitelist_remove_all.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.channel.whitelist_remove_all.post>[0]
      options?: Parameters<typeof client.channel.whitelist_remove_all.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostChannelWhitelistRemoveAllKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.channel.whitelist_remove_all.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.channel.whitelist_remove_all.post>[0]
        options?: Parameters<typeof client.channel.whitelist_remove_all.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.channel.whitelist_remove_all.post>[0]
            options?: Parameters<typeof client.channel.whitelist_remove_all.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.channel.whitelist_remove_all.post(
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

export function getGetChannelWhitelistKey(
  options: Parameters<typeof client.channel.whitelist.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['channel', '/channel/whitelist', keyArgs] as const
}

export function useGetChannelWhitelist<
  TError = Exclude<Awaited<ReturnType<typeof client.channel.whitelist.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.channel.whitelist.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.channel.whitelist.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetChannelWhitelistKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.channel.whitelist.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.channel.whitelist.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetChannelWhitelist<
  TError = Exclude<Awaited<ReturnType<typeof client.channel.whitelist.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.channel.whitelist.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.channel.whitelist.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetChannelWhitelistKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.channel.whitelist.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.channel.whitelist.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTagKey(options: Parameters<typeof client.tag.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tag', '/tag', keyArgs] as const
}

export function useGetTag<
  TError = Exclude<Awaited<ReturnType<typeof client.tag.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.tag.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.tag.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetTagKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWR<Extract<Awaited<ReturnType<typeof client.tag.get>>, { error: null }>['data'], TError>(
      swrKey,
      async () => {
        const { data, error } = await client.tag.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTag<
  TError = Exclude<Awaited<ReturnType<typeof client.tag.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.tag.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.tag.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetTagKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.tag.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tag.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTagRemoveKey() {
  return ['tag', '/tag/remove', 'POST'] as const
}

export function usePostTagRemove<
  TError = Exclude<Awaited<ReturnType<typeof client.tag.remove.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.tag.remove.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.tag.remove.post>[0]
      options?: Parameters<typeof client.tag.remove.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTagRemoveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.tag.remove.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.tag.remove.post>[0]
        options?: Parameters<typeof client.tag.remove.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.tag.remove.post>[0]
            options?: Parameters<typeof client.tag.remove.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.tag.remove.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTagsKey() {
  return ['tags', '/tags'] as const
}

export function useGetTags<
  TError = Exclude<Awaited<ReturnType<typeof client.tags.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.tags.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.tags.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey = enabled !== false ? (customKey === undefined ? getGetTagsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.tags.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tags.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTags<
  TError = Exclude<Awaited<ReturnType<typeof client.tags.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.tags.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.tags.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey = enabled !== false ? (customKey === undefined ? getGetTagsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.tags.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tags.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostManagerLoginKey() {
  return ['manager', '/manager/login', 'POST'] as const
}

export function usePostManagerLogin<
  TError = Exclude<Awaited<ReturnType<typeof client.manager.login.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.manager.login.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.manager.login.post>[0]
      options?: Parameters<typeof client.manager.login.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostManagerLoginKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.manager.login.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.manager.login.post>[0]
        options?: Parameters<typeof client.manager.login.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.manager.login.post>[0]
            options?: Parameters<typeof client.manager.login.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.manager.login.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetVarzSettingKey() {
  return ['varz', '/varz/setting'] as const
}

export function useGetVarzSetting<
  TError = Exclude<Awaited<ReturnType<typeof client.varz.setting.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.varz.setting.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.varz.setting.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetVarzSettingKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.varz.setting.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.varz.setting.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetVarzSetting<
  TError = Exclude<Awaited<ReturnType<typeof client.varz.setting.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.varz.setting.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.varz.setting.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetVarzSettingKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.varz.setting.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.varz.setting.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
