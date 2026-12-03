import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getInstancesKey() {
  return ['instances'] as const
}

export function getOrgStackRegionsKey() {
  return ['org-stack-regions'] as const
}

export function getOrgsKey() {
  return ['orgs'] as const
}

export function getPluginsKey() {
  return ['plugins'] as const
}

export function getPluginsMarketplaceKey() {
  return ['plugins-marketplace'] as const
}

export function getStackRegionsKey() {
  return ['stack-regions'] as const
}

export function getV1Key() {
  return ['v1'] as const
}

export function getGetInstancesKey(options?: Parameters<typeof client.instances.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['instances', '/instances', keyArgs] as const
}

export function useGetInstances<
  TError = Exclude<Awaited<ReturnType<typeof client.instances.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.instances.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.instances.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInstancesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.instances.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.instances.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetInstances<
  TError = Exclude<Awaited<ReturnType<typeof client.instances.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.instances.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.instances.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInstancesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.instances.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.instances.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostInstancesKey() {
  return ['instances', '/instances', 'POST'] as const
}

export function usePostInstances<
  TError = Exclude<Awaited<ReturnType<typeof client.instances.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.instances.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.instances.post>[0]
      options: Parameters<typeof client.instances.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostInstancesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.instances.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.instances.post>[0]
        options: Parameters<typeof client.instances.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.instances.post>[0]
            options: Parameters<typeof client.instances.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.instances.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetInstancesInstanceIdKey(
  params: Parameters<typeof client.instances>[0],
  options?: Parameters<ReturnType<typeof client.instances>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['instances', '/instances/{instanceId}', params, keyArgs] as const
}

export function useGetInstancesInstanceId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.instances>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.instances>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.instances>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.instances>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInstancesInstanceIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.instances>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.instances(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetInstancesInstanceId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.instances>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.instances>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.instances>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.instances>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInstancesInstanceIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.instances>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.instances(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostInstancesInstanceIdKey() {
  return ['instances', '/instances/{instanceId}', 'POST'] as const
}

export function usePostInstancesInstanceId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.instances>['post']>>['error'], null>,
>(
  params: Parameters<typeof client.instances>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.instances>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.instances>['post']>[0]
        options: Parameters<ReturnType<typeof client.instances>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostInstancesInstanceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.instances>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.instances>['post']>[0]
        options: Parameters<ReturnType<typeof client.instances>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.instances>['post']>[0]
            options: Parameters<ReturnType<typeof client.instances>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.instances(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteInstancesInstanceIdKey() {
  return ['instances', '/instances/{instanceId}', 'DELETE'] as const
}

export function useDeleteInstancesInstanceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instances>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.instances>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.instances>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.instances>['delete']>[0]
        options: Parameters<ReturnType<typeof client.instances>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteInstancesInstanceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.instances>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.instances>['delete']>[0]
        options: Parameters<ReturnType<typeof client.instances>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.instances>['delete']>[0]
            options: Parameters<ReturnType<typeof client.instances>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.instances(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetInstancesInstanceIdPluginsKey(
  params: Parameters<typeof client.instances>[0],
  options?: Parameters<ReturnType<typeof client.instances>['plugins']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['instances', '/instances/{instanceId}/plugins', params, keyArgs] as const
}

export function useGetInstancesInstanceIdPlugins<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instances>['plugins']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.instances>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.instances>['plugins']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.instances>['plugins']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInstancesInstanceIdPluginsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.instances>['plugins']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.instances(params).plugins.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetInstancesInstanceIdPlugins<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instances>['plugins']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.instances>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.instances>['plugins']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.instances>['plugins']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInstancesInstanceIdPluginsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.instances>['plugins']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.instances(params).plugins.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostInstancesInstanceIdPluginsKey() {
  return ['instances', '/instances/{instanceId}/plugins', 'POST'] as const
}

export function usePostInstancesInstanceIdPlugins<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instances>['plugins']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.instances>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.instances>['plugins']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.instances>['plugins']['post']>[0]
        options: Parameters<ReturnType<typeof client.instances>['plugins']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostInstancesInstanceIdPluginsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.instances>['plugins']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.instances>['plugins']['post']>[0]
        options: Parameters<ReturnType<typeof client.instances>['plugins']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.instances>['plugins']['post']>[0]
            options: Parameters<ReturnType<typeof client.instances>['plugins']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.instances(params).plugins.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetInstancesInstanceIdPluginsPluginSlugOrIdKey(
  params: Parameters<typeof client.instances>[0],
  params2: Parameters<ReturnType<typeof client.instances>['plugins']>[0],
) {
  return ['instances', '/instances/{instanceId}/plugins/{pluginSlugOrId}', params, params2] as const
}

export function useGetInstancesInstanceIdPluginsPluginSlugOrId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.instances>['plugins']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.instances>[0],
  params2: Parameters<ReturnType<typeof client.instances>['plugins']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.instances>['plugins']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.instances>['plugins']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInstancesInstanceIdPluginsPluginSlugOrIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.instances>['plugins']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.instances(params).plugins(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetInstancesInstanceIdPluginsPluginSlugOrId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.instances>['plugins']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.instances>[0],
  params2: Parameters<ReturnType<typeof client.instances>['plugins']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.instances>['plugins']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.instances>['plugins']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInstancesInstanceIdPluginsPluginSlugOrIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.instances>['plugins']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.instances(params).plugins(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostInstancesInstanceIdPluginsPluginSlugOrIdKey() {
  return ['instances', '/instances/{instanceId}/plugins/{pluginSlugOrId}', 'POST'] as const
}

export function usePostInstancesInstanceIdPluginsPluginSlugOrId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.instances>['plugins']>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.instances>[0],
  params2: Parameters<ReturnType<typeof client.instances>['plugins']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.instances>['plugins']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.instances>['plugins']>['post']>[0]
        options: Parameters<ReturnType<ReturnType<typeof client.instances>['plugins']>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostInstancesInstanceIdPluginsPluginSlugOrIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.instances>['plugins']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.instances>['plugins']>['post']>[0]
        options: Parameters<ReturnType<ReturnType<typeof client.instances>['plugins']>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.instances>['plugins']>['post']>[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.instances>['plugins']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .instances(params)
          .plugins(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteInstancesInstanceIdPluginsPluginSlugOrIdKey() {
  return ['instances', '/instances/{instanceId}/plugins/{pluginSlugOrId}', 'DELETE'] as const
}

export function useDeleteInstancesInstanceIdPluginsPluginSlugOrId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.instances>['plugins']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.instances>[0],
  params2: Parameters<ReturnType<typeof client.instances>['plugins']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.instances>['plugins']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.instances>['plugins']>['delete']>[0]
        options: Parameters<ReturnType<ReturnType<typeof client.instances>['plugins']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteInstancesInstanceIdPluginsPluginSlugOrIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.instances>['plugins']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.instances>['plugins']>['delete']>[0]
        options: Parameters<ReturnType<ReturnType<typeof client.instances>['plugins']>['delete']>[1]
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
              ReturnType<ReturnType<typeof client.instances>['plugins']>['delete']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.instances>['plugins']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .instances(params)
          .plugins(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetInstancesInstanceIdReadinessKey(
  params: Parameters<typeof client.instances>[0],
) {
  return ['instances', '/instances/{instanceId}/readiness', params] as const
}

export function useGetInstancesInstanceIdReadiness<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instances>['readiness']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.instances>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.instances>['readiness']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.instances>['readiness']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInstancesInstanceIdReadinessKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.instances>['readiness']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.instances(params).readiness.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetInstancesInstanceIdReadiness<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instances>['readiness']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.instances>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.instances>['readiness']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.instances>['readiness']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInstancesInstanceIdReadinessKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.instances>['readiness']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.instances(params).readiness.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOrgStackRegionsKey(
  options?: Parameters<(typeof client)['org-stack-regions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['org-stack-regions', '/org-stack-regions', keyArgs] as const
}

export function useGetOrgStackRegions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['org-stack-regions']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['org-stack-regions']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['org-stack-regions']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrgStackRegionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['org-stack-regions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['org-stack-regions'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrgStackRegions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['org-stack-regions']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['org-stack-regions']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['org-stack-regions']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrgStackRegionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['org-stack-regions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['org-stack-regions'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOrgsOrgSlugOrIdBilledUsageKey(
  params: Parameters<typeof client.orgs>[0],
  options: Parameters<ReturnType<typeof client.orgs>['billed-usage']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['orgs', '/orgs/{orgSlugOrId}/billed-usage', params, keyArgs] as const
}

export function useGetOrgsOrgSlugOrIdBilledUsage<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.orgs>['billed-usage']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.orgs>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.orgs>['billed-usage']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.orgs>['billed-usage']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrgsOrgSlugOrIdBilledUsageKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.orgs>['billed-usage']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.orgs(params)['billed-usage'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrgsOrgSlugOrIdBilledUsage<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.orgs>['billed-usage']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.orgs>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.orgs>['billed-usage']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.orgs>['billed-usage']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrgsOrgSlugOrIdBilledUsageKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.orgs>['billed-usage']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.orgs(params)['billed-usage'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOrgsOrgSlugOrIdBilledUsageHistoryKey(
  params: Parameters<typeof client.orgs>[0],
) {
  return ['orgs', '/orgs/{orgSlugOrId}/billed-usage-history', params] as const
}

export function useGetOrgsOrgSlugOrIdBilledUsageHistory<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.orgs>['billed-usage-history']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.orgs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.orgs>['billed-usage-history']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.orgs>['billed-usage-history']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrgsOrgSlugOrIdBilledUsageHistoryKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.orgs>['billed-usage-history']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.orgs(params)['billed-usage-history'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrgsOrgSlugOrIdBilledUsageHistory<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.orgs>['billed-usage-history']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.orgs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.orgs>['billed-usage-history']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.orgs>['billed-usage-history']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrgsOrgSlugOrIdBilledUsageHistoryKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.orgs>['billed-usage-history']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.orgs(params)['billed-usage-history'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOrgsOrgSlugInstancesKey(
  params: Parameters<typeof client.orgs>[0],
  options?: Parameters<ReturnType<typeof client.orgs>['instances']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['orgs', '/orgs/{orgSlug}/instances', params, keyArgs] as const
}

export function useGetOrgsOrgSlugInstances<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.orgs>['instances']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.orgs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.orgs>['instances']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.orgs>['instances']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrgsOrgSlugInstancesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.orgs>['instances']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.orgs(params).instances.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrgsOrgSlugInstances<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.orgs>['instances']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.orgs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.orgs>['instances']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.orgs>['instances']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrgsOrgSlugInstancesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.orgs>['instances']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.orgs(params).instances.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOrgsSlugOrIdKey(params: Parameters<typeof client.orgs>[0]) {
  return ['orgs', '/orgs/{slugOrId}', params] as const
}

export function useGetOrgsSlugOrId<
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
    enabled !== false ? (customKey === undefined ? getGetOrgsSlugOrIdKey(params) : customKey) : null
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

export function useImmutableGetOrgsSlugOrId<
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
    enabled !== false ? (customKey === undefined ? getGetOrgsSlugOrIdKey(params) : customKey) : null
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

export function getGetOrgsSlugOrIdCheckVisibilityKey(params: Parameters<typeof client.orgs>[0]) {
  return ['orgs', '/orgs/{slugOrId}/check-visibility', params] as const
}

export function useGetOrgsSlugOrIdCheckVisibility<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.orgs>['check-visibility']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.orgs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.orgs>['check-visibility']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.orgs>['check-visibility']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrgsSlugOrIdCheckVisibilityKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.orgs>['check-visibility']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.orgs(params)['check-visibility'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrgsSlugOrIdCheckVisibility<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.orgs>['check-visibility']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.orgs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.orgs>['check-visibility']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.orgs>['check-visibility']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrgsSlugOrIdCheckVisibilityKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.orgs>['check-visibility']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.orgs(params)['check-visibility'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOrgsSlugOrIdMembersKey(
  params: Parameters<typeof client.orgs>[0],
  options?: Parameters<ReturnType<typeof client.orgs>['members']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['orgs', '/orgs/{slugOrId}/members', params, keyArgs] as const
}

export function useGetOrgsSlugOrIdMembers<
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
        ? getGetOrgsSlugOrIdMembersKey(params, clientOptions)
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

export function useImmutableGetOrgsSlugOrIdMembers<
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
        ? getGetOrgsSlugOrIdMembersKey(params, clientOptions)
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

export function getPostOrgsSlugOrIdMembersKey() {
  return ['orgs', '/orgs/{slugOrId}/members', 'POST'] as const
}

export function usePostOrgsSlugOrIdMembers<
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
        options: Parameters<ReturnType<typeof client.orgs>['members']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrgsSlugOrIdMembersKey()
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
        options: Parameters<ReturnType<typeof client.orgs>['members']['post']>[1]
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
            options: Parameters<ReturnType<typeof client.orgs>['members']['post']>[1]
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

export function getGetOrgsSlugOrIdMembersUsernameOrIdKey(
  params: Parameters<typeof client.orgs>[0],
  params2: Parameters<ReturnType<typeof client.orgs>['members']>[0],
) {
  return ['orgs', '/orgs/{slugOrId}/members/{usernameOrId}', params, params2] as const
}

export function useGetOrgsSlugOrIdMembersUsernameOrId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.orgs>['members']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.orgs>[0],
  params2: Parameters<ReturnType<typeof client.orgs>['members']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.orgs>['members']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.orgs>['members']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrgsSlugOrIdMembersUsernameOrIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.orgs>['members']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.orgs(params).members(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrgsSlugOrIdMembersUsernameOrId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.orgs>['members']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.orgs>[0],
  params2: Parameters<ReturnType<typeof client.orgs>['members']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.orgs>['members']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.orgs>['members']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrgsSlugOrIdMembersUsernameOrIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.orgs>['members']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.orgs(params).members(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOrgsSlugOrIdMembersUsernameOrIdKey() {
  return ['orgs', '/orgs/{slugOrId}/members/{usernameOrId}', 'POST'] as const
}

export function usePostOrgsSlugOrIdMembersUsernameOrId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.orgs>['members']>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.orgs>[0],
  params2: Parameters<ReturnType<typeof client.orgs>['members']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.orgs>['members']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.orgs>['members']>['post']>[0]
        options: Parameters<ReturnType<ReturnType<typeof client.orgs>['members']>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrgsSlugOrIdMembersUsernameOrIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.orgs>['members']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.orgs>['members']>['post']>[0]
        options: Parameters<ReturnType<ReturnType<typeof client.orgs>['members']>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.orgs>['members']>['post']>[0]
            options: Parameters<ReturnType<ReturnType<typeof client.orgs>['members']>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .orgs(params)
          .members(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteOrgsSlugOrIdMembersUsernameOrIdKey() {
  return ['orgs', '/orgs/{slugOrId}/members/{usernameOrId}', 'DELETE'] as const
}

export function useDeleteOrgsSlugOrIdMembersUsernameOrId<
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
        options: Parameters<ReturnType<ReturnType<typeof client.orgs>['members']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOrgsSlugOrIdMembersUsernameOrIdKey()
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
        options: Parameters<ReturnType<ReturnType<typeof client.orgs>['members']>['delete']>[1]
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
            options: Parameters<ReturnType<ReturnType<typeof client.orgs>['members']>['delete']>[1]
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

export function getGetOrgsSlugOrIdSettingsKey(params: Parameters<typeof client.orgs>[0]) {
  return ['orgs', '/orgs/{slugOrId}/settings', params] as const
}

export function useGetOrgsSlugOrIdSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.orgs>['settings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.orgs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.orgs>['settings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.orgs>['settings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrgsSlugOrIdSettingsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.orgs>['settings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.orgs(params).settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrgsSlugOrIdSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.orgs>['settings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.orgs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.orgs>['settings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.orgs>['settings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrgsSlugOrIdSettingsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.orgs>['settings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.orgs(params).settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOrgsSlugOrIdSettingsKey() {
  return ['orgs', '/orgs/{slugOrId}/settings', 'POST'] as const
}

export function usePostOrgsSlugOrIdSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.orgs>['settings']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.orgs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.orgs>['settings']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.orgs>['settings']['post']>[0]
        options: Parameters<ReturnType<typeof client.orgs>['settings']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrgsSlugOrIdSettingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.orgs>['settings']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.orgs>['settings']['post']>[0]
        options: Parameters<ReturnType<typeof client.orgs>['settings']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.orgs>['settings']['post']>[0]
            options: Parameters<ReturnType<typeof client.orgs>['settings']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.orgs(params).settings.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPluginsMarketplaceLicensesRenewKey() {
  return ['plugins-marketplace', '/plugins-marketplace/licenses/renew', 'POST'] as const
}

export function usePostPluginsMarketplaceLicensesRenew<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['plugins-marketplace']['licenses']['renew']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['plugins-marketplace']['licenses']['renew']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['plugins-marketplace']['licenses']['renew']['post']>[0]
      options: Parameters<(typeof client)['plugins-marketplace']['licenses']['renew']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPluginsMarketplaceLicensesRenewKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['plugins-marketplace']['licenses']['renew']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['plugins-marketplace']['licenses']['renew']['post']>[0]
        options: Parameters<(typeof client)['plugins-marketplace']['licenses']['renew']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['plugins-marketplace']['licenses']['renew']['post']>[0]
            options: Parameters<
              (typeof client)['plugins-marketplace']['licenses']['renew']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['plugins-marketplace'].licenses.renew.post(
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

export function getGetPluginsSlugKey(
  params: Parameters<typeof client.plugins>[0],
  options?: Parameters<ReturnType<typeof client.plugins>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['plugins', '/plugins/{slug}', params, keyArgs] as const
}

export function useGetPluginsSlug<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.plugins>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.plugins>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.plugins>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.plugins>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPluginsSlugKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.plugins>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.plugins(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPluginsSlug<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.plugins>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.plugins>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.plugins>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.plugins>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPluginsSlugKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.plugins>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.plugins(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetStackRegionsKey(
  options?: Parameters<(typeof client)['stack-regions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stack-regions', '/stack-regions', keyArgs] as const
}

export function useGetStackRegions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['stack-regions']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['stack-regions']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['stack-regions']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStackRegionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['stack-regions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['stack-regions'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetStackRegions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['stack-regions']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['stack-regions']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['stack-regions']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStackRegionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['stack-regions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['stack-regions'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetStackRegionsClosestKey(
  options?: Parameters<(typeof client)['stack-regions']['closest']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stack-regions', '/stack-regions/closest', keyArgs] as const
}

export function useGetStackRegionsClosest<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['stack-regions']['closest']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['stack-regions']['closest']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['stack-regions']['closest']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStackRegionsClosestKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['stack-regions']['closest']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['stack-regions'].closest.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetStackRegionsClosest<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['stack-regions']['closest']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['stack-regions']['closest']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['stack-regions']['closest']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStackRegionsClosestKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['stack-regions']['closest']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['stack-regions'].closest.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1AccesspoliciesKey(
  options: Parameters<typeof client.v1.accesspolicies.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/accesspolicies', keyArgs] as const
}

export function useGetV1Accesspolicies<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.accesspolicies.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.accesspolicies.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.accesspolicies.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AccesspoliciesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.accesspolicies.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.accesspolicies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1Accesspolicies<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.accesspolicies.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.accesspolicies.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.accesspolicies.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AccesspoliciesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.accesspolicies.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.accesspolicies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1AccesspoliciesKey() {
  return ['v1', '/v1/accesspolicies', 'POST'] as const
}

export function usePostV1Accesspolicies<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.accesspolicies.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.accesspolicies.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.accesspolicies.post>[0]
      options: Parameters<typeof client.v1.accesspolicies.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1AccesspoliciesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.accesspolicies.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.accesspolicies.post>[0]
        options: Parameters<typeof client.v1.accesspolicies.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.accesspolicies.post>[0]
            options: Parameters<typeof client.v1.accesspolicies.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.accesspolicies.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1AccesspoliciesConfigKey(
  options: Parameters<typeof client.v1.accesspolicies.config.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/accesspolicies/config', keyArgs] as const
}

export function useGetV1AccesspoliciesConfig<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.accesspolicies.config.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.accesspolicies.config.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.accesspolicies.config.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AccesspoliciesConfigKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v1.accesspolicies.config.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.accesspolicies.config.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AccesspoliciesConfig<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.accesspolicies.config.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.accesspolicies.config.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.accesspolicies.config.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AccesspoliciesConfigKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v1.accesspolicies.config.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.accesspolicies.config.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1AccesspoliciesIdKey(
  params: Parameters<typeof client.v1.accesspolicies>[0],
  options: Parameters<ReturnType<typeof client.v1.accesspolicies>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/accesspolicies/{id}', params, keyArgs] as const
}

export function useGetV1AccesspoliciesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.accesspolicies>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.accesspolicies>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.accesspolicies>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.v1.accesspolicies>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AccesspoliciesIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.accesspolicies>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.accesspolicies(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AccesspoliciesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.accesspolicies>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.accesspolicies>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.accesspolicies>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.v1.accesspolicies>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AccesspoliciesIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.accesspolicies>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.accesspolicies(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1AccesspoliciesIdKey() {
  return ['v1', '/v1/accesspolicies/{id}', 'POST'] as const
}

export function usePostV1AccesspoliciesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.accesspolicies>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.accesspolicies>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.accesspolicies>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.accesspolicies>['post']>[0]
        options: Parameters<ReturnType<typeof client.v1.accesspolicies>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1AccesspoliciesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.accesspolicies>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.accesspolicies>['post']>[0]
        options: Parameters<ReturnType<typeof client.v1.accesspolicies>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.accesspolicies>['post']>[0]
            options: Parameters<ReturnType<typeof client.v1.accesspolicies>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.accesspolicies(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1AccesspoliciesIdKey() {
  return ['v1', '/v1/accesspolicies/{id}', 'DELETE'] as const
}

export function useDeleteV1AccesspoliciesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.accesspolicies>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.accesspolicies>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.accesspolicies>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.accesspolicies>['delete']>[0]
        options: Parameters<ReturnType<typeof client.v1.accesspolicies>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1AccesspoliciesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.accesspolicies>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.accesspolicies>['delete']>[0]
        options: Parameters<ReturnType<typeof client.v1.accesspolicies>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.accesspolicies>['delete']>[0]
            options: Parameters<ReturnType<typeof client.v1.accesspolicies>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.accesspolicies(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1TokensKey(options: Parameters<typeof client.v1.tokens.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/tokens', keyArgs] as const
}

export function useGetV1Tokens<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.tokens.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.tokens.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.tokens.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TokensKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.tokens.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.tokens.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1Tokens<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.tokens.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.tokens.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.tokens.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TokensKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.tokens.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.tokens.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1TokensKey() {
  return ['v1', '/v1/tokens', 'POST'] as const
}

export function usePostV1Tokens<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.tokens.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.tokens.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.tokens.post>[0]
      options: Parameters<typeof client.v1.tokens.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1TokensKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.tokens.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.tokens.post>[0]
        options: Parameters<typeof client.v1.tokens.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.tokens.post>[0]
            options: Parameters<typeof client.v1.tokens.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.tokens.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1TokensIdKey(
  params: Parameters<typeof client.v1.tokens>[0],
  options: Parameters<ReturnType<typeof client.v1.tokens>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/tokens/{id}', params, keyArgs] as const
}

export function useGetV1TokensId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.tokens>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.tokens>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.tokens>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.v1.tokens>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TokensIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.tokens>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.tokens(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1TokensId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.tokens>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.tokens>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.tokens>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.v1.tokens>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TokensIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.tokens>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.tokens(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1TokensIdKey() {
  return ['v1', '/v1/tokens/{id}', 'POST'] as const
}

export function usePostV1TokensId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.tokens>['post']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.tokens>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.tokens>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.tokens>['post']>[0]
        options: Parameters<ReturnType<typeof client.v1.tokens>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1TokensIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.tokens>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.tokens>['post']>[0]
        options: Parameters<ReturnType<typeof client.v1.tokens>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.tokens>['post']>[0]
            options: Parameters<ReturnType<typeof client.v1.tokens>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.tokens(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1TokensIdKey() {
  return ['v1', '/v1/tokens/{id}', 'DELETE'] as const
}

export function useDeleteV1TokensId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.tokens>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.tokens>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.tokens>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.tokens>['delete']>[0]
        options: Parameters<ReturnType<typeof client.v1.tokens>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1TokensIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.tokens>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.tokens>['delete']>[0]
        options: Parameters<ReturnType<typeof client.v1.tokens>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.tokens>['delete']>[0]
            options: Parameters<ReturnType<typeof client.v1.tokens>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.tokens(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetInstancesInstanceIdConnectionsKey(
  params: Parameters<typeof client.instances>[0],
) {
  return ['instances', '/instances/{instanceId}/connections', params] as const
}

export function useGetInstancesInstanceIdConnections<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instances>['connections']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.instances>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.instances>['connections']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.instances>['connections']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInstancesInstanceIdConnectionsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.instances>['connections']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.instances(params).connections.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetInstancesInstanceIdConnections<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instances>['connections']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.instances>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.instances>['connections']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.instances>['connections']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInstancesInstanceIdConnectionsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.instances>['connections']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.instances(params).connections.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1StacksKey(options: Parameters<typeof client.v1.stacks.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/stacks', keyArgs] as const
}

export function useGetV1Stacks<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.stacks.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.stacks.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.stacks.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1StacksKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.stacks.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.stacks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1Stacks<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.stacks.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.stacks.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.stacks.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1StacksKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.stacks.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.stacks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1StacksKey() {
  return ['v1', '/v1/stacks', 'POST'] as const
}

export function usePostV1Stacks<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.stacks.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.stacks.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.stacks.post>[0]
      options?: Parameters<typeof client.v1.stacks.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1StacksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.stacks.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.stacks.post>[0]
        options?: Parameters<typeof client.v1.stacks.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.stacks.post>[0]
            options?: Parameters<typeof client.v1.stacks.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.stacks.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1StacksCheckUrlKey() {
  return ['v1', '/v1/stacks/checkUrl', 'POST'] as const
}

export function usePostV1StacksCheckUrl<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.stacks.checkUrl.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.stacks.checkUrl.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.stacks.checkUrl.post>[0]
      options?: Parameters<typeof client.v1.stacks.checkUrl.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1StacksCheckUrlKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.stacks.checkUrl.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.stacks.checkUrl.post>[0]
        options?: Parameters<typeof client.v1.stacks.checkUrl.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.stacks.checkUrl.post>[0]
            options?: Parameters<typeof client.v1.stacks.checkUrl.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.stacks.checkUrl.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1StacksIdOrSlugKey(params: Parameters<typeof client.v1.stacks>[0]) {
  return ['v1', '/v1/stacks/{idOrSlug}', params] as const
}

export function useGetV1StacksIdOrSlug<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.stacks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.stacks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.stacks>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.stacks>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1StacksIdOrSlugKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.stacks>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.stacks(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1StacksIdOrSlug<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.stacks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.stacks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.stacks>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.stacks>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1StacksIdOrSlugKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.stacks>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.stacks(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1StacksIdOrSlugKey() {
  return ['v1', '/v1/stacks/{idOrSlug}', 'POST'] as const
}

export function usePostV1StacksIdOrSlug<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.stacks>['post']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.stacks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.stacks>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.stacks>['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.stacks>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1StacksIdOrSlugKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.stacks>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.stacks>['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.stacks>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.stacks>['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.stacks>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.stacks(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1StacksIdOrSlugKey() {
  return ['v1', '/v1/stacks/{idOrSlug}', 'DELETE'] as const
}

export function useDeleteV1StacksIdOrSlug<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.stacks>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.stacks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.stacks>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.stacks>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.stacks>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1StacksIdOrSlugKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.stacks>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.stacks>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.stacks>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.stacks>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.stacks>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.stacks(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1StacksIdOrSlugConnectionsKey(
  params: Parameters<typeof client.v1.stacks>[0],
) {
  return ['v1', '/v1/stacks/{idOrSlug}/connections', params] as const
}

export function useGetV1StacksIdOrSlugConnections<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.stacks>['connections']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.stacks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.stacks>['connections']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.stacks>['connections']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1StacksIdOrSlugConnectionsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.stacks>['connections']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.stacks(params).connections.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1StacksIdOrSlugConnections<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.stacks>['connections']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.stacks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.stacks>['connections']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.stacks>['connections']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1StacksIdOrSlugConnectionsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.stacks>['connections']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.stacks(params).connections.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1StacksIdOrSlugReadinessKey(params: Parameters<typeof client.v1.stacks>[0]) {
  return ['v1', '/v1/stacks/{idOrSlug}/readiness', params] as const
}

export function useGetV1StacksIdOrSlugReadiness<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.stacks>['readiness']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.stacks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.stacks>['readiness']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.stacks>['readiness']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1StacksIdOrSlugReadinessKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.stacks>['readiness']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.stacks(params).readiness.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1StacksIdOrSlugReadiness<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.stacks>['readiness']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.stacks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.stacks>['readiness']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.stacks>['readiness']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1StacksIdOrSlugReadinessKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.stacks>['readiness']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.stacks(params).readiness.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostInstancesInstanceIdApiServiceaccountsKey() {
  return ['instances', '/instances/{instanceId}/api/serviceaccounts', 'POST'] as const
}

export function usePostInstancesInstanceIdApiServiceaccounts<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.instances>['api']['serviceaccounts']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.instances>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.instances>['api']['serviceaccounts']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.instances>['api']['serviceaccounts']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.instances>['api']['serviceaccounts']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostInstancesInstanceIdApiServiceaccountsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.instances>['api']['serviceaccounts']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.instances>['api']['serviceaccounts']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.instances>['api']['serviceaccounts']['post']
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
              ReturnType<typeof client.instances>['api']['serviceaccounts']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.instances>['api']['serviceaccounts']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .instances(params)
          .api.serviceaccounts.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetInstancesInstanceIdApiServiceaccountsSearchKey(
  params: Parameters<typeof client.instances>[0],
  options?: Parameters<
    ReturnType<typeof client.instances>['api']['serviceaccounts']['search']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'instances',
    '/instances/{instanceId}/api/serviceaccounts/search',
    params,
    keyArgs,
  ] as const
}

export function useGetInstancesInstanceIdApiServiceaccountsSearch<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.instances>['api']['serviceaccounts']['search']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.instances>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.instances>['api']['serviceaccounts']['search']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.instances>['api']['serviceaccounts']['search']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInstancesInstanceIdApiServiceaccountsSearchKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.instances>['api']['serviceaccounts']['search']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .instances(params)
          .api.serviceaccounts.search.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetInstancesInstanceIdApiServiceaccountsSearch<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.instances>['api']['serviceaccounts']['search']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.instances>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.instances>['api']['serviceaccounts']['search']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.instances>['api']['serviceaccounts']['search']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInstancesInstanceIdApiServiceaccountsSearchKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.instances>['api']['serviceaccounts']['search']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .instances(params)
          .api.serviceaccounts.search.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetInstancesInstanceIdApiServiceaccountsServiceAccountIdKey(
  params: Parameters<typeof client.instances>[0],
  params2: Parameters<ReturnType<typeof client.instances>['api']['serviceaccounts']>[0],
) {
  return [
    'instances',
    '/instances/{instanceId}/api/serviceaccounts/{serviceAccountId}',
    params,
    params2,
  ] as const
}

export function useGetInstancesInstanceIdApiServiceaccountsServiceAccountId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.instances>['api']['serviceaccounts']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.instances>[0],
  params2: Parameters<ReturnType<typeof client.instances>['api']['serviceaccounts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.instances>['api']['serviceaccounts']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.instances>['api']['serviceaccounts']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInstancesInstanceIdApiServiceaccountsServiceAccountIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.instances>['api']['serviceaccounts']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .instances(params)
          .api.serviceaccounts(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetInstancesInstanceIdApiServiceaccountsServiceAccountId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.instances>['api']['serviceaccounts']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.instances>[0],
  params2: Parameters<ReturnType<typeof client.instances>['api']['serviceaccounts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.instances>['api']['serviceaccounts']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.instances>['api']['serviceaccounts']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInstancesInstanceIdApiServiceaccountsServiceAccountIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.instances>['api']['serviceaccounts']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .instances(params)
          .api.serviceaccounts(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteInstancesInstanceIdApiServiceaccountsServiceAccountIdKey() {
  return [
    'instances',
    '/instances/{instanceId}/api/serviceaccounts/{serviceAccountId}',
    'DELETE',
  ] as const
}

export function useDeleteInstancesInstanceIdApiServiceaccountsServiceAccountId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.instances>['api']['serviceaccounts']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.instances>[0],
  params2: Parameters<ReturnType<typeof client.instances>['api']['serviceaccounts']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.instances>['api']['serviceaccounts']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.instances>['api']['serviceaccounts']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.instances>['api']['serviceaccounts']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteInstancesInstanceIdApiServiceaccountsServiceAccountIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.instances>['api']['serviceaccounts']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.instances>['api']['serviceaccounts']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.instances>['api']['serviceaccounts']>['delete']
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
              ReturnType<ReturnType<typeof client.instances>['api']['serviceaccounts']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.instances>['api']['serviceaccounts']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .instances(params)
          .api.serviceaccounts(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetInstancesInstanceIdApiServiceaccountsServiceAccountIdTokensKey(
  params: Parameters<typeof client.instances>[0],
  params2: Parameters<ReturnType<typeof client.instances>['api']['serviceaccounts']>[0],
) {
  return [
    'instances',
    '/instances/{instanceId}/api/serviceaccounts/{serviceAccountId}/tokens',
    params,
    params2,
  ] as const
}

export function useGetInstancesInstanceIdApiServiceaccountsServiceAccountIdTokens<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.instances>['api']['serviceaccounts']>['tokens']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.instances>[0],
  params2: Parameters<ReturnType<typeof client.instances>['api']['serviceaccounts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.instances>['api']['serviceaccounts']
            >['tokens']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.instances>['api']['serviceaccounts']>['tokens']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInstancesInstanceIdApiServiceaccountsServiceAccountIdTokensKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.instances>['api']['serviceaccounts']
            >['tokens']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .instances(params)
          .api.serviceaccounts(params2)
          .tokens.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetInstancesInstanceIdApiServiceaccountsServiceAccountIdTokens<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.instances>['api']['serviceaccounts']>['tokens']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.instances>[0],
  params2: Parameters<ReturnType<typeof client.instances>['api']['serviceaccounts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.instances>['api']['serviceaccounts']
            >['tokens']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.instances>['api']['serviceaccounts']>['tokens']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInstancesInstanceIdApiServiceaccountsServiceAccountIdTokensKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.instances>['api']['serviceaccounts']
            >['tokens']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .instances(params)
          .api.serviceaccounts(params2)
          .tokens.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostInstancesInstanceIdApiServiceaccountsServiceAccountIdTokensKey() {
  return [
    'instances',
    '/instances/{instanceId}/api/serviceaccounts/{serviceAccountId}/tokens',
    'POST',
  ] as const
}

export function usePostInstancesInstanceIdApiServiceaccountsServiceAccountIdTokens<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.instances>['api']['serviceaccounts']>['tokens']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.instances>[0],
  params2: Parameters<ReturnType<typeof client.instances>['api']['serviceaccounts']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.instances>['api']['serviceaccounts']
            >['tokens']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.instances>['api']['serviceaccounts']
          >['tokens']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.instances>['api']['serviceaccounts']
          >['tokens']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostInstancesInstanceIdApiServiceaccountsServiceAccountIdTokensKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.instances>['api']['serviceaccounts']
            >['tokens']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.instances>['api']['serviceaccounts']
          >['tokens']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.instances>['api']['serviceaccounts']
          >['tokens']['post']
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
                ReturnType<typeof client.instances>['api']['serviceaccounts']
              >['tokens']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.instances>['api']['serviceaccounts']
              >['tokens']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .instances(params)
          .api.serviceaccounts(params2)
          .tokens.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteInstancesInstanceIdApiServiceaccountsServiceAccountIdTokensTokenIdKey() {
  return [
    'instances',
    '/instances/{instanceId}/api/serviceaccounts/{serviceAccountId}/tokens/{tokenId}',
    'DELETE',
  ] as const
}

export function useDeleteInstancesInstanceIdApiServiceaccountsServiceAccountIdTokensTokenId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.instances>['api']['serviceaccounts']>['tokens']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.instances>[0],
  params2: Parameters<ReturnType<typeof client.instances>['api']['serviceaccounts']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.instances>['api']['serviceaccounts']>['tokens']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.instances>['api']['serviceaccounts']>['tokens']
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
            ReturnType<ReturnType<typeof client.instances>['api']['serviceaccounts']>['tokens']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.instances>['api']['serviceaccounts']>['tokens']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteInstancesInstanceIdApiServiceaccountsServiceAccountIdTokensTokenIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.instances>['api']['serviceaccounts']>['tokens']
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
            ReturnType<ReturnType<typeof client.instances>['api']['serviceaccounts']>['tokens']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.instances>['api']['serviceaccounts']>['tokens']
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
                ReturnType<ReturnType<typeof client.instances>['api']['serviceaccounts']>['tokens']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.instances>['api']['serviceaccounts']>['tokens']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .instances(params)
          .api.serviceaccounts(params2)
          .tokens(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetInstancesInstanceIdUsersKey(
  params: Parameters<typeof client.instances>[0],
  options?: Parameters<ReturnType<typeof client.instances>['users']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['instances', '/instances/{instanceId}/users', params, keyArgs] as const
}

export function useGetInstancesInstanceIdUsers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instances>['users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.instances>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.instances>['users']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.instances>['users']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInstancesInstanceIdUsersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.instances>['users']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.instances(params).users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetInstancesInstanceIdUsers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instances>['users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.instances>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.instances>['users']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.instances>['users']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInstancesInstanceIdUsersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.instances>['users']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.instances(params).users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
