import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getAuthorizationsKey() {
  return ['authorizations'] as const
}

export function getBackupKey() {
  return ['backup'] as const
}

export function getBucketsKey() {
  return ['buckets'] as const
}

export function getChecksKey() {
  return ['checks'] as const
}

export function getConfigKey() {
  return ['config'] as const
}

export function getDashboardsKey() {
  return ['dashboards'] as const
}

export function getDbrpsKey() {
  return ['dbrps'] as const
}

export function getDebugKey() {
  return ['debug'] as const
}

export function getDeleteKey() {
  return ['delete'] as const
}

export function getFlagsKey() {
  return ['flags'] as const
}

export function getHealthKey() {
  return ['health'] as const
}

export function getLabelsKey() {
  return ['labels'] as const
}

export function getMeKey() {
  return ['me'] as const
}

export function getMetricsKey() {
  return ['metrics'] as const
}

export function getNotificationEndpointsKey() {
  return ['notificationEndpoints'] as const
}

export function getNotificationRulesKey() {
  return ['notificationRules'] as const
}

export function getOrgsKey() {
  return ['orgs'] as const
}

export function getPingKey() {
  return ['ping'] as const
}

export function getQueryKey() {
  return ['query'] as const
}

export function getReadyKey() {
  return ['ready'] as const
}

export function getRemotesKey() {
  return ['remotes'] as const
}

export function getReplicationsKey() {
  return ['replications'] as const
}

export function getResourcesKey() {
  return ['resources'] as const
}

export function getRestoreKey() {
  return ['restore'] as const
}

export function getScrapersKey() {
  return ['scrapers'] as const
}

export function getSetupKey() {
  return ['setup'] as const
}

export function getSigninKey() {
  return ['signin'] as const
}

export function getSignoutKey() {
  return ['signout'] as const
}

export function getSourcesKey() {
  return ['sources'] as const
}

export function getStacksKey() {
  return ['stacks'] as const
}

export function getTasksKey() {
  return ['tasks'] as const
}

export function getTelegrafKey() {
  return ['telegraf'] as const
}

export function getTelegrafsKey() {
  return ['telegrafs'] as const
}

export function getTemplatesKey() {
  return ['templates'] as const
}

export function getUsersKey() {
  return ['users'] as const
}

export function getVariablesKey() {
  return ['variables'] as const
}

export function getWriteKey() {
  return ['write'] as const
}

export function getPostSigninKey() {
  return ['signin', '/signin', 'POST'] as const
}

export function usePostSignin<
  TError = Exclude<Awaited<ReturnType<typeof client.signin.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.signin.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.signin.post>[0]
      options?: Parameters<typeof client.signin.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSigninKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.signin.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.signin.post>[0]
        options?: Parameters<typeof client.signin.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.signin.post>[0]
            options?: Parameters<typeof client.signin.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.signin.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSignoutKey() {
  return ['signout', '/signout', 'POST'] as const
}

export function usePostSignout<
  TError = Exclude<Awaited<ReturnType<typeof client.signout.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.signout.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.signout.post>[0]
      options?: Parameters<typeof client.signout.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSignoutKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.signout.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.signout.post>[0]
        options?: Parameters<typeof client.signout.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.signout.post>[0]
            options?: Parameters<typeof client.signout.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.signout.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPingKey() {
  return ['ping', '/ping'] as const
}

export function useGetPing<
  TError = Exclude<Awaited<ReturnType<typeof client.ping.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.ping.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.ping.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey = enabled !== false ? (customKey === undefined ? getGetPingKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.ping.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ping.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPing<
  TError = Exclude<Awaited<ReturnType<typeof client.ping.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.ping.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.ping.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey = enabled !== false ? (customKey === undefined ? getGetPingKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.ping.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ping.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getHeadPingKey() {
  return ['ping', '/ping'] as const
}

export function useHeadPing<
  TError = Exclude<Awaited<ReturnType<typeof client.ping.head>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.ping.head>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.ping.head>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey = enabled !== false ? (customKey === undefined ? getHeadPingKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.ping.head>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ping.head(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableHeadPing<
  TError = Exclude<Awaited<ReturnType<typeof client.ping.head>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.ping.head>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.ping.head>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey = enabled !== false ? (customKey === undefined ? getHeadPingKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.ping.head>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ping.head(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetIndexKey() {
  return ['', '/'] as const
}

export function useGetIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey = enabled !== false ? (customKey === undefined ? getGetIndexKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'], TError>(
      swrKey,
      async () => {
        const { data, error } = await client.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey = enabled !== false ? (customKey === undefined ? getGetIndexKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDbrpsKey(options?: Parameters<typeof client.dbrps.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dbrps', '/dbrps', keyArgs] as const
}

export function useGetDbrps<
  TError = Exclude<Awaited<ReturnType<typeof client.dbrps.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.dbrps.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.dbrps.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetDbrpsKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.dbrps.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dbrps.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDbrps<
  TError = Exclude<Awaited<ReturnType<typeof client.dbrps.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.dbrps.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.dbrps.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetDbrpsKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.dbrps.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dbrps.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDbrpsKey() {
  return ['dbrps', '/dbrps', 'POST'] as const
}

export function usePostDbrps<
  TError = Exclude<Awaited<ReturnType<typeof client.dbrps.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.dbrps.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.dbrps.post>[0]
      options?: Parameters<typeof client.dbrps.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDbrpsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.dbrps.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.dbrps.post>[0]
        options?: Parameters<typeof client.dbrps.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.dbrps.post>[0]
            options?: Parameters<typeof client.dbrps.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.dbrps.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDbrpsDbrpIDKey(
  params: Parameters<typeof client.dbrps>[0],
  options?: Parameters<ReturnType<typeof client.dbrps>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dbrps', '/dbrps/{dbrpID}', params, keyArgs] as const
}

export function useGetDbrpsDbrpID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.dbrps>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.dbrps>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.dbrps>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.dbrps>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDbrpsDbrpIDKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.dbrps>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dbrps(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDbrpsDbrpID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.dbrps>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.dbrps>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.dbrps>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.dbrps>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDbrpsDbrpIDKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.dbrps>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dbrps(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteDbrpsDbrpIDKey() {
  return ['dbrps', '/dbrps/{dbrpID}', 'DELETE'] as const
}

export function useDeleteDbrpsDbrpID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.dbrps>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.dbrps>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dbrps>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.dbrps>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.dbrps>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteDbrpsDbrpIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dbrps>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.dbrps>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.dbrps>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.dbrps>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.dbrps>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.dbrps(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchDbrpsDbrpIDKey() {
  return ['dbrps', '/dbrps/{dbrpID}', 'PATCH'] as const
}

export function usePatchDbrpsDbrpID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.dbrps>['patch']>>['error'], null>,
>(
  params: Parameters<typeof client.dbrps>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dbrps>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.dbrps>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.dbrps>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchDbrpsDbrpIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dbrps>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.dbrps>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.dbrps>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.dbrps>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.dbrps>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.dbrps(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTelegrafPluginsKey(
  options?: Parameters<typeof client.telegraf.plugins.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['telegraf', '/telegraf/plugins', keyArgs] as const
}

export function useGetTelegrafPlugins<
  TError = Exclude<Awaited<ReturnType<typeof client.telegraf.plugins.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.telegraf.plugins.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.telegraf.plugins.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTelegrafPluginsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.telegraf.plugins.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.telegraf.plugins.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTelegrafPlugins<
  TError = Exclude<Awaited<ReturnType<typeof client.telegraf.plugins.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.telegraf.plugins.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.telegraf.plugins.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTelegrafPluginsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.telegraf.plugins.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.telegraf.plugins.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTelegrafsKey(options?: Parameters<typeof client.telegrafs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['telegrafs', '/telegrafs', keyArgs] as const
}

export function useGetTelegrafs<
  TError = Exclude<Awaited<ReturnType<typeof client.telegrafs.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.telegrafs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.telegrafs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTelegrafsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.telegrafs.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.telegrafs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTelegrafs<
  TError = Exclude<Awaited<ReturnType<typeof client.telegrafs.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.telegrafs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.telegrafs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTelegrafsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.telegrafs.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.telegrafs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTelegrafsKey() {
  return ['telegrafs', '/telegrafs', 'POST'] as const
}

export function usePostTelegrafs<
  TError = Exclude<Awaited<ReturnType<typeof client.telegrafs.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.telegrafs.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.telegrafs.post>[0]
      options?: Parameters<typeof client.telegrafs.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTelegrafsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.telegrafs.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.telegrafs.post>[0]
        options?: Parameters<typeof client.telegrafs.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.telegrafs.post>[0]
            options?: Parameters<typeof client.telegrafs.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.telegrafs.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTelegrafsTelegrafIDKey(params: Parameters<typeof client.telegrafs>[0]) {
  return ['telegrafs', '/telegrafs/{telegrafID}', params] as const
}

export function useGetTelegrafsTelegrafID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.telegrafs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.telegrafs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.telegrafs>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.telegrafs>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTelegrafsTelegrafIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.telegrafs>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.telegrafs(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTelegrafsTelegrafID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.telegrafs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.telegrafs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.telegrafs>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.telegrafs>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTelegrafsTelegrafIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.telegrafs>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.telegrafs(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutTelegrafsTelegrafIDKey() {
  return ['telegrafs', '/telegrafs/{telegrafID}', 'PUT'] as const
}

export function usePutTelegrafsTelegrafID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.telegrafs>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.telegrafs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.telegrafs>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.telegrafs>['put']>[0]
        options?: Parameters<ReturnType<typeof client.telegrafs>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutTelegrafsTelegrafIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.telegrafs>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.telegrafs>['put']>[0]
        options?: Parameters<ReturnType<typeof client.telegrafs>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.telegrafs>['put']>[0]
            options?: Parameters<ReturnType<typeof client.telegrafs>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.telegrafs(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteTelegrafsTelegrafIDKey() {
  return ['telegrafs', '/telegrafs/{telegrafID}', 'DELETE'] as const
}

export function useDeleteTelegrafsTelegrafID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.telegrafs>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.telegrafs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.telegrafs>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.telegrafs>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.telegrafs>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteTelegrafsTelegrafIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.telegrafs>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.telegrafs>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.telegrafs>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.telegrafs>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.telegrafs>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.telegrafs(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTelegrafsTelegrafIDLabelsKey(params: Parameters<typeof client.telegrafs>[0]) {
  return ['telegrafs', '/telegrafs/{telegrafID}/labels', params] as const
}

export function useGetTelegrafsTelegrafIDLabels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.telegrafs>['labels']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.telegrafs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.telegrafs>['labels']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.telegrafs>['labels']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTelegrafsTelegrafIDLabelsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.telegrafs>['labels']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.telegrafs(params).labels.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTelegrafsTelegrafIDLabels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.telegrafs>['labels']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.telegrafs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.telegrafs>['labels']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.telegrafs>['labels']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTelegrafsTelegrafIDLabelsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.telegrafs>['labels']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.telegrafs(params).labels.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTelegrafsTelegrafIDLabelsKey() {
  return ['telegrafs', '/telegrafs/{telegrafID}/labels', 'POST'] as const
}

export function usePostTelegrafsTelegrafIDLabels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.telegrafs>['labels']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.telegrafs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.telegrafs>['labels']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.telegrafs>['labels']['post']>[0]
        options?: Parameters<ReturnType<typeof client.telegrafs>['labels']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTelegrafsTelegrafIDLabelsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.telegrafs>['labels']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.telegrafs>['labels']['post']>[0]
        options?: Parameters<ReturnType<typeof client.telegrafs>['labels']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.telegrafs>['labels']['post']>[0]
            options?: Parameters<ReturnType<typeof client.telegrafs>['labels']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.telegrafs(params).labels.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteTelegrafsTelegrafIDLabelsLabelIDKey() {
  return ['telegrafs', '/telegrafs/{telegrafID}/labels/{labelID}', 'DELETE'] as const
}

export function useDeleteTelegrafsTelegrafIDLabelsLabelID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.telegrafs>['labels']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.telegrafs>[0],
  params2: Parameters<ReturnType<typeof client.telegrafs>['labels']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.telegrafs>['labels']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.telegrafs>['labels']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.telegrafs>['labels']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteTelegrafsTelegrafIDLabelsLabelIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.telegrafs>['labels']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.telegrafs>['labels']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.telegrafs>['labels']>['delete']>[1]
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
              ReturnType<ReturnType<typeof client.telegrafs>['labels']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.telegrafs>['labels']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .telegrafs(params)
          .labels(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTelegrafsTelegrafIDMembersKey(
  params: Parameters<typeof client.telegrafs>[0],
) {
  return ['telegrafs', '/telegrafs/{telegrafID}/members', params] as const
}

export function useGetTelegrafsTelegrafIDMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.telegrafs>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.telegrafs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.telegrafs>['members']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.telegrafs>['members']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTelegrafsTelegrafIDMembersKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.telegrafs>['members']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.telegrafs(params).members.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTelegrafsTelegrafIDMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.telegrafs>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.telegrafs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.telegrafs>['members']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.telegrafs>['members']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTelegrafsTelegrafIDMembersKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.telegrafs>['members']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.telegrafs(params).members.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTelegrafsTelegrafIDMembersKey() {
  return ['telegrafs', '/telegrafs/{telegrafID}/members', 'POST'] as const
}

export function usePostTelegrafsTelegrafIDMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.telegrafs>['members']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.telegrafs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.telegrafs>['members']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.telegrafs>['members']['post']>[0]
        options?: Parameters<ReturnType<typeof client.telegrafs>['members']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTelegrafsTelegrafIDMembersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.telegrafs>['members']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.telegrafs>['members']['post']>[0]
        options?: Parameters<ReturnType<typeof client.telegrafs>['members']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.telegrafs>['members']['post']>[0]
            options?: Parameters<ReturnType<typeof client.telegrafs>['members']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.telegrafs(params).members.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteTelegrafsTelegrafIDMembersUserIDKey() {
  return ['telegrafs', '/telegrafs/{telegrafID}/members/{userID}', 'DELETE'] as const
}

export function useDeleteTelegrafsTelegrafIDMembersUserID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.telegrafs>['members']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.telegrafs>[0],
  params2: Parameters<ReturnType<typeof client.telegrafs>['members']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.telegrafs>['members']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.telegrafs>['members']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.telegrafs>['members']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteTelegrafsTelegrafIDMembersUserIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.telegrafs>['members']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.telegrafs>['members']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.telegrafs>['members']>['delete']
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
              ReturnType<ReturnType<typeof client.telegrafs>['members']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.telegrafs>['members']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .telegrafs(params)
          .members(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTelegrafsTelegrafIDOwnersKey(params: Parameters<typeof client.telegrafs>[0]) {
  return ['telegrafs', '/telegrafs/{telegrafID}/owners', params] as const
}

export function useGetTelegrafsTelegrafIDOwners<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.telegrafs>['owners']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.telegrafs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.telegrafs>['owners']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.telegrafs>['owners']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTelegrafsTelegrafIDOwnersKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.telegrafs>['owners']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.telegrafs(params).owners.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTelegrafsTelegrafIDOwners<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.telegrafs>['owners']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.telegrafs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.telegrafs>['owners']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.telegrafs>['owners']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTelegrafsTelegrafIDOwnersKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.telegrafs>['owners']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.telegrafs(params).owners.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTelegrafsTelegrafIDOwnersKey() {
  return ['telegrafs', '/telegrafs/{telegrafID}/owners', 'POST'] as const
}

export function usePostTelegrafsTelegrafIDOwners<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.telegrafs>['owners']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.telegrafs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.telegrafs>['owners']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.telegrafs>['owners']['post']>[0]
        options?: Parameters<ReturnType<typeof client.telegrafs>['owners']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTelegrafsTelegrafIDOwnersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.telegrafs>['owners']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.telegrafs>['owners']['post']>[0]
        options?: Parameters<ReturnType<typeof client.telegrafs>['owners']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.telegrafs>['owners']['post']>[0]
            options?: Parameters<ReturnType<typeof client.telegrafs>['owners']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.telegrafs(params).owners.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteTelegrafsTelegrafIDOwnersUserIDKey() {
  return ['telegrafs', '/telegrafs/{telegrafID}/owners/{userID}', 'DELETE'] as const
}

export function useDeleteTelegrafsTelegrafIDOwnersUserID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.telegrafs>['owners']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.telegrafs>[0],
  params2: Parameters<ReturnType<typeof client.telegrafs>['owners']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.telegrafs>['owners']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.telegrafs>['owners']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.telegrafs>['owners']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteTelegrafsTelegrafIDOwnersUserIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.telegrafs>['owners']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.telegrafs>['owners']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.telegrafs>['owners']>['delete']>[1]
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
              ReturnType<ReturnType<typeof client.telegrafs>['owners']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.telegrafs>['owners']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .telegrafs(params)
          .owners(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetVariablesVariableIDLabelsKey(params: Parameters<typeof client.variables>[0]) {
  return ['variables', '/variables/{variableID}/labels', params] as const
}

export function useGetVariablesVariableIDLabels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.variables>['labels']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.variables>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.variables>['labels']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.variables>['labels']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVariablesVariableIDLabelsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.variables>['labels']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.variables(params).labels.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetVariablesVariableIDLabels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.variables>['labels']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.variables>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.variables>['labels']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.variables>['labels']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVariablesVariableIDLabelsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.variables>['labels']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.variables(params).labels.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostVariablesVariableIDLabelsKey() {
  return ['variables', '/variables/{variableID}/labels', 'POST'] as const
}

export function usePostVariablesVariableIDLabels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.variables>['labels']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.variables>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.variables>['labels']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.variables>['labels']['post']>[0]
        options?: Parameters<ReturnType<typeof client.variables>['labels']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostVariablesVariableIDLabelsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.variables>['labels']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.variables>['labels']['post']>[0]
        options?: Parameters<ReturnType<typeof client.variables>['labels']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.variables>['labels']['post']>[0]
            options?: Parameters<ReturnType<typeof client.variables>['labels']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.variables(params).labels.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteVariablesVariableIDLabelsLabelIDKey() {
  return ['variables', '/variables/{variableID}/labels/{labelID}', 'DELETE'] as const
}

export function useDeleteVariablesVariableIDLabelsLabelID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.variables>['labels']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.variables>[0],
  params2: Parameters<ReturnType<typeof client.variables>['labels']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.variables>['labels']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.variables>['labels']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.variables>['labels']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteVariablesVariableIDLabelsLabelIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.variables>['labels']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.variables>['labels']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.variables>['labels']>['delete']>[1]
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
              ReturnType<ReturnType<typeof client.variables>['labels']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.variables>['labels']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .variables(params)
          .labels(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostWriteKey() {
  return ['write', '/write', 'POST'] as const
}

export function usePostWrite<
  TError = Exclude<Awaited<ReturnType<typeof client.write.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.write.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.write.post>[0]
      options: Parameters<typeof client.write.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWriteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.write.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.write.post>[0]
        options: Parameters<typeof client.write.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.write.post>[0]
            options: Parameters<typeof client.write.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.write.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDeleteKey() {
  return ['delete', '/delete', 'POST'] as const
}

export function usePostDelete<
  TError = Exclude<Awaited<ReturnType<typeof client.delete.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.delete.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.delete.post>[0]
      options?: Parameters<typeof client.delete.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.delete.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.delete.post>[0]
        options?: Parameters<typeof client.delete.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.delete.post>[0]
            options?: Parameters<typeof client.delete.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.delete.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetLabelsKey(options?: Parameters<typeof client.labels.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['labels', '/labels', keyArgs] as const
}

export function useGetLabels<
  TError = Exclude<Awaited<ReturnType<typeof client.labels.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.labels.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.labels.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLabelsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.labels.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.labels.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLabels<
  TError = Exclude<Awaited<ReturnType<typeof client.labels.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.labels.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.labels.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLabelsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.labels.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.labels.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostLabelsKey() {
  return ['labels', '/labels', 'POST'] as const
}

export function usePostLabels<
  TError = Exclude<Awaited<ReturnType<typeof client.labels.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.labels.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.labels.post>[0]
      options?: Parameters<typeof client.labels.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostLabelsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.labels.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.labels.post>[0]
        options?: Parameters<typeof client.labels.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.labels.post>[0]
            options?: Parameters<typeof client.labels.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.labels.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetLabelsLabelIDKey(params: Parameters<typeof client.labels>[0]) {
  return ['labels', '/labels/{labelID}', params] as const
}

export function useGetLabelsLabelID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.labels>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.labels>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.labels>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.labels>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLabelsLabelIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.labels>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.labels(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLabelsLabelID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.labels>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.labels>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.labels>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.labels>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLabelsLabelIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.labels>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.labels(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteLabelsLabelIDKey() {
  return ['labels', '/labels/{labelID}', 'DELETE'] as const
}

export function useDeleteLabelsLabelID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.labels>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.labels>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.labels>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.labels>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.labels>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteLabelsLabelIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.labels>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.labels>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.labels>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.labels>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.labels>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.labels(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchLabelsLabelIDKey() {
  return ['labels', '/labels/{labelID}', 'PATCH'] as const
}

export function usePatchLabelsLabelID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.labels>['patch']>>['error'], null>,
>(
  params: Parameters<typeof client.labels>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.labels>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.labels>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.labels>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchLabelsLabelIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.labels>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.labels>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.labels>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.labels>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.labels>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.labels(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDashboardsDashboardIDKey(
  params: Parameters<typeof client.dashboards>[0],
  options?: Parameters<ReturnType<typeof client.dashboards>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dashboards', '/dashboards/{dashboardID}', params, keyArgs] as const
}

export function useGetDashboardsDashboardID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.dashboards>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.dashboards>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dashboards>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.dashboards>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDashboardsDashboardIDKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dashboards>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dashboards(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDashboardsDashboardID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.dashboards>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.dashboards>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dashboards>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.dashboards>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDashboardsDashboardIDKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dashboards>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dashboards(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteDashboardsDashboardIDKey() {
  return ['dashboards', '/dashboards/{dashboardID}', 'DELETE'] as const
}

export function useDeleteDashboardsDashboardID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dashboards>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dashboards>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dashboards>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.dashboards>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.dashboards>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteDashboardsDashboardIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dashboards>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.dashboards>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.dashboards>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.dashboards>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.dashboards>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.dashboards(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchDashboardsDashboardIDKey() {
  return ['dashboards', '/dashboards/{dashboardID}', 'PATCH'] as const
}

export function usePatchDashboardsDashboardID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dashboards>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dashboards>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dashboards>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.dashboards>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.dashboards>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchDashboardsDashboardIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dashboards>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.dashboards>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.dashboards>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.dashboards>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.dashboards>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.dashboards(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutDashboardsDashboardIDCellsKey() {
  return ['dashboards', '/dashboards/{dashboardID}/cells', 'PUT'] as const
}

export function usePutDashboardsDashboardIDCells<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dashboards>['cells']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dashboards>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dashboards>['cells']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.dashboards>['cells']['put']>[0]
        options?: Parameters<ReturnType<typeof client.dashboards>['cells']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutDashboardsDashboardIDCellsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dashboards>['cells']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.dashboards>['cells']['put']>[0]
        options?: Parameters<ReturnType<typeof client.dashboards>['cells']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.dashboards>['cells']['put']>[0]
            options?: Parameters<ReturnType<typeof client.dashboards>['cells']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.dashboards(params).cells.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDashboardsDashboardIDCellsKey() {
  return ['dashboards', '/dashboards/{dashboardID}/cells', 'POST'] as const
}

export function usePostDashboardsDashboardIDCells<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dashboards>['cells']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dashboards>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dashboards>['cells']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.dashboards>['cells']['post']>[0]
        options?: Parameters<ReturnType<typeof client.dashboards>['cells']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDashboardsDashboardIDCellsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dashboards>['cells']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.dashboards>['cells']['post']>[0]
        options?: Parameters<ReturnType<typeof client.dashboards>['cells']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.dashboards>['cells']['post']>[0]
            options?: Parameters<ReturnType<typeof client.dashboards>['cells']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.dashboards(params).cells.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteDashboardsDashboardIDCellsCellIDKey() {
  return ['dashboards', '/dashboards/{dashboardID}/cells/{cellID}', 'DELETE'] as const
}

export function useDeleteDashboardsDashboardIDCellsCellID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.dashboards>['cells']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dashboards>[0],
  params2: Parameters<ReturnType<typeof client.dashboards>['cells']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.dashboards>['cells']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.dashboards>['cells']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.dashboards>['cells']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteDashboardsDashboardIDCellsCellIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.dashboards>['cells']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.dashboards>['cells']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.dashboards>['cells']>['delete']>[1]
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
              ReturnType<ReturnType<typeof client.dashboards>['cells']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.dashboards>['cells']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .dashboards(params)
          .cells(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchDashboardsDashboardIDCellsCellIDKey() {
  return ['dashboards', '/dashboards/{dashboardID}/cells/{cellID}', 'PATCH'] as const
}

export function usePatchDashboardsDashboardIDCellsCellID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.dashboards>['cells']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dashboards>[0],
  params2: Parameters<ReturnType<typeof client.dashboards>['cells']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.dashboards>['cells']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.dashboards>['cells']>['patch']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.dashboards>['cells']>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchDashboardsDashboardIDCellsCellIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.dashboards>['cells']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.dashboards>['cells']>['patch']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.dashboards>['cells']>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.dashboards>['cells']>['patch']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.dashboards>['cells']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .dashboards(params)
          .cells(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDashboardsDashboardIDCellsCellIDViewKey(
  params: Parameters<typeof client.dashboards>[0],
  params2: Parameters<ReturnType<typeof client.dashboards>['cells']>[0],
) {
  return ['dashboards', '/dashboards/{dashboardID}/cells/{cellID}/view', params, params2] as const
}

export function useGetDashboardsDashboardIDCellsCellIDView<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.dashboards>['cells']>['view']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dashboards>[0],
  params2: Parameters<ReturnType<typeof client.dashboards>['cells']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.dashboards>['cells']>['view']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.dashboards>['cells']>['view']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDashboardsDashboardIDCellsCellIDViewKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.dashboards>['cells']>['view']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .dashboards(params)
          .cells(params2)
          .view.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDashboardsDashboardIDCellsCellIDView<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.dashboards>['cells']>['view']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dashboards>[0],
  params2: Parameters<ReturnType<typeof client.dashboards>['cells']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.dashboards>['cells']>['view']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.dashboards>['cells']>['view']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDashboardsDashboardIDCellsCellIDViewKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.dashboards>['cells']>['view']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .dashboards(params)
          .cells(params2)
          .view.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchDashboardsDashboardIDCellsCellIDViewKey() {
  return ['dashboards', '/dashboards/{dashboardID}/cells/{cellID}/view', 'PATCH'] as const
}

export function usePatchDashboardsDashboardIDCellsCellIDView<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.dashboards>['cells']>['view']['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dashboards>[0],
  params2: Parameters<ReturnType<typeof client.dashboards>['cells']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.dashboards>['cells']>['view']['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.dashboards>['cells']>['view']['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.dashboards>['cells']>['view']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchDashboardsDashboardIDCellsCellIDViewKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.dashboards>['cells']>['view']['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.dashboards>['cells']>['view']['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.dashboards>['cells']>['view']['patch']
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
              ReturnType<ReturnType<typeof client.dashboards>['cells']>['view']['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.dashboards>['cells']>['view']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .dashboards(params)
          .cells(params2)
          .view.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDashboardsDashboardIDLabelsKey(
  params: Parameters<typeof client.dashboards>[0],
) {
  return ['dashboards', '/dashboards/{dashboardID}/labels', params] as const
}

export function useGetDashboardsDashboardIDLabels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dashboards>['labels']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dashboards>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dashboards>['labels']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.dashboards>['labels']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDashboardsDashboardIDLabelsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dashboards>['labels']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dashboards(params).labels.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDashboardsDashboardIDLabels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dashboards>['labels']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dashboards>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dashboards>['labels']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.dashboards>['labels']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDashboardsDashboardIDLabelsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dashboards>['labels']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dashboards(params).labels.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDashboardsDashboardIDLabelsKey() {
  return ['dashboards', '/dashboards/{dashboardID}/labels', 'POST'] as const
}

export function usePostDashboardsDashboardIDLabels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dashboards>['labels']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dashboards>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dashboards>['labels']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.dashboards>['labels']['post']>[0]
        options?: Parameters<ReturnType<typeof client.dashboards>['labels']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDashboardsDashboardIDLabelsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dashboards>['labels']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.dashboards>['labels']['post']>[0]
        options?: Parameters<ReturnType<typeof client.dashboards>['labels']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.dashboards>['labels']['post']>[0]
            options?: Parameters<ReturnType<typeof client.dashboards>['labels']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.dashboards(params).labels.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteDashboardsDashboardIDLabelsLabelIDKey() {
  return ['dashboards', '/dashboards/{dashboardID}/labels/{labelID}', 'DELETE'] as const
}

export function useDeleteDashboardsDashboardIDLabelsLabelID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.dashboards>['labels']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dashboards>[0],
  params2: Parameters<ReturnType<typeof client.dashboards>['labels']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.dashboards>['labels']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.dashboards>['labels']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.dashboards>['labels']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteDashboardsDashboardIDLabelsLabelIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.dashboards>['labels']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.dashboards>['labels']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.dashboards>['labels']>['delete']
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
              ReturnType<ReturnType<typeof client.dashboards>['labels']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.dashboards>['labels']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .dashboards(params)
          .labels(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDashboardsDashboardIDMembersKey(
  params: Parameters<typeof client.dashboards>[0],
) {
  return ['dashboards', '/dashboards/{dashboardID}/members', params] as const
}

export function useGetDashboardsDashboardIDMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dashboards>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dashboards>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dashboards>['members']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.dashboards>['members']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDashboardsDashboardIDMembersKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dashboards>['members']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dashboards(params).members.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDashboardsDashboardIDMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dashboards>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dashboards>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dashboards>['members']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.dashboards>['members']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDashboardsDashboardIDMembersKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dashboards>['members']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dashboards(params).members.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDashboardsDashboardIDMembersKey() {
  return ['dashboards', '/dashboards/{dashboardID}/members', 'POST'] as const
}

export function usePostDashboardsDashboardIDMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dashboards>['members']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dashboards>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dashboards>['members']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.dashboards>['members']['post']>[0]
        options?: Parameters<ReturnType<typeof client.dashboards>['members']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDashboardsDashboardIDMembersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dashboards>['members']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.dashboards>['members']['post']>[0]
        options?: Parameters<ReturnType<typeof client.dashboards>['members']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.dashboards>['members']['post']>[0]
            options?: Parameters<ReturnType<typeof client.dashboards>['members']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.dashboards(params).members.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteDashboardsDashboardIDMembersUserIDKey() {
  return ['dashboards', '/dashboards/{dashboardID}/members/{userID}', 'DELETE'] as const
}

export function useDeleteDashboardsDashboardIDMembersUserID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.dashboards>['members']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dashboards>[0],
  params2: Parameters<ReturnType<typeof client.dashboards>['members']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.dashboards>['members']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.dashboards>['members']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.dashboards>['members']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteDashboardsDashboardIDMembersUserIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.dashboards>['members']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.dashboards>['members']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.dashboards>['members']>['delete']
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
              ReturnType<ReturnType<typeof client.dashboards>['members']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.dashboards>['members']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .dashboards(params)
          .members(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDashboardsDashboardIDOwnersKey(
  params: Parameters<typeof client.dashboards>[0],
) {
  return ['dashboards', '/dashboards/{dashboardID}/owners', params] as const
}

export function useGetDashboardsDashboardIDOwners<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dashboards>['owners']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dashboards>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dashboards>['owners']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.dashboards>['owners']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDashboardsDashboardIDOwnersKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dashboards>['owners']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dashboards(params).owners.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDashboardsDashboardIDOwners<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dashboards>['owners']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dashboards>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dashboards>['owners']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.dashboards>['owners']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDashboardsDashboardIDOwnersKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dashboards>['owners']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dashboards(params).owners.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDashboardsDashboardIDOwnersKey() {
  return ['dashboards', '/dashboards/{dashboardID}/owners', 'POST'] as const
}

export function usePostDashboardsDashboardIDOwners<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dashboards>['owners']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dashboards>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dashboards>['owners']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.dashboards>['owners']['post']>[0]
        options?: Parameters<ReturnType<typeof client.dashboards>['owners']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDashboardsDashboardIDOwnersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dashboards>['owners']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.dashboards>['owners']['post']>[0]
        options?: Parameters<ReturnType<typeof client.dashboards>['owners']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.dashboards>['owners']['post']>[0]
            options?: Parameters<ReturnType<typeof client.dashboards>['owners']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.dashboards(params).owners.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteDashboardsDashboardIDOwnersUserIDKey() {
  return ['dashboards', '/dashboards/{dashboardID}/owners/{userID}', 'DELETE'] as const
}

export function useDeleteDashboardsDashboardIDOwnersUserID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.dashboards>['owners']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dashboards>[0],
  params2: Parameters<ReturnType<typeof client.dashboards>['owners']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.dashboards>['owners']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.dashboards>['owners']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.dashboards>['owners']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteDashboardsDashboardIDOwnersUserIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.dashboards>['owners']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.dashboards>['owners']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.dashboards>['owners']>['delete']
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
              ReturnType<ReturnType<typeof client.dashboards>['owners']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.dashboards>['owners']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .dashboards(params)
          .owners(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostQueryAstKey() {
  return ['query', '/query/ast', 'POST'] as const
}

export function usePostQueryAst<
  TError = Exclude<Awaited<ReturnType<typeof client.query.ast.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.query.ast.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.query.ast.post>[0]
      options?: Parameters<typeof client.query.ast.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostQueryAstKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.query.ast.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.query.ast.post>[0]
        options?: Parameters<typeof client.query.ast.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.query.ast.post>[0]
            options?: Parameters<typeof client.query.ast.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.query.ast.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetQuerySuggestionsKey() {
  return ['query', '/query/suggestions'] as const
}

export function useGetQuerySuggestions<
  TError = Exclude<Awaited<ReturnType<typeof client.query.suggestions.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.query.suggestions.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.query.suggestions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetQuerySuggestionsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.query.suggestions.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.query.suggestions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetQuerySuggestions<
  TError = Exclude<Awaited<ReturnType<typeof client.query.suggestions.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.query.suggestions.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.query.suggestions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetQuerySuggestionsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.query.suggestions.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.query.suggestions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetQuerySuggestionsNameKey(
  params: Parameters<typeof client.query.suggestions>[0],
) {
  return ['query', '/query/suggestions/{name}', params] as const
}

export function useGetQuerySuggestionsName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.query.suggestions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.query.suggestions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.query.suggestions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.query.suggestions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetQuerySuggestionsNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.query.suggestions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.query.suggestions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetQuerySuggestionsName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.query.suggestions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.query.suggestions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.query.suggestions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.query.suggestions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetQuerySuggestionsNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.query.suggestions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.query.suggestions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostQueryAnalyzeKey() {
  return ['query', '/query/analyze', 'POST'] as const
}

export function usePostQueryAnalyze<
  TError = Exclude<Awaited<ReturnType<typeof client.query.analyze.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.query.analyze.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.query.analyze.post>[0]
      options?: Parameters<typeof client.query.analyze.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostQueryAnalyzeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.query.analyze.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.query.analyze.post>[0]
        options?: Parameters<typeof client.query.analyze.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.query.analyze.post>[0]
            options?: Parameters<typeof client.query.analyze.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.query.analyze.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostQueryKey() {
  return ['query', '/query', 'POST'] as const
}

export function usePostQuery<
  TError = Exclude<Awaited<ReturnType<typeof client.query.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.query.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.query.post>[0]
      options?: Parameters<typeof client.query.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostQueryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.query.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.query.post>[0]
        options?: Parameters<typeof client.query.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.query.post>[0]
            options?: Parameters<typeof client.query.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.query.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBucketsKey(options?: Parameters<typeof client.buckets.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['buckets', '/buckets', keyArgs] as const
}

export function useGetBuckets<
  TError = Exclude<Awaited<ReturnType<typeof client.buckets.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.buckets.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.buckets.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBucketsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.buckets.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.buckets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBuckets<
  TError = Exclude<Awaited<ReturnType<typeof client.buckets.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.buckets.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.buckets.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBucketsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.buckets.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.buckets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostBucketsKey() {
  return ['buckets', '/buckets', 'POST'] as const
}

export function usePostBuckets<
  TError = Exclude<Awaited<ReturnType<typeof client.buckets.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.buckets.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.buckets.post>[0]
      options?: Parameters<typeof client.buckets.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBucketsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.buckets.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.buckets.post>[0]
        options?: Parameters<typeof client.buckets.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.buckets.post>[0]
            options?: Parameters<typeof client.buckets.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.buckets.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBucketsBucketIDKey(params: Parameters<typeof client.buckets>[0]) {
  return ['buckets', '/buckets/{bucketID}', params] as const
}

export function useGetBucketsBucketID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.buckets>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.buckets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.buckets>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.buckets>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBucketsBucketIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.buckets>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.buckets(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBucketsBucketID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.buckets>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.buckets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.buckets>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.buckets>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBucketsBucketIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.buckets>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.buckets(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteBucketsBucketIDKey() {
  return ['buckets', '/buckets/{bucketID}', 'DELETE'] as const
}

export function useDeleteBucketsBucketID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.buckets>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.buckets>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.buckets>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.buckets>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.buckets>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteBucketsBucketIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.buckets>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.buckets>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.buckets>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.buckets>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.buckets>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.buckets(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchBucketsBucketIDKey() {
  return ['buckets', '/buckets/{bucketID}', 'PATCH'] as const
}

export function usePatchBucketsBucketID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.buckets>['patch']>>['error'], null>,
>(
  params: Parameters<typeof client.buckets>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.buckets>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.buckets>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.buckets>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchBucketsBucketIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.buckets>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.buckets>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.buckets>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.buckets>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.buckets>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.buckets(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBucketsBucketIDLabelsKey(params: Parameters<typeof client.buckets>[0]) {
  return ['buckets', '/buckets/{bucketID}/labels', params] as const
}

export function useGetBucketsBucketIDLabels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.buckets>['labels']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.buckets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.buckets>['labels']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.buckets>['labels']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBucketsBucketIDLabelsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.buckets>['labels']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.buckets(params).labels.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBucketsBucketIDLabels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.buckets>['labels']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.buckets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.buckets>['labels']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.buckets>['labels']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBucketsBucketIDLabelsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.buckets>['labels']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.buckets(params).labels.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostBucketsBucketIDLabelsKey() {
  return ['buckets', '/buckets/{bucketID}/labels', 'POST'] as const
}

export function usePostBucketsBucketIDLabels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.buckets>['labels']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.buckets>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.buckets>['labels']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.buckets>['labels']['post']>[0]
        options?: Parameters<ReturnType<typeof client.buckets>['labels']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBucketsBucketIDLabelsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.buckets>['labels']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.buckets>['labels']['post']>[0]
        options?: Parameters<ReturnType<typeof client.buckets>['labels']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.buckets>['labels']['post']>[0]
            options?: Parameters<ReturnType<typeof client.buckets>['labels']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.buckets(params).labels.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteBucketsBucketIDLabelsLabelIDKey() {
  return ['buckets', '/buckets/{bucketID}/labels/{labelID}', 'DELETE'] as const
}

export function useDeleteBucketsBucketIDLabelsLabelID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.buckets>['labels']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.buckets>[0],
  params2: Parameters<ReturnType<typeof client.buckets>['labels']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.buckets>['labels']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.buckets>['labels']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.buckets>['labels']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteBucketsBucketIDLabelsLabelIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.buckets>['labels']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.buckets>['labels']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.buckets>['labels']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.buckets>['labels']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.buckets>['labels']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .buckets(params)
          .labels(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBucketsBucketIDMembersKey(params: Parameters<typeof client.buckets>[0]) {
  return ['buckets', '/buckets/{bucketID}/members', params] as const
}

export function useGetBucketsBucketIDMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.buckets>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.buckets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.buckets>['members']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.buckets>['members']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBucketsBucketIDMembersKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.buckets>['members']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.buckets(params).members.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBucketsBucketIDMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.buckets>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.buckets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.buckets>['members']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.buckets>['members']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBucketsBucketIDMembersKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.buckets>['members']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.buckets(params).members.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostBucketsBucketIDMembersKey() {
  return ['buckets', '/buckets/{bucketID}/members', 'POST'] as const
}

export function usePostBucketsBucketIDMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.buckets>['members']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.buckets>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.buckets>['members']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.buckets>['members']['post']>[0]
        options?: Parameters<ReturnType<typeof client.buckets>['members']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBucketsBucketIDMembersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.buckets>['members']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.buckets>['members']['post']>[0]
        options?: Parameters<ReturnType<typeof client.buckets>['members']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.buckets>['members']['post']>[0]
            options?: Parameters<ReturnType<typeof client.buckets>['members']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.buckets(params).members.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteBucketsBucketIDMembersUserIDKey() {
  return ['buckets', '/buckets/{bucketID}/members/{userID}', 'DELETE'] as const
}

export function useDeleteBucketsBucketIDMembersUserID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.buckets>['members']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.buckets>[0],
  params2: Parameters<ReturnType<typeof client.buckets>['members']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.buckets>['members']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.buckets>['members']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.buckets>['members']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteBucketsBucketIDMembersUserIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.buckets>['members']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.buckets>['members']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.buckets>['members']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.buckets>['members']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.buckets>['members']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .buckets(params)
          .members(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBucketsBucketIDOwnersKey(params: Parameters<typeof client.buckets>[0]) {
  return ['buckets', '/buckets/{bucketID}/owners', params] as const
}

export function useGetBucketsBucketIDOwners<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.buckets>['owners']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.buckets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.buckets>['owners']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.buckets>['owners']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBucketsBucketIDOwnersKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.buckets>['owners']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.buckets(params).owners.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBucketsBucketIDOwners<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.buckets>['owners']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.buckets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.buckets>['owners']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.buckets>['owners']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBucketsBucketIDOwnersKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.buckets>['owners']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.buckets(params).owners.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostBucketsBucketIDOwnersKey() {
  return ['buckets', '/buckets/{bucketID}/owners', 'POST'] as const
}

export function usePostBucketsBucketIDOwners<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.buckets>['owners']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.buckets>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.buckets>['owners']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.buckets>['owners']['post']>[0]
        options?: Parameters<ReturnType<typeof client.buckets>['owners']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBucketsBucketIDOwnersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.buckets>['owners']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.buckets>['owners']['post']>[0]
        options?: Parameters<ReturnType<typeof client.buckets>['owners']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.buckets>['owners']['post']>[0]
            options?: Parameters<ReturnType<typeof client.buckets>['owners']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.buckets(params).owners.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteBucketsBucketIDOwnersUserIDKey() {
  return ['buckets', '/buckets/{bucketID}/owners/{userID}', 'DELETE'] as const
}

export function useDeleteBucketsBucketIDOwnersUserID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.buckets>['owners']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.buckets>[0],
  params2: Parameters<ReturnType<typeof client.buckets>['owners']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.buckets>['owners']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.buckets>['owners']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.buckets>['owners']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteBucketsBucketIDOwnersUserIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.buckets>['owners']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.buckets>['owners']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.buckets>['owners']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.buckets>['owners']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.buckets>['owners']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .buckets(params)
          .owners(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOrgsKey(options?: Parameters<typeof client.orgs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['orgs', '/orgs', keyArgs] as const
}

export function useGetOrgs<
  TError = Exclude<Awaited<ReturnType<typeof client.orgs.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.orgs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.orgs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetOrgsKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.orgs.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.orgs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrgs<
  TError = Exclude<Awaited<ReturnType<typeof client.orgs.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.orgs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.orgs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetOrgsKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.orgs.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.orgs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOrgsKey() {
  return ['orgs', '/orgs', 'POST'] as const
}

export function usePostOrgs<
  TError = Exclude<Awaited<ReturnType<typeof client.orgs.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.orgs.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.orgs.post>[0]
      options?: Parameters<typeof client.orgs.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrgsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.orgs.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.orgs.post>[0]
        options?: Parameters<typeof client.orgs.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.orgs.post>[0]
            options?: Parameters<typeof client.orgs.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.orgs.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOrgsOrgIDKey(params: Parameters<typeof client.orgs>[0]) {
  return ['orgs', '/orgs/{orgID}', params] as const
}

export function useGetOrgsOrgID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.orgs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.orgs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.orgs>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.orgs>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetOrgsOrgIDKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.orgs>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.orgs(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrgsOrgID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.orgs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.orgs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.orgs>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.orgs>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetOrgsOrgIDKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.orgs>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.orgs(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteOrgsOrgIDKey() {
  return ['orgs', '/orgs/{orgID}', 'DELETE'] as const
}

export function useDeleteOrgsOrgID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.orgs>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.orgs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.orgs>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.orgs>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.orgs>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOrgsOrgIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.orgs>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.orgs>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.orgs>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.orgs>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.orgs>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.orgs(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchOrgsOrgIDKey() {
  return ['orgs', '/orgs/{orgID}', 'PATCH'] as const
}

export function usePatchOrgsOrgID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.orgs>['patch']>>['error'], null>,
>(
  params: Parameters<typeof client.orgs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.orgs>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.orgs>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.orgs>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchOrgsOrgIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.orgs>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.orgs>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.orgs>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.orgs>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.orgs>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.orgs(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOrgsOrgIDSecretsKey(params: Parameters<typeof client.orgs>[0]) {
  return ['orgs', '/orgs/{orgID}/secrets', params] as const
}

export function useGetOrgsOrgIDSecrets<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.orgs>['secrets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.orgs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.orgs>['secrets']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.orgs>['secrets']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrgsOrgIDSecretsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.orgs>['secrets']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.orgs(params).secrets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrgsOrgIDSecrets<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.orgs>['secrets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.orgs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.orgs>['secrets']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.orgs>['secrets']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrgsOrgIDSecretsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.orgs>['secrets']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.orgs(params).secrets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchOrgsOrgIDSecretsKey() {
  return ['orgs', '/orgs/{orgID}/secrets', 'PATCH'] as const
}

export function usePatchOrgsOrgIDSecrets<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.orgs>['secrets']['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.orgs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.orgs>['secrets']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.orgs>['secrets']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.orgs>['secrets']['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchOrgsOrgIDSecretsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.orgs>['secrets']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.orgs>['secrets']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.orgs>['secrets']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.orgs>['secrets']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.orgs>['secrets']['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.orgs(params).secrets.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOrgsOrgIDMembersKey(params: Parameters<typeof client.orgs>[0]) {
  return ['orgs', '/orgs/{orgID}/members', params] as const
}

export function useGetOrgsOrgIDMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.orgs>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.orgs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.orgs>['members']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.orgs>['members']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrgsOrgIDMembersKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.orgs>['members']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.orgs(params).members.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrgsOrgIDMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.orgs>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.orgs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.orgs>['members']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.orgs>['members']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrgsOrgIDMembersKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.orgs>['members']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.orgs(params).members.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOrgsOrgIDMembersKey() {
  return ['orgs', '/orgs/{orgID}/members', 'POST'] as const
}

export function usePostOrgsOrgIDMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.orgs>['members']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.orgs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.orgs>['members']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.orgs>['members']['post']>[0]
        options?: Parameters<ReturnType<typeof client.orgs>['members']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrgsOrgIDMembersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.orgs>['members']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.orgs>['members']['post']>[0]
        options?: Parameters<ReturnType<typeof client.orgs>['members']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.orgs>['members']['post']>[0]
            options?: Parameters<ReturnType<typeof client.orgs>['members']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.orgs(params).members.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteOrgsOrgIDMembersUserIDKey() {
  return ['orgs', '/orgs/{orgID}/members/{userID}', 'DELETE'] as const
}

export function useDeleteOrgsOrgIDMembersUserID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.orgs>['members']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.orgs>[0],
  params2: Parameters<ReturnType<typeof client.orgs>['members']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.orgs>['members']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.orgs>['members']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.orgs>['members']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOrgsOrgIDMembersUserIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.orgs>['members']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.orgs>['members']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.orgs>['members']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.orgs>['members']>['delete']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.orgs>['members']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .orgs(params)
          .members(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOrgsOrgIDOwnersKey(params: Parameters<typeof client.orgs>[0]) {
  return ['orgs', '/orgs/{orgID}/owners', params] as const
}

export function useGetOrgsOrgIDOwners<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.orgs>['owners']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.orgs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.orgs>['owners']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.orgs>['owners']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrgsOrgIDOwnersKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.orgs>['owners']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.orgs(params).owners.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrgsOrgIDOwners<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.orgs>['owners']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.orgs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.orgs>['owners']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.orgs>['owners']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrgsOrgIDOwnersKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.orgs>['owners']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.orgs(params).owners.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOrgsOrgIDOwnersKey() {
  return ['orgs', '/orgs/{orgID}/owners', 'POST'] as const
}

export function usePostOrgsOrgIDOwners<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.orgs>['owners']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.orgs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.orgs>['owners']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.orgs>['owners']['post']>[0]
        options?: Parameters<ReturnType<typeof client.orgs>['owners']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrgsOrgIDOwnersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.orgs>['owners']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.orgs>['owners']['post']>[0]
        options?: Parameters<ReturnType<typeof client.orgs>['owners']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.orgs>['owners']['post']>[0]
            options?: Parameters<ReturnType<typeof client.orgs>['owners']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.orgs(params).owners.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteOrgsOrgIDOwnersUserIDKey() {
  return ['orgs', '/orgs/{orgID}/owners/{userID}', 'DELETE'] as const
}

export function useDeleteOrgsOrgIDOwnersUserID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.orgs>['owners']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.orgs>[0],
  params2: Parameters<ReturnType<typeof client.orgs>['owners']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.orgs>['owners']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.orgs>['owners']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.orgs>['owners']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOrgsOrgIDOwnersUserIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.orgs>['owners']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.orgs>['owners']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.orgs>['owners']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.orgs>['owners']>['delete']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.orgs>['owners']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .orgs(params)
          .owners(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOrgsOrgIDSecretsDeleteKey() {
  return ['orgs', '/orgs/{orgID}/secrets/delete', 'POST'] as const
}

export function usePostOrgsOrgIDSecretsDelete<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.orgs>['secrets']['delete']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.orgs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.orgs>['secrets']['delete']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.orgs>['secrets']['delete']['post']>[0]
        options?: Parameters<ReturnType<typeof client.orgs>['secrets']['delete']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrgsOrgIDSecretsDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.orgs>['secrets']['delete']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.orgs>['secrets']['delete']['post']>[0]
        options?: Parameters<ReturnType<typeof client.orgs>['secrets']['delete']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.orgs>['secrets']['delete']['post']>[0]
            options?: Parameters<ReturnType<typeof client.orgs>['secrets']['delete']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.orgs(params).secrets.delete.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteOrgsOrgIDSecretsSecretIDKey() {
  return ['orgs', '/orgs/{orgID}/secrets/{secretID}', 'DELETE'] as const
}

export function useDeleteOrgsOrgIDSecretsSecretID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.orgs>['secrets']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.orgs>[0],
  params2: Parameters<ReturnType<typeof client.orgs>['secrets']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.orgs>['secrets']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.orgs>['secrets']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.orgs>['secrets']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOrgsOrgIDSecretsSecretIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.orgs>['secrets']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.orgs>['secrets']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.orgs>['secrets']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.orgs>['secrets']>['delete']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.orgs>['secrets']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .orgs(params)
          .secrets(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetResourcesKey() {
  return ['resources', '/resources'] as const
}

export function useGetResources<
  TError = Exclude<Awaited<ReturnType<typeof client.resources.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.resources.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.resources.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetResourcesKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.resources.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.resources.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetResources<
  TError = Exclude<Awaited<ReturnType<typeof client.resources.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.resources.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.resources.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetResourcesKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.resources.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.resources.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetStacksKey(options: Parameters<typeof client.stacks.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stacks', '/stacks', keyArgs] as const
}

export function useGetStacks<
  TError = Exclude<Awaited<ReturnType<typeof client.stacks.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.stacks.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.stacks.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStacksKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.stacks.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.stacks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetStacks<
  TError = Exclude<Awaited<ReturnType<typeof client.stacks.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.stacks.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.stacks.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStacksKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.stacks.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.stacks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostStacksKey() {
  return ['stacks', '/stacks', 'POST'] as const
}

export function usePostStacks<
  TError = Exclude<Awaited<ReturnType<typeof client.stacks.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.stacks.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.stacks.post>[0]
      options?: Parameters<typeof client.stacks.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostStacksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.stacks.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.stacks.post>[0]
        options?: Parameters<typeof client.stacks.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.stacks.post>[0]
            options?: Parameters<typeof client.stacks.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.stacks.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetStacksStackIdKey(params: Parameters<typeof client.stacks>[0]) {
  return ['stacks', '/stacks/{stack_id}', params] as const
}

export function useGetStacksStackId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.stacks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.stacks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.stacks>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.stacks>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStacksStackIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.stacks>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.stacks(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetStacksStackId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.stacks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.stacks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.stacks>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.stacks>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStacksStackIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.stacks>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.stacks(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteStacksStackIdKey() {
  return ['stacks', '/stacks/{stack_id}', 'DELETE'] as const
}

export function useDeleteStacksStackId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.stacks>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.stacks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.stacks>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.stacks>['delete']>[0]
        options: Parameters<ReturnType<typeof client.stacks>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteStacksStackIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.stacks>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.stacks>['delete']>[0]
        options: Parameters<ReturnType<typeof client.stacks>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.stacks>['delete']>[0]
            options: Parameters<ReturnType<typeof client.stacks>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.stacks(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchStacksStackIdKey() {
  return ['stacks', '/stacks/{stack_id}', 'PATCH'] as const
}

export function usePatchStacksStackId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.stacks>['patch']>>['error'], null>,
>(
  params: Parameters<typeof client.stacks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.stacks>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.stacks>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.stacks>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchStacksStackIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.stacks>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.stacks>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.stacks>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.stacks>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.stacks>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.stacks(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostStacksStackIdUninstallKey() {
  return ['stacks', '/stacks/{stack_id}/uninstall', 'POST'] as const
}

export function usePostStacksStackIdUninstall<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.stacks>['uninstall']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.stacks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.stacks>['uninstall']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.stacks>['uninstall']['post']>[0]
        options?: Parameters<ReturnType<typeof client.stacks>['uninstall']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostStacksStackIdUninstallKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.stacks>['uninstall']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.stacks>['uninstall']['post']>[0]
        options?: Parameters<ReturnType<typeof client.stacks>['uninstall']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.stacks>['uninstall']['post']>[0]
            options?: Parameters<ReturnType<typeof client.stacks>['uninstall']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.stacks(params).uninstall.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTemplatesApplyKey() {
  return ['templates', '/templates/apply', 'POST'] as const
}

export function usePostTemplatesApply<
  TError = Exclude<Awaited<ReturnType<typeof client.templates.apply.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.templates.apply.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.templates.apply.post>[0]
      options?: Parameters<typeof client.templates.apply.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTemplatesApplyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.templates.apply.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.templates.apply.post>[0]
        options?: Parameters<typeof client.templates.apply.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.templates.apply.post>[0]
            options?: Parameters<typeof client.templates.apply.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.templates.apply.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTemplatesExportKey() {
  return ['templates', '/templates/export', 'POST'] as const
}

export function usePostTemplatesExport<
  TError = Exclude<Awaited<ReturnType<typeof client.templates.export.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.templates.export.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.templates.export.post>[0]
      options?: Parameters<typeof client.templates.export.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTemplatesExportKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.templates.export.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.templates.export.post>[0]
        options?: Parameters<typeof client.templates.export.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.templates.export.post>[0]
            options?: Parameters<typeof client.templates.export.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.templates.export.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTasksTaskIDRunsKey(
  params: Parameters<typeof client.tasks>[0],
  options?: Parameters<ReturnType<typeof client.tasks>['runs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tasks', '/tasks/{taskID}/runs', params, keyArgs] as const
}

export function useGetTasksTaskIDRuns<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['runs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['runs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tasks>['runs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTasksTaskIDRunsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['runs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tasks(params).runs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTasksTaskIDRuns<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['runs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['runs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tasks>['runs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTasksTaskIDRunsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['runs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tasks(params).runs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTasksTaskIDRunsKey() {
  return ['tasks', '/tasks/{taskID}/runs', 'POST'] as const
}

export function usePostTasksTaskIDRuns<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['runs']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['runs']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tasks>['runs']['post']>[0]
        options?: Parameters<ReturnType<typeof client.tasks>['runs']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTasksTaskIDRunsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['runs']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tasks>['runs']['post']>[0]
        options?: Parameters<ReturnType<typeof client.tasks>['runs']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.tasks>['runs']['post']>[0]
            options?: Parameters<ReturnType<typeof client.tasks>['runs']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.tasks(params).runs.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTasksTaskIDRunsRunIDKey(
  params: Parameters<typeof client.tasks>[0],
  params2: Parameters<ReturnType<typeof client.tasks>['runs']>[0],
) {
  return ['tasks', '/tasks/{taskID}/runs/{runID}', params, params2] as const
}

export function useGetTasksTaskIDRunsRunID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tasks>['runs']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  params2: Parameters<ReturnType<typeof client.tasks>['runs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.tasks>['runs']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.tasks>['runs']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTasksTaskIDRunsRunIDKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.tasks>['runs']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tasks(params).runs(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTasksTaskIDRunsRunID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tasks>['runs']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  params2: Parameters<ReturnType<typeof client.tasks>['runs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.tasks>['runs']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.tasks>['runs']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTasksTaskIDRunsRunIDKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.tasks>['runs']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tasks(params).runs(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteTasksTaskIDRunsRunIDKey() {
  return ['tasks', '/tasks/{taskID}/runs/{runID}', 'DELETE'] as const
}

export function useDeleteTasksTaskIDRunsRunID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tasks>['runs']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  params2: Parameters<ReturnType<typeof client.tasks>['runs']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.tasks>['runs']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.tasks>['runs']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.tasks>['runs']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteTasksTaskIDRunsRunIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.tasks>['runs']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.tasks>['runs']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.tasks>['runs']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.tasks>['runs']>['delete']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.tasks>['runs']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .tasks(params)
          .runs(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTasksTaskIDRunsRunIDRetryKey() {
  return ['tasks', '/tasks/{taskID}/runs/{runID}/retry', 'POST'] as const
}

export function usePostTasksTaskIDRunsRunIDRetry<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.tasks>['runs']>['retry']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  params2: Parameters<ReturnType<typeof client.tasks>['runs']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.tasks>['runs']>['retry']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.tasks>['runs']>['retry']['post']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.tasks>['runs']>['retry']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTasksTaskIDRunsRunIDRetryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.tasks>['runs']>['retry']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.tasks>['runs']>['retry']['post']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.tasks>['runs']>['retry']['post']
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
              ReturnType<ReturnType<typeof client.tasks>['runs']>['retry']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.tasks>['runs']>['retry']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .tasks(params)
          .runs(params2)
          .retry.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTasksTaskIDLogsKey(params: Parameters<typeof client.tasks>[0]) {
  return ['tasks', '/tasks/{taskID}/logs', params] as const
}

export function useGetTasksTaskIDLogs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['logs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['logs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tasks>['logs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTasksTaskIDLogsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['logs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tasks(params).logs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTasksTaskIDLogs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['logs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['logs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tasks>['logs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTasksTaskIDLogsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['logs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tasks(params).logs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTasksTaskIDRunsRunIDLogsKey(
  params: Parameters<typeof client.tasks>[0],
  params2: Parameters<ReturnType<typeof client.tasks>['runs']>[0],
) {
  return ['tasks', '/tasks/{taskID}/runs/{runID}/logs', params, params2] as const
}

export function useGetTasksTaskIDRunsRunIDLogs<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.tasks>['runs']>['logs']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  params2: Parameters<ReturnType<typeof client.tasks>['runs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.tasks>['runs']>['logs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.tasks>['runs']>['logs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTasksTaskIDRunsRunIDLogsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.tasks>['runs']>['logs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tasks(params).runs(params2).logs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTasksTaskIDRunsRunIDLogs<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.tasks>['runs']>['logs']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  params2: Parameters<ReturnType<typeof client.tasks>['runs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.tasks>['runs']>['logs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.tasks>['runs']>['logs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTasksTaskIDRunsRunIDLogsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.tasks>['runs']>['logs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tasks(params).runs(params2).logs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTasksTaskIDLabelsKey(params: Parameters<typeof client.tasks>[0]) {
  return ['tasks', '/tasks/{taskID}/labels', params] as const
}

export function useGetTasksTaskIDLabels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['labels']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['labels']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tasks>['labels']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTasksTaskIDLabelsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['labels']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tasks(params).labels.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTasksTaskIDLabels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['labels']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['labels']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tasks>['labels']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTasksTaskIDLabelsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['labels']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tasks(params).labels.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTasksTaskIDLabelsKey() {
  return ['tasks', '/tasks/{taskID}/labels', 'POST'] as const
}

export function usePostTasksTaskIDLabels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['labels']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['labels']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tasks>['labels']['post']>[0]
        options?: Parameters<ReturnType<typeof client.tasks>['labels']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTasksTaskIDLabelsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['labels']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tasks>['labels']['post']>[0]
        options?: Parameters<ReturnType<typeof client.tasks>['labels']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.tasks>['labels']['post']>[0]
            options?: Parameters<ReturnType<typeof client.tasks>['labels']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.tasks(params).labels.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteTasksTaskIDLabelsLabelIDKey() {
  return ['tasks', '/tasks/{taskID}/labels/{labelID}', 'DELETE'] as const
}

export function useDeleteTasksTaskIDLabelsLabelID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tasks>['labels']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  params2: Parameters<ReturnType<typeof client.tasks>['labels']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.tasks>['labels']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.tasks>['labels']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.tasks>['labels']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteTasksTaskIDLabelsLabelIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.tasks>['labels']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.tasks>['labels']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.tasks>['labels']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.tasks>['labels']>['delete']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.tasks>['labels']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .tasks(params)
          .labels(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetFlagsKey() {
  return ['flags', '/flags'] as const
}

export function useGetFlags<
  TError = Exclude<Awaited<ReturnType<typeof client.flags.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.flags.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.flags.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey = enabled !== false ? (customKey === undefined ? getGetFlagsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.flags.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.flags.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFlags<
  TError = Exclude<Awaited<ReturnType<typeof client.flags.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.flags.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.flags.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey = enabled !== false ? (customKey === undefined ? getGetFlagsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.flags.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.flags.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMeKey() {
  return ['me', '/me'] as const
}

export function useGetMe<
  TError = Exclude<Awaited<ReturnType<typeof client.me.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.me.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey = enabled !== false ? (customKey === undefined ? getGetMeKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'], TError>(
      swrKey,
      async () => {
        const { data, error } = await client.me.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMe<
  TError = Exclude<Awaited<ReturnType<typeof client.me.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.me.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey = enabled !== false ? (customKey === undefined ? getGetMeKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.me.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutMePasswordKey() {
  return ['me', '/me/password', 'PUT'] as const
}

export function usePutMePassword<
  TError = Exclude<Awaited<ReturnType<typeof client.me.password.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.me.password.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.me.password.put>[0]
      options?: Parameters<typeof client.me.password.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutMePasswordKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.me.password.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.me.password.put>[0]
        options?: Parameters<typeof client.me.password.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.me.password.put>[0]
            options?: Parameters<typeof client.me.password.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.me.password.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTasksTaskIDMembersKey(params: Parameters<typeof client.tasks>[0]) {
  return ['tasks', '/tasks/{taskID}/members', params] as const
}

export function useGetTasksTaskIDMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['members']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tasks>['members']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTasksTaskIDMembersKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['members']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tasks(params).members.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTasksTaskIDMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['members']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tasks>['members']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTasksTaskIDMembersKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['members']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tasks(params).members.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTasksTaskIDMembersKey() {
  return ['tasks', '/tasks/{taskID}/members', 'POST'] as const
}

export function usePostTasksTaskIDMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['members']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['members']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tasks>['members']['post']>[0]
        options?: Parameters<ReturnType<typeof client.tasks>['members']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTasksTaskIDMembersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['members']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tasks>['members']['post']>[0]
        options?: Parameters<ReturnType<typeof client.tasks>['members']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.tasks>['members']['post']>[0]
            options?: Parameters<ReturnType<typeof client.tasks>['members']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.tasks(params).members.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteTasksTaskIDMembersUserIDKey() {
  return ['tasks', '/tasks/{taskID}/members/{userID}', 'DELETE'] as const
}

export function useDeleteTasksTaskIDMembersUserID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tasks>['members']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  params2: Parameters<ReturnType<typeof client.tasks>['members']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.tasks>['members']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.tasks>['members']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.tasks>['members']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteTasksTaskIDMembersUserIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.tasks>['members']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.tasks>['members']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.tasks>['members']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.tasks>['members']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.tasks>['members']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .tasks(params)
          .members(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTasksTaskIDOwnersKey(params: Parameters<typeof client.tasks>[0]) {
  return ['tasks', '/tasks/{taskID}/owners', params] as const
}

export function useGetTasksTaskIDOwners<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['owners']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['owners']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tasks>['owners']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTasksTaskIDOwnersKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['owners']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tasks(params).owners.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTasksTaskIDOwners<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['owners']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['owners']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tasks>['owners']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTasksTaskIDOwnersKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['owners']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tasks(params).owners.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTasksTaskIDOwnersKey() {
  return ['tasks', '/tasks/{taskID}/owners', 'POST'] as const
}

export function usePostTasksTaskIDOwners<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['owners']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['owners']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tasks>['owners']['post']>[0]
        options?: Parameters<ReturnType<typeof client.tasks>['owners']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTasksTaskIDOwnersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['owners']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tasks>['owners']['post']>[0]
        options?: Parameters<ReturnType<typeof client.tasks>['owners']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.tasks>['owners']['post']>[0]
            options?: Parameters<ReturnType<typeof client.tasks>['owners']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.tasks(params).owners.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteTasksTaskIDOwnersUserIDKey() {
  return ['tasks', '/tasks/{taskID}/owners/{userID}', 'DELETE'] as const
}

export function useDeleteTasksTaskIDOwnersUserID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tasks>['owners']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  params2: Parameters<ReturnType<typeof client.tasks>['owners']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.tasks>['owners']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.tasks>['owners']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.tasks>['owners']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteTasksTaskIDOwnersUserIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.tasks>['owners']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.tasks>['owners']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.tasks>['owners']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.tasks>['owners']>['delete']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.tasks>['owners']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .tasks(params)
          .owners(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutUsersUserIDPasswordKey() {
  return ['users', '/users/{userID}/password', 'PUT'] as const
}

export function usePutUsersUserIDPassword<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['password']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['password']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users>['password']['put']>[0]
        options?: Parameters<ReturnType<typeof client.users>['password']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutUsersUserIDPasswordKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['password']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users>['password']['put']>[0]
        options?: Parameters<ReturnType<typeof client.users>['password']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.users>['password']['put']>[0]
            options?: Parameters<ReturnType<typeof client.users>['password']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.users(params).password.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUsersUserIDPasswordKey() {
  return ['users', '/users/{userID}/password', 'POST'] as const
}

export function usePostUsersUserIDPassword<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['password']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['password']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users>['password']['post']>[0]
        options?: Parameters<ReturnType<typeof client.users>['password']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsersUserIDPasswordKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['password']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users>['password']['post']>[0]
        options?: Parameters<ReturnType<typeof client.users>['password']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.users>['password']['post']>[0]
            options?: Parameters<ReturnType<typeof client.users>['password']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.users(params).password.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetChecksKey(options: Parameters<typeof client.checks.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['checks', '/checks', keyArgs] as const
}

export function useGetChecks<
  TError = Exclude<Awaited<ReturnType<typeof client.checks.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.checks.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.checks.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetChecksKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.checks.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.checks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetChecks<
  TError = Exclude<Awaited<ReturnType<typeof client.checks.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.checks.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.checks.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetChecksKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.checks.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.checks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostChecksKey() {
  return ['checks', '/checks', 'POST'] as const
}

export function usePostChecks<
  TError = Exclude<Awaited<ReturnType<typeof client.checks.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.checks.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.checks.post>[0]
      options?: Parameters<typeof client.checks.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostChecksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.checks.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.checks.post>[0]
        options?: Parameters<typeof client.checks.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.checks.post>[0]
            options?: Parameters<typeof client.checks.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.checks.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetChecksCheckIDKey(params: Parameters<typeof client.checks>[0]) {
  return ['checks', '/checks/{checkID}', params] as const
}

export function useGetChecksCheckID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.checks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.checks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.checks>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.checks>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetChecksCheckIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.checks>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.checks(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetChecksCheckID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.checks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.checks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.checks>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.checks>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetChecksCheckIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.checks>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.checks(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutChecksCheckIDKey() {
  return ['checks', '/checks/{checkID}', 'PUT'] as const
}

export function usePutChecksCheckID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.checks>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.checks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.checks>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.checks>['put']>[0]
        options?: Parameters<ReturnType<typeof client.checks>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutChecksCheckIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.checks>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.checks>['put']>[0]
        options?: Parameters<ReturnType<typeof client.checks>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.checks>['put']>[0]
            options?: Parameters<ReturnType<typeof client.checks>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.checks(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteChecksCheckIDKey() {
  return ['checks', '/checks/{checkID}', 'DELETE'] as const
}

export function useDeleteChecksCheckID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.checks>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.checks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.checks>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.checks>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.checks>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteChecksCheckIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.checks>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.checks>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.checks>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.checks>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.checks>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.checks(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchChecksCheckIDKey() {
  return ['checks', '/checks/{checkID}', 'PATCH'] as const
}

export function usePatchChecksCheckID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.checks>['patch']>>['error'], null>,
>(
  params: Parameters<typeof client.checks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.checks>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.checks>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.checks>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchChecksCheckIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.checks>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.checks>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.checks>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.checks>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.checks>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.checks(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetChecksCheckIDLabelsKey(params: Parameters<typeof client.checks>[0]) {
  return ['checks', '/checks/{checkID}/labels', params] as const
}

export function useGetChecksCheckIDLabels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.checks>['labels']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.checks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.checks>['labels']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.checks>['labels']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetChecksCheckIDLabelsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.checks>['labels']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.checks(params).labels.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetChecksCheckIDLabels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.checks>['labels']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.checks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.checks>['labels']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.checks>['labels']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetChecksCheckIDLabelsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.checks>['labels']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.checks(params).labels.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostChecksCheckIDLabelsKey() {
  return ['checks', '/checks/{checkID}/labels', 'POST'] as const
}

export function usePostChecksCheckIDLabels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.checks>['labels']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.checks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.checks>['labels']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.checks>['labels']['post']>[0]
        options?: Parameters<ReturnType<typeof client.checks>['labels']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostChecksCheckIDLabelsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.checks>['labels']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.checks>['labels']['post']>[0]
        options?: Parameters<ReturnType<typeof client.checks>['labels']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.checks>['labels']['post']>[0]
            options?: Parameters<ReturnType<typeof client.checks>['labels']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.checks(params).labels.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteChecksCheckIDLabelsLabelIDKey() {
  return ['checks', '/checks/{checkID}/labels/{labelID}', 'DELETE'] as const
}

export function useDeleteChecksCheckIDLabelsLabelID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.checks>['labels']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.checks>[0],
  params2: Parameters<ReturnType<typeof client.checks>['labels']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.checks>['labels']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.checks>['labels']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.checks>['labels']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteChecksCheckIDLabelsLabelIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.checks>['labels']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.checks>['labels']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.checks>['labels']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.checks>['labels']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.checks>['labels']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .checks(params)
          .labels(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetNotificationRulesKey(
  options: Parameters<typeof client.notificationRules.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['notificationRules', '/notificationRules', keyArgs] as const
}

export function useGetNotificationRules<
  TError = Exclude<Awaited<ReturnType<typeof client.notificationRules.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.notificationRules.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.notificationRules.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNotificationRulesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.notificationRules.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.notificationRules.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNotificationRules<
  TError = Exclude<Awaited<ReturnType<typeof client.notificationRules.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.notificationRules.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.notificationRules.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNotificationRulesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.notificationRules.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.notificationRules.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostNotificationRulesKey() {
  return ['notificationRules', '/notificationRules', 'POST'] as const
}

export function usePostNotificationRules<
  TError = Exclude<Awaited<ReturnType<typeof client.notificationRules.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.notificationRules.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.notificationRules.post>[0]
      options?: Parameters<typeof client.notificationRules.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostNotificationRulesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.notificationRules.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.notificationRules.post>[0]
        options?: Parameters<typeof client.notificationRules.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.notificationRules.post>[0]
            options?: Parameters<typeof client.notificationRules.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.notificationRules.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetChecksCheckIDQueryKey(params: Parameters<typeof client.checks>[0]) {
  return ['checks', '/checks/{checkID}/query', params] as const
}

export function useGetChecksCheckIDQuery<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.checks>['query']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.checks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.checks>['query']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.checks>['query']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetChecksCheckIDQueryKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.checks>['query']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.checks(params).query.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetChecksCheckIDQuery<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.checks>['query']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.checks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.checks>['query']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.checks>['query']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetChecksCheckIDQueryKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.checks>['query']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.checks(params).query.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetNotificationRulesRuleIDKey(
  params: Parameters<typeof client.notificationRules>[0],
) {
  return ['notificationRules', '/notificationRules/{ruleID}', params] as const
}

export function useGetNotificationRulesRuleID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notificationRules>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.notificationRules>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.notificationRules>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.notificationRules>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNotificationRulesRuleIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.notificationRules>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.notificationRules(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNotificationRulesRuleID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notificationRules>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.notificationRules>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.notificationRules>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.notificationRules>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNotificationRulesRuleIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.notificationRules>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.notificationRules(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutNotificationRulesRuleIDKey() {
  return ['notificationRules', '/notificationRules/{ruleID}', 'PUT'] as const
}

export function usePutNotificationRulesRuleID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notificationRules>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.notificationRules>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.notificationRules>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.notificationRules>['put']>[0]
        options?: Parameters<ReturnType<typeof client.notificationRules>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutNotificationRulesRuleIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.notificationRules>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.notificationRules>['put']>[0]
        options?: Parameters<ReturnType<typeof client.notificationRules>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.notificationRules>['put']>[0]
            options?: Parameters<ReturnType<typeof client.notificationRules>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.notificationRules(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteNotificationRulesRuleIDKey() {
  return ['notificationRules', '/notificationRules/{ruleID}', 'DELETE'] as const
}

export function useDeleteNotificationRulesRuleID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notificationRules>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.notificationRules>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.notificationRules>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.notificationRules>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.notificationRules>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteNotificationRulesRuleIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.notificationRules>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.notificationRules>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.notificationRules>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.notificationRules>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.notificationRules>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.notificationRules(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchNotificationRulesRuleIDKey() {
  return ['notificationRules', '/notificationRules/{ruleID}', 'PATCH'] as const
}

export function usePatchNotificationRulesRuleID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notificationRules>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.notificationRules>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.notificationRules>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.notificationRules>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.notificationRules>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchNotificationRulesRuleIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.notificationRules>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.notificationRules>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.notificationRules>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.notificationRules>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.notificationRules>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.notificationRules(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetNotificationRulesRuleIDLabelsKey(
  params: Parameters<typeof client.notificationRules>[0],
) {
  return ['notificationRules', '/notificationRules/{ruleID}/labels', params] as const
}

export function useGetNotificationRulesRuleIDLabels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notificationRules>['labels']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.notificationRules>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.notificationRules>['labels']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.notificationRules>['labels']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNotificationRulesRuleIDLabelsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.notificationRules>['labels']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.notificationRules(params).labels.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNotificationRulesRuleIDLabels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notificationRules>['labels']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.notificationRules>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.notificationRules>['labels']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.notificationRules>['labels']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNotificationRulesRuleIDLabelsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.notificationRules>['labels']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.notificationRules(params).labels.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostNotificationRulesRuleIDLabelsKey() {
  return ['notificationRules', '/notificationRules/{ruleID}/labels', 'POST'] as const
}

export function usePostNotificationRulesRuleIDLabels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notificationRules>['labels']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.notificationRules>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.notificationRules>['labels']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.notificationRules>['labels']['post']>[0]
        options?: Parameters<ReturnType<typeof client.notificationRules>['labels']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostNotificationRulesRuleIDLabelsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.notificationRules>['labels']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.notificationRules>['labels']['post']>[0]
        options?: Parameters<ReturnType<typeof client.notificationRules>['labels']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.notificationRules>['labels']['post']>[0]
            options?: Parameters<ReturnType<typeof client.notificationRules>['labels']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .notificationRules(params)
          .labels.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteNotificationRulesRuleIDLabelsLabelIDKey() {
  return ['notificationRules', '/notificationRules/{ruleID}/labels/{labelID}', 'DELETE'] as const
}

export function useDeleteNotificationRulesRuleIDLabelsLabelID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.notificationRules>['labels']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.notificationRules>[0],
  params2: Parameters<ReturnType<typeof client.notificationRules>['labels']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.notificationRules>['labels']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.notificationRules>['labels']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.notificationRules>['labels']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteNotificationRulesRuleIDLabelsLabelIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.notificationRules>['labels']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.notificationRules>['labels']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.notificationRules>['labels']>['delete']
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
              ReturnType<ReturnType<typeof client.notificationRules>['labels']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.notificationRules>['labels']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .notificationRules(params)
          .labels(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetNotificationRulesRuleIDQueryKey(
  params: Parameters<typeof client.notificationRules>[0],
) {
  return ['notificationRules', '/notificationRules/{ruleID}/query', params] as const
}

export function useGetNotificationRulesRuleIDQuery<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notificationRules>['query']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.notificationRules>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.notificationRules>['query']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.notificationRules>['query']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNotificationRulesRuleIDQueryKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.notificationRules>['query']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.notificationRules(params).query.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNotificationRulesRuleIDQuery<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notificationRules>['query']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.notificationRules>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.notificationRules>['query']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.notificationRules>['query']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNotificationRulesRuleIDQueryKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.notificationRules>['query']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.notificationRules(params).query.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetNotificationEndpointsKey(
  options: Parameters<typeof client.notificationEndpoints.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['notificationEndpoints', '/notificationEndpoints', keyArgs] as const
}

export function useGetNotificationEndpoints<
  TError = Exclude<Awaited<ReturnType<typeof client.notificationEndpoints.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.notificationEndpoints.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.notificationEndpoints.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNotificationEndpointsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.notificationEndpoints.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.notificationEndpoints.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNotificationEndpoints<
  TError = Exclude<Awaited<ReturnType<typeof client.notificationEndpoints.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.notificationEndpoints.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.notificationEndpoints.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNotificationEndpointsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.notificationEndpoints.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.notificationEndpoints.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostNotificationEndpointsKey() {
  return ['notificationEndpoints', '/notificationEndpoints', 'POST'] as const
}

export function usePostNotificationEndpoints<
  TError = Exclude<Awaited<ReturnType<typeof client.notificationEndpoints.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.notificationEndpoints.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.notificationEndpoints.post>[0]
      options?: Parameters<typeof client.notificationEndpoints.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostNotificationEndpointsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.notificationEndpoints.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.notificationEndpoints.post>[0]
        options?: Parameters<typeof client.notificationEndpoints.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.notificationEndpoints.post>[0]
            options?: Parameters<typeof client.notificationEndpoints.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.notificationEndpoints.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetNotificationEndpointsEndpointIDKey(
  params: Parameters<typeof client.notificationEndpoints>[0],
) {
  return ['notificationEndpoints', '/notificationEndpoints/{endpointID}', params] as const
}

export function useGetNotificationEndpointsEndpointID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notificationEndpoints>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.notificationEndpoints>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.notificationEndpoints>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.notificationEndpoints>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNotificationEndpointsEndpointIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.notificationEndpoints>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.notificationEndpoints(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNotificationEndpointsEndpointID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notificationEndpoints>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.notificationEndpoints>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.notificationEndpoints>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.notificationEndpoints>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNotificationEndpointsEndpointIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.notificationEndpoints>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.notificationEndpoints(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutNotificationEndpointsEndpointIDKey() {
  return ['notificationEndpoints', '/notificationEndpoints/{endpointID}', 'PUT'] as const
}

export function usePutNotificationEndpointsEndpointID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notificationEndpoints>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.notificationEndpoints>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.notificationEndpoints>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.notificationEndpoints>['put']>[0]
        options?: Parameters<ReturnType<typeof client.notificationEndpoints>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutNotificationEndpointsEndpointIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.notificationEndpoints>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.notificationEndpoints>['put']>[0]
        options?: Parameters<ReturnType<typeof client.notificationEndpoints>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.notificationEndpoints>['put']>[0]
            options?: Parameters<ReturnType<typeof client.notificationEndpoints>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .notificationEndpoints(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteNotificationEndpointsEndpointIDKey() {
  return ['notificationEndpoints', '/notificationEndpoints/{endpointID}', 'DELETE'] as const
}

export function useDeleteNotificationEndpointsEndpointID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notificationEndpoints>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.notificationEndpoints>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.notificationEndpoints>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.notificationEndpoints>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.notificationEndpoints>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteNotificationEndpointsEndpointIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.notificationEndpoints>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.notificationEndpoints>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.notificationEndpoints>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.notificationEndpoints>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.notificationEndpoints>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .notificationEndpoints(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchNotificationEndpointsEndpointIDKey() {
  return ['notificationEndpoints', '/notificationEndpoints/{endpointID}', 'PATCH'] as const
}

export function usePatchNotificationEndpointsEndpointID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notificationEndpoints>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.notificationEndpoints>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.notificationEndpoints>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.notificationEndpoints>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.notificationEndpoints>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchNotificationEndpointsEndpointIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.notificationEndpoints>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.notificationEndpoints>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.notificationEndpoints>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.notificationEndpoints>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.notificationEndpoints>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .notificationEndpoints(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetNotificationEndpointsEndpointIDLabelsKey(
  params: Parameters<typeof client.notificationEndpoints>[0],
) {
  return ['notificationEndpoints', '/notificationEndpoints/{endpointID}/labels', params] as const
}

export function useGetNotificationEndpointsEndpointIDLabels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notificationEndpoints>['labels']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.notificationEndpoints>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.notificationEndpoints>['labels']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.notificationEndpoints>['labels']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNotificationEndpointsEndpointIDLabelsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.notificationEndpoints>['labels']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.notificationEndpoints(params).labels.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNotificationEndpointsEndpointIDLabels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notificationEndpoints>['labels']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.notificationEndpoints>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.notificationEndpoints>['labels']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.notificationEndpoints>['labels']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNotificationEndpointsEndpointIDLabelsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.notificationEndpoints>['labels']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.notificationEndpoints(params).labels.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostNotificationEndpointsEndpointIDLabelsKey() {
  return ['notificationEndpoints', '/notificationEndpoints/{endpointID}/labels', 'POST'] as const
}

export function usePostNotificationEndpointsEndpointIDLabels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notificationEndpoints>['labels']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.notificationEndpoints>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.notificationEndpoints>['labels']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.notificationEndpoints>['labels']['post']>[0]
        options?: Parameters<ReturnType<typeof client.notificationEndpoints>['labels']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostNotificationEndpointsEndpointIDLabelsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.notificationEndpoints>['labels']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.notificationEndpoints>['labels']['post']>[0]
        options?: Parameters<ReturnType<typeof client.notificationEndpoints>['labels']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.notificationEndpoints>['labels']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.notificationEndpoints>['labels']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .notificationEndpoints(params)
          .labels.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteNotificationEndpointsEndpointIDLabelsLabelIDKey() {
  return [
    'notificationEndpoints',
    '/notificationEndpoints/{endpointID}/labels/{labelID}',
    'DELETE',
  ] as const
}

export function useDeleteNotificationEndpointsEndpointIDLabelsLabelID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.notificationEndpoints>['labels']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.notificationEndpoints>[0],
  params2: Parameters<ReturnType<typeof client.notificationEndpoints>['labels']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.notificationEndpoints>['labels']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.notificationEndpoints>['labels']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.notificationEndpoints>['labels']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteNotificationEndpointsEndpointIDLabelsLabelIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.notificationEndpoints>['labels']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.notificationEndpoints>['labels']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.notificationEndpoints>['labels']>['delete']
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
              ReturnType<ReturnType<typeof client.notificationEndpoints>['labels']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.notificationEndpoints>['labels']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .notificationEndpoints(params)
          .labels(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAuthorizationsKey(options?: Parameters<typeof client.authorizations.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['authorizations', '/authorizations', keyArgs] as const
}

export function useGetAuthorizations<
  TError = Exclude<Awaited<ReturnType<typeof client.authorizations.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.authorizations.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.authorizations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAuthorizationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.authorizations.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.authorizations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAuthorizations<
  TError = Exclude<Awaited<ReturnType<typeof client.authorizations.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.authorizations.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.authorizations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAuthorizationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.authorizations.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.authorizations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAuthorizationsKey() {
  return ['authorizations', '/authorizations', 'POST'] as const
}

export function usePostAuthorizations<
  TError = Exclude<Awaited<ReturnType<typeof client.authorizations.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.authorizations.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.authorizations.post>[0]
      options?: Parameters<typeof client.authorizations.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAuthorizationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.authorizations.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.authorizations.post>[0]
        options?: Parameters<typeof client.authorizations.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.authorizations.post>[0]
            options?: Parameters<typeof client.authorizations.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.authorizations.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAuthorizationsAuthIDKey(params: Parameters<typeof client.authorizations>[0]) {
  return ['authorizations', '/authorizations/{authID}', params] as const
}

export function useGetAuthorizationsAuthID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.authorizations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.authorizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.authorizations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.authorizations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAuthorizationsAuthIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.authorizations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.authorizations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAuthorizationsAuthID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.authorizations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.authorizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.authorizations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.authorizations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAuthorizationsAuthIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.authorizations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.authorizations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteAuthorizationsAuthIDKey() {
  return ['authorizations', '/authorizations/{authID}', 'DELETE'] as const
}

export function useDeleteAuthorizationsAuthID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.authorizations>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.authorizations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.authorizations>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.authorizations>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.authorizations>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAuthorizationsAuthIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.authorizations>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.authorizations>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.authorizations>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.authorizations>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.authorizations>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.authorizations(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchAuthorizationsAuthIDKey() {
  return ['authorizations', '/authorizations/{authID}', 'PATCH'] as const
}

export function usePatchAuthorizationsAuthID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.authorizations>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.authorizations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.authorizations>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.authorizations>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.authorizations>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchAuthorizationsAuthIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.authorizations>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.authorizations>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.authorizations>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.authorizations>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.authorizations>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.authorizations(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDebugPprofAllKey(options?: Parameters<typeof client.debug.pprof.all.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['debug', '/debug/pprof/all', keyArgs] as const
}

export function useGetDebugPprofAll<
  TError = Exclude<Awaited<ReturnType<typeof client.debug.pprof.all.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.debug.pprof.all.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.debug.pprof.all.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDebugPprofAllKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.debug.pprof.all.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.debug.pprof.all.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDebugPprofAll<
  TError = Exclude<Awaited<ReturnType<typeof client.debug.pprof.all.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.debug.pprof.all.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.debug.pprof.all.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDebugPprofAllKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.debug.pprof.all.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.debug.pprof.all.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDebugPprofAllocsKey(
  options?: Parameters<typeof client.debug.pprof.allocs.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['debug', '/debug/pprof/allocs', keyArgs] as const
}

export function useGetDebugPprofAllocs<
  TError = Exclude<Awaited<ReturnType<typeof client.debug.pprof.allocs.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.debug.pprof.allocs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.debug.pprof.allocs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDebugPprofAllocsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.debug.pprof.allocs.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.debug.pprof.allocs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDebugPprofAllocs<
  TError = Exclude<Awaited<ReturnType<typeof client.debug.pprof.allocs.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.debug.pprof.allocs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.debug.pprof.allocs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDebugPprofAllocsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.debug.pprof.allocs.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.debug.pprof.allocs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDebugPprofBlockKey(
  options?: Parameters<typeof client.debug.pprof.block.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['debug', '/debug/pprof/block', keyArgs] as const
}

export function useGetDebugPprofBlock<
  TError = Exclude<Awaited<ReturnType<typeof client.debug.pprof.block.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.debug.pprof.block.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.debug.pprof.block.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDebugPprofBlockKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.debug.pprof.block.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.debug.pprof.block.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDebugPprofBlock<
  TError = Exclude<Awaited<ReturnType<typeof client.debug.pprof.block.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.debug.pprof.block.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.debug.pprof.block.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDebugPprofBlockKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.debug.pprof.block.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.debug.pprof.block.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDebugPprofCmdlineKey() {
  return ['debug', '/debug/pprof/cmdline'] as const
}

export function useGetDebugPprofCmdline<
  TError = Exclude<Awaited<ReturnType<typeof client.debug.pprof.cmdline.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.debug.pprof.cmdline.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.debug.pprof.cmdline.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetDebugPprofCmdlineKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.debug.pprof.cmdline.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.debug.pprof.cmdline.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDebugPprofCmdline<
  TError = Exclude<Awaited<ReturnType<typeof client.debug.pprof.cmdline.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.debug.pprof.cmdline.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.debug.pprof.cmdline.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetDebugPprofCmdlineKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.debug.pprof.cmdline.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.debug.pprof.cmdline.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDebugPprofGoroutineKey(
  options?: Parameters<typeof client.debug.pprof.goroutine.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['debug', '/debug/pprof/goroutine', keyArgs] as const
}

export function useGetDebugPprofGoroutine<
  TError = Exclude<Awaited<ReturnType<typeof client.debug.pprof.goroutine.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.debug.pprof.goroutine.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.debug.pprof.goroutine.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDebugPprofGoroutineKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.debug.pprof.goroutine.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.debug.pprof.goroutine.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDebugPprofGoroutine<
  TError = Exclude<Awaited<ReturnType<typeof client.debug.pprof.goroutine.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.debug.pprof.goroutine.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.debug.pprof.goroutine.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDebugPprofGoroutineKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.debug.pprof.goroutine.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.debug.pprof.goroutine.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDebugPprofHeapKey(
  options?: Parameters<typeof client.debug.pprof.heap.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['debug', '/debug/pprof/heap', keyArgs] as const
}

export function useGetDebugPprofHeap<
  TError = Exclude<Awaited<ReturnType<typeof client.debug.pprof.heap.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.debug.pprof.heap.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.debug.pprof.heap.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDebugPprofHeapKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.debug.pprof.heap.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.debug.pprof.heap.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDebugPprofHeap<
  TError = Exclude<Awaited<ReturnType<typeof client.debug.pprof.heap.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.debug.pprof.heap.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.debug.pprof.heap.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDebugPprofHeapKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.debug.pprof.heap.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.debug.pprof.heap.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDebugPprofMutexKey(
  options?: Parameters<typeof client.debug.pprof.mutex.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['debug', '/debug/pprof/mutex', keyArgs] as const
}

export function useGetDebugPprofMutex<
  TError = Exclude<Awaited<ReturnType<typeof client.debug.pprof.mutex.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.debug.pprof.mutex.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.debug.pprof.mutex.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDebugPprofMutexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.debug.pprof.mutex.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.debug.pprof.mutex.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDebugPprofMutex<
  TError = Exclude<Awaited<ReturnType<typeof client.debug.pprof.mutex.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.debug.pprof.mutex.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.debug.pprof.mutex.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDebugPprofMutexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.debug.pprof.mutex.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.debug.pprof.mutex.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDebugPprofProfileKey(
  options?: Parameters<typeof client.debug.pprof.profile.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['debug', '/debug/pprof/profile', keyArgs] as const
}

export function useGetDebugPprofProfile<
  TError = Exclude<Awaited<ReturnType<typeof client.debug.pprof.profile.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.debug.pprof.profile.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.debug.pprof.profile.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDebugPprofProfileKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.debug.pprof.profile.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.debug.pprof.profile.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDebugPprofProfile<
  TError = Exclude<Awaited<ReturnType<typeof client.debug.pprof.profile.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.debug.pprof.profile.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.debug.pprof.profile.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDebugPprofProfileKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.debug.pprof.profile.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.debug.pprof.profile.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDebugPprofThreadcreateKey(
  options?: Parameters<typeof client.debug.pprof.threadcreate.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['debug', '/debug/pprof/threadcreate', keyArgs] as const
}

export function useGetDebugPprofThreadcreate<
  TError = Exclude<Awaited<ReturnType<typeof client.debug.pprof.threadcreate.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.debug.pprof.threadcreate.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.debug.pprof.threadcreate.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDebugPprofThreadcreateKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.debug.pprof.threadcreate.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.debug.pprof.threadcreate.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDebugPprofThreadcreate<
  TError = Exclude<Awaited<ReturnType<typeof client.debug.pprof.threadcreate.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.debug.pprof.threadcreate.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.debug.pprof.threadcreate.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDebugPprofThreadcreateKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.debug.pprof.threadcreate.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.debug.pprof.threadcreate.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDebugPprofTraceKey(
  options?: Parameters<typeof client.debug.pprof.trace.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['debug', '/debug/pprof/trace', keyArgs] as const
}

export function useGetDebugPprofTrace<
  TError = Exclude<Awaited<ReturnType<typeof client.debug.pprof.trace.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.debug.pprof.trace.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.debug.pprof.trace.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDebugPprofTraceKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.debug.pprof.trace.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.debug.pprof.trace.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDebugPprofTrace<
  TError = Exclude<Awaited<ReturnType<typeof client.debug.pprof.trace.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.debug.pprof.trace.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.debug.pprof.trace.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDebugPprofTraceKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.debug.pprof.trace.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.debug.pprof.trace.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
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

export function getGetMetricsKey() {
  return ['metrics', '/metrics'] as const
}

export function useGetMetrics<
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.metrics.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.metrics.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetMetricsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.metrics.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.metrics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMetrics<
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.metrics.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.metrics.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetMetricsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.metrics.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.metrics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetReadyKey() {
  return ['ready', '/ready'] as const
}

export function useGetReady<
  TError = Exclude<Awaited<ReturnType<typeof client.ready.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.ready.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.ready.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey = enabled !== false ? (customKey === undefined ? getGetReadyKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.ready.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ready.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetReady<
  TError = Exclude<Awaited<ReturnType<typeof client.ready.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.ready.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.ready.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey = enabled !== false ? (customKey === undefined ? getGetReadyKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.ready.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ready.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUsersKey(options?: Parameters<typeof client.users.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users', keyArgs] as const
}

export function useGetUsers<
  TError = Exclude<Awaited<ReturnType<typeof client.users.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.users.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetUsersKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsers<
  TError = Exclude<Awaited<ReturnType<typeof client.users.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.users.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetUsersKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostUsersKey() {
  return ['users', '/users', 'POST'] as const
}

export function usePostUsers<
  TError = Exclude<Awaited<ReturnType<typeof client.users.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.users.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.users.post>[0]
      options?: Parameters<typeof client.users.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.users.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.users.post>[0]
        options?: Parameters<typeof client.users.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.users.post>[0]
            options?: Parameters<typeof client.users.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.users.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUsersUserIDKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{userID}', params] as const
}

export function useGetUsersUserID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetUsersUserIDKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersUserID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetUsersUserIDKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteUsersUserIDKey() {
  return ['users', '/users/{userID}', 'DELETE'] as const
}

export function useDeleteUsersUserID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.users>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.users>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteUsersUserIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.users>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.users>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.users>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.users>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.users(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchUsersUserIDKey() {
  return ['users', '/users/{userID}', 'PATCH'] as const
}

export function usePatchUsersUserID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['patch']>>['error'], null>,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.users>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchUsersUserIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.users>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.users>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.users>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.users(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSetupKey() {
  return ['setup', '/setup'] as const
}

export function useGetSetup<
  TError = Exclude<Awaited<ReturnType<typeof client.setup.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.setup.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.setup.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey = enabled !== false ? (customKey === undefined ? getGetSetupKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.setup.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.setup.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSetup<
  TError = Exclude<Awaited<ReturnType<typeof client.setup.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.setup.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.setup.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey = enabled !== false ? (customKey === undefined ? getGetSetupKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.setup.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.setup.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSetupKey() {
  return ['setup', '/setup', 'POST'] as const
}

export function usePostSetup<
  TError = Exclude<Awaited<ReturnType<typeof client.setup.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.setup.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.setup.post>[0]
      options?: Parameters<typeof client.setup.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSetupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.setup.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.setup.post>[0]
        options?: Parameters<typeof client.setup.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.setup.post>[0]
            options?: Parameters<typeof client.setup.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.setup.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetVariablesKey(options?: Parameters<typeof client.variables.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['variables', '/variables', keyArgs] as const
}

export function useGetVariables<
  TError = Exclude<Awaited<ReturnType<typeof client.variables.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.variables.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.variables.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVariablesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.variables.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.variables.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetVariables<
  TError = Exclude<Awaited<ReturnType<typeof client.variables.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.variables.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.variables.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVariablesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.variables.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.variables.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostVariablesKey() {
  return ['variables', '/variables', 'POST'] as const
}

export function usePostVariables<
  TError = Exclude<Awaited<ReturnType<typeof client.variables.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.variables.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.variables.post>[0]
      options?: Parameters<typeof client.variables.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostVariablesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.variables.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.variables.post>[0]
        options?: Parameters<typeof client.variables.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.variables.post>[0]
            options?: Parameters<typeof client.variables.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.variables.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetVariablesVariableIDKey(params: Parameters<typeof client.variables>[0]) {
  return ['variables', '/variables/{variableID}', params] as const
}

export function useGetVariablesVariableID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.variables>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.variables>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.variables>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.variables>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVariablesVariableIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.variables>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.variables(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetVariablesVariableID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.variables>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.variables>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.variables>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.variables>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVariablesVariableIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.variables>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.variables(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutVariablesVariableIDKey() {
  return ['variables', '/variables/{variableID}', 'PUT'] as const
}

export function usePutVariablesVariableID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.variables>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.variables>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.variables>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.variables>['put']>[0]
        options?: Parameters<ReturnType<typeof client.variables>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutVariablesVariableIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.variables>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.variables>['put']>[0]
        options?: Parameters<ReturnType<typeof client.variables>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.variables>['put']>[0]
            options?: Parameters<ReturnType<typeof client.variables>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.variables(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteVariablesVariableIDKey() {
  return ['variables', '/variables/{variableID}', 'DELETE'] as const
}

export function useDeleteVariablesVariableID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.variables>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.variables>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.variables>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.variables>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.variables>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteVariablesVariableIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.variables>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.variables>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.variables>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.variables>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.variables>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.variables(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchVariablesVariableIDKey() {
  return ['variables', '/variables/{variableID}', 'PATCH'] as const
}

export function usePatchVariablesVariableID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.variables>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.variables>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.variables>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.variables>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.variables>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchVariablesVariableIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.variables>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.variables>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.variables>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.variables>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.variables>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.variables(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSourcesKey(options?: Parameters<typeof client.sources.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sources', '/sources', keyArgs] as const
}

export function useGetSources<
  TError = Exclude<Awaited<ReturnType<typeof client.sources.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.sources.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.sources.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSourcesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.sources.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sources.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSources<
  TError = Exclude<Awaited<ReturnType<typeof client.sources.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.sources.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.sources.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSourcesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.sources.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sources.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSourcesKey() {
  return ['sources', '/sources', 'POST'] as const
}

export function usePostSources<
  TError = Exclude<Awaited<ReturnType<typeof client.sources.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.sources.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.sources.post>[0]
      options?: Parameters<typeof client.sources.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSourcesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.sources.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.sources.post>[0]
        options?: Parameters<typeof client.sources.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.sources.post>[0]
            options?: Parameters<typeof client.sources.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sources.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSourcesSourceIDKey(params: Parameters<typeof client.sources>[0]) {
  return ['sources', '/sources/{sourceID}', params] as const
}

export function useGetSourcesSourceID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sources>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.sources>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sources>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.sources>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSourcesSourceIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sources>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sources(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSourcesSourceID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sources>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.sources>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sources>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.sources>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSourcesSourceIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sources>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sources(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteSourcesSourceIDKey() {
  return ['sources', '/sources/{sourceID}', 'DELETE'] as const
}

export function useDeleteSourcesSourceID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sources>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.sources>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sources>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.sources>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.sources>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSourcesSourceIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sources>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.sources>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.sources>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.sources>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.sources>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.sources(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchSourcesSourceIDKey() {
  return ['sources', '/sources/{sourceID}', 'PATCH'] as const
}

export function usePatchSourcesSourceID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sources>['patch']>>['error'], null>,
>(
  params: Parameters<typeof client.sources>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sources>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.sources>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.sources>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchSourcesSourceIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sources>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.sources>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.sources>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.sources>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.sources>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.sources(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSourcesSourceIDHealthKey(params: Parameters<typeof client.sources>[0]) {
  return ['sources', '/sources/{sourceID}/health', params] as const
}

export function useGetSourcesSourceIDHealth<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sources>['health']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sources>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sources>['health']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.sources>['health']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSourcesSourceIDHealthKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sources>['health']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sources(params).health.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSourcesSourceIDHealth<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sources>['health']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sources>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sources>['health']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.sources>['health']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSourcesSourceIDHealthKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sources>['health']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sources(params).health.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSourcesSourceIDBucketsKey(
  params: Parameters<typeof client.sources>[0],
  options?: Parameters<ReturnType<typeof client.sources>['buckets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sources', '/sources/{sourceID}/buckets', params, keyArgs] as const
}

export function useGetSourcesSourceIDBuckets<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sources>['buckets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sources>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sources>['buckets']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.sources>['buckets']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSourcesSourceIDBucketsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sources>['buckets']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sources(params).buckets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSourcesSourceIDBuckets<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sources>['buckets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sources>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sources>['buckets']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.sources>['buckets']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSourcesSourceIDBucketsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sources>['buckets']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sources(params).buckets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetScrapersKey(options?: Parameters<typeof client.scrapers.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['scrapers', '/scrapers', keyArgs] as const
}

export function useGetScrapers<
  TError = Exclude<Awaited<ReturnType<typeof client.scrapers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.scrapers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.scrapers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetScrapersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.scrapers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.scrapers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetScrapers<
  TError = Exclude<Awaited<ReturnType<typeof client.scrapers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.scrapers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.scrapers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetScrapersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.scrapers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.scrapers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostScrapersKey() {
  return ['scrapers', '/scrapers', 'POST'] as const
}

export function usePostScrapers<
  TError = Exclude<Awaited<ReturnType<typeof client.scrapers.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.scrapers.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.scrapers.post>[0]
      options?: Parameters<typeof client.scrapers.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostScrapersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.scrapers.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.scrapers.post>[0]
        options?: Parameters<typeof client.scrapers.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.scrapers.post>[0]
            options?: Parameters<typeof client.scrapers.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.scrapers.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetScrapersScraperTargetIDKey(params: Parameters<typeof client.scrapers>[0]) {
  return ['scrapers', '/scrapers/{scraperTargetID}', params] as const
}

export function useGetScrapersScraperTargetID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.scrapers>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.scrapers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.scrapers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.scrapers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetScrapersScraperTargetIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.scrapers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.scrapers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetScrapersScraperTargetID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.scrapers>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.scrapers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.scrapers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.scrapers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetScrapersScraperTargetIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.scrapers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.scrapers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteScrapersScraperTargetIDKey() {
  return ['scrapers', '/scrapers/{scraperTargetID}', 'DELETE'] as const
}

export function useDeleteScrapersScraperTargetID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scrapers>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.scrapers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.scrapers>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.scrapers>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.scrapers>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteScrapersScraperTargetIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.scrapers>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.scrapers>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.scrapers>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.scrapers>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.scrapers>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.scrapers(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchScrapersScraperTargetIDKey() {
  return ['scrapers', '/scrapers/{scraperTargetID}', 'PATCH'] as const
}

export function usePatchScrapersScraperTargetID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.scrapers>['patch']>>['error'], null>,
>(
  params: Parameters<typeof client.scrapers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.scrapers>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.scrapers>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.scrapers>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchScrapersScraperTargetIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.scrapers>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.scrapers>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.scrapers>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.scrapers>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.scrapers>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.scrapers(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetScrapersScraperTargetIDLabelsKey(
  params: Parameters<typeof client.scrapers>[0],
) {
  return ['scrapers', '/scrapers/{scraperTargetID}/labels', params] as const
}

export function useGetScrapersScraperTargetIDLabels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scrapers>['labels']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.scrapers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.scrapers>['labels']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.scrapers>['labels']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetScrapersScraperTargetIDLabelsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.scrapers>['labels']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.scrapers(params).labels.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetScrapersScraperTargetIDLabels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scrapers>['labels']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.scrapers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.scrapers>['labels']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.scrapers>['labels']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetScrapersScraperTargetIDLabelsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.scrapers>['labels']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.scrapers(params).labels.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostScrapersScraperTargetIDLabelsKey() {
  return ['scrapers', '/scrapers/{scraperTargetID}/labels', 'POST'] as const
}

export function usePostScrapersScraperTargetIDLabels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scrapers>['labels']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.scrapers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.scrapers>['labels']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.scrapers>['labels']['post']>[0]
        options?: Parameters<ReturnType<typeof client.scrapers>['labels']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostScrapersScraperTargetIDLabelsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.scrapers>['labels']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.scrapers>['labels']['post']>[0]
        options?: Parameters<ReturnType<typeof client.scrapers>['labels']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.scrapers>['labels']['post']>[0]
            options?: Parameters<ReturnType<typeof client.scrapers>['labels']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.scrapers(params).labels.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteScrapersScraperTargetIDLabelsLabelIDKey() {
  return ['scrapers', '/scrapers/{scraperTargetID}/labels/{labelID}', 'DELETE'] as const
}

export function useDeleteScrapersScraperTargetIDLabelsLabelID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.scrapers>['labels']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.scrapers>[0],
  params2: Parameters<ReturnType<typeof client.scrapers>['labels']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.scrapers>['labels']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.scrapers>['labels']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.scrapers>['labels']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteScrapersScraperTargetIDLabelsLabelIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.scrapers>['labels']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.scrapers>['labels']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.scrapers>['labels']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.scrapers>['labels']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.scrapers>['labels']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .scrapers(params)
          .labels(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetScrapersScraperTargetIDMembersKey(
  params: Parameters<typeof client.scrapers>[0],
) {
  return ['scrapers', '/scrapers/{scraperTargetID}/members', params] as const
}

export function useGetScrapersScraperTargetIDMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scrapers>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.scrapers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.scrapers>['members']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.scrapers>['members']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetScrapersScraperTargetIDMembersKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.scrapers>['members']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.scrapers(params).members.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetScrapersScraperTargetIDMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scrapers>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.scrapers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.scrapers>['members']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.scrapers>['members']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetScrapersScraperTargetIDMembersKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.scrapers>['members']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.scrapers(params).members.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostScrapersScraperTargetIDMembersKey() {
  return ['scrapers', '/scrapers/{scraperTargetID}/members', 'POST'] as const
}

export function usePostScrapersScraperTargetIDMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scrapers>['members']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.scrapers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.scrapers>['members']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.scrapers>['members']['post']>[0]
        options?: Parameters<ReturnType<typeof client.scrapers>['members']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostScrapersScraperTargetIDMembersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.scrapers>['members']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.scrapers>['members']['post']>[0]
        options?: Parameters<ReturnType<typeof client.scrapers>['members']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.scrapers>['members']['post']>[0]
            options?: Parameters<ReturnType<typeof client.scrapers>['members']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.scrapers(params).members.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteScrapersScraperTargetIDMembersUserIDKey() {
  return ['scrapers', '/scrapers/{scraperTargetID}/members/{userID}', 'DELETE'] as const
}

export function useDeleteScrapersScraperTargetIDMembersUserID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.scrapers>['members']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.scrapers>[0],
  params2: Parameters<ReturnType<typeof client.scrapers>['members']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.scrapers>['members']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.scrapers>['members']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.scrapers>['members']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteScrapersScraperTargetIDMembersUserIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.scrapers>['members']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.scrapers>['members']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.scrapers>['members']>['delete']>[1]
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
              ReturnType<ReturnType<typeof client.scrapers>['members']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.scrapers>['members']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .scrapers(params)
          .members(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetScrapersScraperTargetIDOwnersKey(
  params: Parameters<typeof client.scrapers>[0],
) {
  return ['scrapers', '/scrapers/{scraperTargetID}/owners', params] as const
}

export function useGetScrapersScraperTargetIDOwners<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scrapers>['owners']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.scrapers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.scrapers>['owners']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.scrapers>['owners']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetScrapersScraperTargetIDOwnersKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.scrapers>['owners']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.scrapers(params).owners.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetScrapersScraperTargetIDOwners<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scrapers>['owners']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.scrapers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.scrapers>['owners']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.scrapers>['owners']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetScrapersScraperTargetIDOwnersKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.scrapers>['owners']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.scrapers(params).owners.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostScrapersScraperTargetIDOwnersKey() {
  return ['scrapers', '/scrapers/{scraperTargetID}/owners', 'POST'] as const
}

export function usePostScrapersScraperTargetIDOwners<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scrapers>['owners']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.scrapers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.scrapers>['owners']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.scrapers>['owners']['post']>[0]
        options?: Parameters<ReturnType<typeof client.scrapers>['owners']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostScrapersScraperTargetIDOwnersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.scrapers>['owners']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.scrapers>['owners']['post']>[0]
        options?: Parameters<ReturnType<typeof client.scrapers>['owners']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.scrapers>['owners']['post']>[0]
            options?: Parameters<ReturnType<typeof client.scrapers>['owners']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.scrapers(params).owners.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteScrapersScraperTargetIDOwnersUserIDKey() {
  return ['scrapers', '/scrapers/{scraperTargetID}/owners/{userID}', 'DELETE'] as const
}

export function useDeleteScrapersScraperTargetIDOwnersUserID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.scrapers>['owners']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.scrapers>[0],
  params2: Parameters<ReturnType<typeof client.scrapers>['owners']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.scrapers>['owners']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.scrapers>['owners']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.scrapers>['owners']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteScrapersScraperTargetIDOwnersUserIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.scrapers>['owners']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.scrapers>['owners']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.scrapers>['owners']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.scrapers>['owners']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.scrapers>['owners']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .scrapers(params)
          .owners(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBackupKvKey() {
  return ['backup', '/backup/kv'] as const
}

export function useGetBackupKv<
  TError = Exclude<Awaited<ReturnType<typeof client.backup.kv.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.backup.kv.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.backup.kv.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetBackupKvKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.backup.kv.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.backup.kv.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBackupKv<
  TError = Exclude<Awaited<ReturnType<typeof client.backup.kv.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.backup.kv.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.backup.kv.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetBackupKvKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.backup.kv.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.backup.kv.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBackupMetadataKey() {
  return ['backup', '/backup/metadata'] as const
}

export function useGetBackupMetadata<
  TError = Exclude<Awaited<ReturnType<typeof client.backup.metadata.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.backup.metadata.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.backup.metadata.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetBackupMetadataKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.backup.metadata.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.backup.metadata.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBackupMetadata<
  TError = Exclude<Awaited<ReturnType<typeof client.backup.metadata.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.backup.metadata.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.backup.metadata.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetBackupMetadataKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.backup.metadata.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.backup.metadata.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBackupShardsShardIDKey(
  params: Parameters<typeof client.backup.shards>[0],
  options?: Parameters<ReturnType<typeof client.backup.shards>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['backup', '/backup/shards/{shardID}', params, keyArgs] as const
}

export function useGetBackupShardsShardID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.backup.shards>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.backup.shards>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.backup.shards>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.backup.shards>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBackupShardsShardIDKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.backup.shards>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.backup.shards(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBackupShardsShardID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.backup.shards>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.backup.shards>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.backup.shards>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.backup.shards>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBackupShardsShardIDKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.backup.shards>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.backup.shards(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostRestoreKvKey() {
  return ['restore', '/restore/kv', 'POST'] as const
}

export function usePostRestoreKv<
  TError = Exclude<Awaited<ReturnType<typeof client.restore.kv.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.restore.kv.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.restore.kv.post>[0]
      options?: Parameters<typeof client.restore.kv.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRestoreKvKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.restore.kv.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.restore.kv.post>[0]
        options?: Parameters<typeof client.restore.kv.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.restore.kv.post>[0]
            options?: Parameters<typeof client.restore.kv.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.restore.kv.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostRestoreSqlKey() {
  return ['restore', '/restore/sql', 'POST'] as const
}

export function usePostRestoreSql<
  TError = Exclude<Awaited<ReturnType<typeof client.restore.sql.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.restore.sql.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.restore.sql.post>[0]
      options?: Parameters<typeof client.restore.sql.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRestoreSqlKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.restore.sql.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.restore.sql.post>[0]
        options?: Parameters<typeof client.restore.sql.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.restore.sql.post>[0]
            options?: Parameters<typeof client.restore.sql.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.restore.sql.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostRestoreBucketBucketIDKey() {
  return ['restore', '/restore/bucket/{bucketID}', 'POST'] as const
}

export function usePostRestoreBucketBucketID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.restore.bucket>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.restore.bucket>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.restore.bucket>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.restore.bucket>['post']>[0]
        options?: Parameters<ReturnType<typeof client.restore.bucket>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRestoreBucketBucketIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.restore.bucket>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.restore.bucket>['post']>[0]
        options?: Parameters<ReturnType<typeof client.restore.bucket>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.restore.bucket>['post']>[0]
            options?: Parameters<ReturnType<typeof client.restore.bucket>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.restore.bucket(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostRestoreBucketMetadataKey() {
  return ['restore', '/restore/bucketMetadata', 'POST'] as const
}

export function usePostRestoreBucketMetadata<
  TError = Exclude<Awaited<ReturnType<typeof client.restore.bucketMetadata.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.restore.bucketMetadata.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.restore.bucketMetadata.post>[0]
      options?: Parameters<typeof client.restore.bucketMetadata.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRestoreBucketMetadataKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.restore.bucketMetadata.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.restore.bucketMetadata.post>[0]
        options?: Parameters<typeof client.restore.bucketMetadata.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.restore.bucketMetadata.post>[0]
            options?: Parameters<typeof client.restore.bucketMetadata.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.restore.bucketMetadata.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostRestoreShardsShardIDKey() {
  return ['restore', '/restore/shards/{shardID}', 'POST'] as const
}

export function usePostRestoreShardsShardID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.restore.shards>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.restore.shards>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.restore.shards>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.restore.shards>['post']>[0]
        options?: Parameters<ReturnType<typeof client.restore.shards>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRestoreShardsShardIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.restore.shards>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.restore.shards>['post']>[0]
        options?: Parameters<ReturnType<typeof client.restore.shards>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.restore.shards>['post']>[0]
            options?: Parameters<ReturnType<typeof client.restore.shards>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.restore.shards(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetConfigKey() {
  return ['config', '/config'] as const
}

export function useGetConfig<
  TError = Exclude<Awaited<ReturnType<typeof client.config.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.config.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.config.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetConfigKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.config.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.config.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetConfig<
  TError = Exclude<Awaited<ReturnType<typeof client.config.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.config.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.config.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetConfigKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.config.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.config.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetRemotesKey(options: Parameters<typeof client.remotes.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['remotes', '/remotes', keyArgs] as const
}

export function useGetRemotes<
  TError = Exclude<Awaited<ReturnType<typeof client.remotes.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.remotes.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.remotes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRemotesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.remotes.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.remotes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRemotes<
  TError = Exclude<Awaited<ReturnType<typeof client.remotes.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.remotes.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.remotes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRemotesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.remotes.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.remotes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostRemotesKey() {
  return ['remotes', '/remotes', 'POST'] as const
}

export function usePostRemotes<
  TError = Exclude<Awaited<ReturnType<typeof client.remotes.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.remotes.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.remotes.post>[0]
      options?: Parameters<typeof client.remotes.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRemotesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.remotes.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.remotes.post>[0]
        options?: Parameters<typeof client.remotes.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.remotes.post>[0]
            options?: Parameters<typeof client.remotes.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.remotes.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRemotesRemoteIDKey(params: Parameters<typeof client.remotes>[0]) {
  return ['remotes', '/remotes/{remoteID}', params] as const
}

export function useGetRemotesRemoteID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.remotes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.remotes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.remotes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.remotes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRemotesRemoteIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.remotes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.remotes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRemotesRemoteID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.remotes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.remotes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.remotes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.remotes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRemotesRemoteIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.remotes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.remotes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteRemotesRemoteIDKey() {
  return ['remotes', '/remotes/{remoteID}', 'DELETE'] as const
}

export function useDeleteRemotesRemoteID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.remotes>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.remotes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.remotes>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.remotes>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.remotes>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteRemotesRemoteIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.remotes>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.remotes>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.remotes>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.remotes>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.remotes>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.remotes(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchRemotesRemoteIDKey() {
  return ['remotes', '/remotes/{remoteID}', 'PATCH'] as const
}

export function usePatchRemotesRemoteID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.remotes>['patch']>>['error'], null>,
>(
  params: Parameters<typeof client.remotes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.remotes>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.remotes>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.remotes>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchRemotesRemoteIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.remotes>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.remotes>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.remotes>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.remotes>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.remotes>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.remotes(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetReplicationsKey(options: Parameters<typeof client.replications.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['replications', '/replications', keyArgs] as const
}

export function useGetReplications<
  TError = Exclude<Awaited<ReturnType<typeof client.replications.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.replications.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.replications.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReplicationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.replications.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.replications.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetReplications<
  TError = Exclude<Awaited<ReturnType<typeof client.replications.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.replications.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.replications.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReplicationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.replications.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.replications.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostReplicationsKey() {
  return ['replications', '/replications', 'POST'] as const
}

export function usePostReplications<
  TError = Exclude<Awaited<ReturnType<typeof client.replications.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.replications.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.replications.post>[0]
      options?: Parameters<typeof client.replications.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostReplicationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.replications.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.replications.post>[0]
        options?: Parameters<typeof client.replications.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.replications.post>[0]
            options?: Parameters<typeof client.replications.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.replications.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetReplicationsReplicationIDKey(
  params: Parameters<typeof client.replications>[0],
) {
  return ['replications', '/replications/{replicationID}', params] as const
}

export function useGetReplicationsReplicationID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.replications>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.replications>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.replications>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.replications>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReplicationsReplicationIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.replications>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.replications(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetReplicationsReplicationID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.replications>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.replications>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.replications>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.replications>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReplicationsReplicationIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.replications>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.replications(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteReplicationsReplicationIDKey() {
  return ['replications', '/replications/{replicationID}', 'DELETE'] as const
}

export function useDeleteReplicationsReplicationID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.replications>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.replications>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.replications>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.replications>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.replications>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteReplicationsReplicationIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.replications>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.replications>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.replications>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.replications>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.replications>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.replications(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchReplicationsReplicationIDKey() {
  return ['replications', '/replications/{replicationID}', 'PATCH'] as const
}

export function usePatchReplicationsReplicationID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.replications>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.replications>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.replications>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.replications>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.replications>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchReplicationsReplicationIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.replications>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.replications>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.replications>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.replications>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.replications>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.replications(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostReplicationsReplicationIDValidateKey() {
  return ['replications', '/replications/{replicationID}/validate', 'POST'] as const
}

export function usePostReplicationsReplicationIDValidate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.replications>['validate']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.replications>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.replications>['validate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.replications>['validate']['post']>[0]
        options?: Parameters<ReturnType<typeof client.replications>['validate']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostReplicationsReplicationIDValidateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.replications>['validate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.replications>['validate']['post']>[0]
        options?: Parameters<ReturnType<typeof client.replications>['validate']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.replications>['validate']['post']>[0]
            options?: Parameters<ReturnType<typeof client.replications>['validate']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .replications(params)
          .validate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDashboardsKey(options?: Parameters<typeof client.dashboards.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dashboards', '/dashboards', keyArgs] as const
}

export function useGetDashboards<
  TError = Exclude<Awaited<ReturnType<typeof client.dashboards.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.dashboards.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.dashboards.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDashboardsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.dashboards.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dashboards.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDashboards<
  TError = Exclude<Awaited<ReturnType<typeof client.dashboards.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.dashboards.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.dashboards.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDashboardsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.dashboards.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dashboards.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDashboardsKey() {
  return ['dashboards', '/dashboards', 'POST'] as const
}

export function usePostDashboards<
  TError = Exclude<Awaited<ReturnType<typeof client.dashboards.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.dashboards.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.dashboards.post>[0]
      options?: Parameters<typeof client.dashboards.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDashboardsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.dashboards.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.dashboards.post>[0]
        options?: Parameters<typeof client.dashboards.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.dashboards.post>[0]
            options?: Parameters<typeof client.dashboards.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.dashboards.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTasksKey(options?: Parameters<typeof client.tasks.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tasks', '/tasks', keyArgs] as const
}

export function useGetTasks<
  TError = Exclude<Awaited<ReturnType<typeof client.tasks.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.tasks.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.tasks.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetTasksKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.tasks.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tasks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTasks<
  TError = Exclude<Awaited<ReturnType<typeof client.tasks.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.tasks.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.tasks.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetTasksKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.tasks.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tasks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTasksKey() {
  return ['tasks', '/tasks', 'POST'] as const
}

export function usePostTasks<
  TError = Exclude<Awaited<ReturnType<typeof client.tasks.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.tasks.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.tasks.post>[0]
      options?: Parameters<typeof client.tasks.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTasksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.tasks.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.tasks.post>[0]
        options?: Parameters<typeof client.tasks.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.tasks.post>[0]
            options?: Parameters<typeof client.tasks.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.tasks.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTasksTaskIDKey(params: Parameters<typeof client.tasks>[0]) {
  return ['tasks', '/tasks/{taskID}', params] as const
}

export function useGetTasksTaskID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tasks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tasks>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tasks>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetTasksTaskIDKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tasks>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tasks(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTasksTaskID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tasks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tasks>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tasks>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetTasksTaskIDKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tasks>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tasks(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteTasksTaskIDKey() {
  return ['tasks', '/tasks/{taskID}', 'DELETE'] as const
}

export function useDeleteTasksTaskID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tasks>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.tasks>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.tasks>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteTasksTaskIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.tasks>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.tasks>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.tasks>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.tasks>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.tasks(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchTasksTaskIDKey() {
  return ['tasks', '/tasks/{taskID}', 'PATCH'] as const
}

export function usePatchTasksTaskID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tasks>['patch']>>['error'], null>,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tasks>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.tasks>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchTasksTaskIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tasks>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.tasks>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.tasks>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.tasks>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.tasks(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
