import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getAddonsKey() {
  return ['addons'] as const
}

export function getClusterRegistrationsKey() {
  return ['cluster-registrations'] as const
}

export function getClustersKey() {
  return ['clusters'] as const
}

export function getTagsKey() {
  return ['tags'] as const
}

export function getPostClustersNameEncryptionConfigAssociateKey() {
  return ['clusters', '/clusters/{name}/encryption-config/associate', 'POST'] as const
}

export function usePostClustersNameEncryptionConfigAssociate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.clusters>['encryption-config']['associate']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.clusters>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.clusters>['encryption-config']['associate']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.clusters>['encryption-config']['associate']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.clusters>['encryption-config']['associate']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostClustersNameEncryptionConfigAssociateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.clusters>['encryption-config']['associate']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.clusters>['encryption-config']['associate']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.clusters>['encryption-config']['associate']['post']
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
              ReturnType<typeof client.clusters>['encryption-config']['associate']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.clusters>['encryption-config']['associate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .clusters(params)
          ['encryption-config'].associate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostClustersNameIdentityProviderConfigsAssociateKey() {
  return ['clusters', '/clusters/{name}/identity-provider-configs/associate', 'POST'] as const
}

export function usePostClustersNameIdentityProviderConfigsAssociate<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.clusters>['identity-provider-configs']['associate']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.clusters>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.clusters>['identity-provider-configs']['associate']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.clusters>['identity-provider-configs']['associate']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.clusters>['identity-provider-configs']['associate']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostClustersNameIdentityProviderConfigsAssociateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.clusters>['identity-provider-configs']['associate']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.clusters>['identity-provider-configs']['associate']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.clusters>['identity-provider-configs']['associate']['post']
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
              ReturnType<typeof client.clusters>['identity-provider-configs']['associate']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.clusters>['identity-provider-configs']['associate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .clusters(params)
          ['identity-provider-configs'].associate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetClustersNameAddonsKey(
  params: Parameters<typeof client.clusters>[0],
  options?: Parameters<ReturnType<typeof client.clusters>['addons']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['clusters', '/clusters/{name}/addons', params, keyArgs] as const
}

export function useGetClustersNameAddons<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.clusters>['addons']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.clusters>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.clusters>['addons']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.clusters>['addons']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetClustersNameAddonsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.clusters>['addons']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.clusters(params).addons.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetClustersNameAddons<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.clusters>['addons']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.clusters>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.clusters>['addons']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.clusters>['addons']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetClustersNameAddonsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.clusters>['addons']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.clusters(params).addons.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostClustersNameAddonsKey() {
  return ['clusters', '/clusters/{name}/addons', 'POST'] as const
}

export function usePostClustersNameAddons<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.clusters>['addons']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.clusters>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.clusters>['addons']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.clusters>['addons']['post']>[0]
        options?: Parameters<ReturnType<typeof client.clusters>['addons']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostClustersNameAddonsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.clusters>['addons']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.clusters>['addons']['post']>[0]
        options?: Parameters<ReturnType<typeof client.clusters>['addons']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.clusters>['addons']['post']>[0]
            options?: Parameters<ReturnType<typeof client.clusters>['addons']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.clusters(params).addons.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetClustersKey(options?: Parameters<typeof client.clusters.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['clusters', '/clusters', keyArgs] as const
}

export function useGetClusters<
  TError = Exclude<Awaited<ReturnType<typeof client.clusters.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.clusters.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.clusters.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetClustersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.clusters.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.clusters.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetClusters<
  TError = Exclude<Awaited<ReturnType<typeof client.clusters.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.clusters.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.clusters.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetClustersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.clusters.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.clusters.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostClustersKey() {
  return ['clusters', '/clusters', 'POST'] as const
}

export function usePostClusters<
  TError = Exclude<Awaited<ReturnType<typeof client.clusters.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.clusters.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.clusters.post>[0]
      options?: Parameters<typeof client.clusters.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostClustersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.clusters.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.clusters.post>[0]
        options?: Parameters<typeof client.clusters.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.clusters.post>[0]
            options?: Parameters<typeof client.clusters.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.clusters.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetClustersNameFargateProfilesKey(
  params: Parameters<typeof client.clusters>[0],
  options?: Parameters<ReturnType<typeof client.clusters>['fargate-profiles']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['clusters', '/clusters/{name}/fargate-profiles', params, keyArgs] as const
}

export function useGetClustersNameFargateProfiles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.clusters>['fargate-profiles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.clusters>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.clusters>['fargate-profiles']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.clusters>['fargate-profiles']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetClustersNameFargateProfilesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.clusters>['fargate-profiles']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.clusters(params)['fargate-profiles'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetClustersNameFargateProfiles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.clusters>['fargate-profiles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.clusters>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.clusters>['fargate-profiles']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.clusters>['fargate-profiles']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetClustersNameFargateProfilesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.clusters>['fargate-profiles']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.clusters(params)['fargate-profiles'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostClustersNameFargateProfilesKey() {
  return ['clusters', '/clusters/{name}/fargate-profiles', 'POST'] as const
}

export function usePostClustersNameFargateProfiles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.clusters>['fargate-profiles']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.clusters>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.clusters>['fargate-profiles']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.clusters>['fargate-profiles']['post']>[0]
        options?: Parameters<ReturnType<typeof client.clusters>['fargate-profiles']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostClustersNameFargateProfilesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.clusters>['fargate-profiles']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.clusters>['fargate-profiles']['post']>[0]
        options?: Parameters<ReturnType<typeof client.clusters>['fargate-profiles']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.clusters>['fargate-profiles']['post']>[0]
            options?: Parameters<ReturnType<typeof client.clusters>['fargate-profiles']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .clusters(params)
          ['fargate-profiles'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetClustersNameNodeGroupsKey(
  params: Parameters<typeof client.clusters>[0],
  options?: Parameters<ReturnType<typeof client.clusters>['node-groups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['clusters', '/clusters/{name}/node-groups', params, keyArgs] as const
}

export function useGetClustersNameNodeGroups<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.clusters>['node-groups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.clusters>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.clusters>['node-groups']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.clusters>['node-groups']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetClustersNameNodeGroupsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.clusters>['node-groups']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.clusters(params)['node-groups'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetClustersNameNodeGroups<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.clusters>['node-groups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.clusters>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.clusters>['node-groups']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.clusters>['node-groups']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetClustersNameNodeGroupsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.clusters>['node-groups']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.clusters(params)['node-groups'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostClustersNameNodeGroupsKey() {
  return ['clusters', '/clusters/{name}/node-groups', 'POST'] as const
}

export function usePostClustersNameNodeGroups<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.clusters>['node-groups']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.clusters>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.clusters>['node-groups']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.clusters>['node-groups']['post']>[0]
        options?: Parameters<ReturnType<typeof client.clusters>['node-groups']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostClustersNameNodeGroupsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.clusters>['node-groups']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.clusters>['node-groups']['post']>[0]
        options?: Parameters<ReturnType<typeof client.clusters>['node-groups']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.clusters>['node-groups']['post']>[0]
            options?: Parameters<ReturnType<typeof client.clusters>['node-groups']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .clusters(params)
          ['node-groups'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetClustersNameAddonsAddonNameKey(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['addons']>[0],
) {
  return ['clusters', '/clusters/{name}/addons/{addonName}', params, params2] as const
}

export function useGetClustersNameAddonsAddonName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.clusters>['addons']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['addons']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.clusters>['addons']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.clusters>['addons']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetClustersNameAddonsAddonNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.clusters>['addons']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.clusters(params).addons(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetClustersNameAddonsAddonName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.clusters>['addons']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['addons']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.clusters>['addons']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.clusters>['addons']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetClustersNameAddonsAddonNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.clusters>['addons']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.clusters(params).addons(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteClustersNameAddonsAddonNameKey() {
  return ['clusters', '/clusters/{name}/addons/{addonName}', 'DELETE'] as const
}

export function useDeleteClustersNameAddonsAddonName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.clusters>['addons']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['addons']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.clusters>['addons']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.clusters>['addons']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.clusters>['addons']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteClustersNameAddonsAddonNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.clusters>['addons']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.clusters>['addons']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.clusters>['addons']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.clusters>['addons']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.clusters>['addons']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .clusters(params)
          .addons(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetClustersNameKey(params: Parameters<typeof client.clusters>[0]) {
  return ['clusters', '/clusters/{name}', params] as const
}

export function useGetClustersName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.clusters>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.clusters>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.clusters>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.clusters>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetClustersNameKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.clusters>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.clusters(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetClustersName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.clusters>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.clusters>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.clusters>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.clusters>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetClustersNameKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.clusters>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.clusters(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteClustersNameKey() {
  return ['clusters', '/clusters/{name}', 'DELETE'] as const
}

export function useDeleteClustersName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.clusters>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.clusters>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.clusters>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.clusters>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.clusters>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteClustersNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.clusters>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.clusters>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.clusters>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.clusters>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.clusters>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.clusters(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetClustersNameFargateProfilesFargateProfileNameKey(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['fargate-profiles']>[0],
) {
  return [
    'clusters',
    '/clusters/{name}/fargate-profiles/{fargateProfileName}',
    params,
    params2,
  ] as const
}

export function useGetClustersNameFargateProfilesFargateProfileName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.clusters>['fargate-profiles']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['fargate-profiles']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.clusters>['fargate-profiles']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.clusters>['fargate-profiles']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetClustersNameFargateProfilesFargateProfileNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.clusters>['fargate-profiles']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .clusters(params)
          ['fargate-profiles'](params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetClustersNameFargateProfilesFargateProfileName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.clusters>['fargate-profiles']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['fargate-profiles']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.clusters>['fargate-profiles']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.clusters>['fargate-profiles']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetClustersNameFargateProfilesFargateProfileNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.clusters>['fargate-profiles']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .clusters(params)
          ['fargate-profiles'](params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteClustersNameFargateProfilesFargateProfileNameKey() {
  return ['clusters', '/clusters/{name}/fargate-profiles/{fargateProfileName}', 'DELETE'] as const
}

export function useDeleteClustersNameFargateProfilesFargateProfileName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.clusters>['fargate-profiles']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['fargate-profiles']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.clusters>['fargate-profiles']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.clusters>['fargate-profiles']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.clusters>['fargate-profiles']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteClustersNameFargateProfilesFargateProfileNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.clusters>['fargate-profiles']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.clusters>['fargate-profiles']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.clusters>['fargate-profiles']>['delete']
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
              ReturnType<ReturnType<typeof client.clusters>['fargate-profiles']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.clusters>['fargate-profiles']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .clusters(params)
          ['fargate-profiles'](params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetClustersNameNodeGroupsNodegroupNameKey(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['node-groups']>[0],
) {
  return ['clusters', '/clusters/{name}/node-groups/{nodegroupName}', params, params2] as const
}

export function useGetClustersNameNodeGroupsNodegroupName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.clusters>['node-groups']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['node-groups']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.clusters>['node-groups']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.clusters>['node-groups']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetClustersNameNodeGroupsNodegroupNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.clusters>['node-groups']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .clusters(params)
          ['node-groups'](params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetClustersNameNodeGroupsNodegroupName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.clusters>['node-groups']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['node-groups']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.clusters>['node-groups']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.clusters>['node-groups']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetClustersNameNodeGroupsNodegroupNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.clusters>['node-groups']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .clusters(params)
          ['node-groups'](params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteClustersNameNodeGroupsNodegroupNameKey() {
  return ['clusters', '/clusters/{name}/node-groups/{nodegroupName}', 'DELETE'] as const
}

export function useDeleteClustersNameNodeGroupsNodegroupName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.clusters>['node-groups']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['node-groups']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.clusters>['node-groups']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.clusters>['node-groups']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.clusters>['node-groups']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteClustersNameNodeGroupsNodegroupNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.clusters>['node-groups']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.clusters>['node-groups']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.clusters>['node-groups']>['delete']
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
              ReturnType<ReturnType<typeof client.clusters>['node-groups']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.clusters>['node-groups']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .clusters(params)
          ['node-groups'](params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteClusterRegistrationsNameKey() {
  return ['cluster-registrations', '/cluster-registrations/{name}', 'DELETE'] as const
}

export function useDeleteClusterRegistrationsName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['cluster-registrations']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['cluster-registrations']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['cluster-registrations']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['cluster-registrations']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['cluster-registrations']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteClusterRegistrationsNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['cluster-registrations']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['cluster-registrations']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['cluster-registrations']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client)['cluster-registrations']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['cluster-registrations']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client['cluster-registrations'](params).delete(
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

export function getGetAddonsConfigurationSchemasAddonNameAddonVersionKey(
  options: Parameters<
    (typeof client.addons)['configuration-schemas#addonName&addonVersion']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['addons', '/addons/configuration-schemas#addonName&addonVersion', keyArgs] as const
}

export function useGetAddonsConfigurationSchemasAddonNameAddonVersion<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.addons)['configuration-schemas#addonName&addonVersion']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.addons)['configuration-schemas#addonName&addonVersion']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.addons)['configuration-schemas#addonName&addonVersion']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAddonsConfigurationSchemasAddonNameAddonVersionKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client.addons)['configuration-schemas#addonName&addonVersion']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.addons['configuration-schemas#addonName&addonVersion'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAddonsConfigurationSchemasAddonNameAddonVersion<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.addons)['configuration-schemas#addonName&addonVersion']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.addons)['configuration-schemas#addonName&addonVersion']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.addons)['configuration-schemas#addonName&addonVersion']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAddonsConfigurationSchemasAddonNameAddonVersionKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client.addons)['configuration-schemas#addonName&addonVersion']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.addons['configuration-schemas#addonName&addonVersion'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAddonsSupportedVersionsKey(
  options?: Parameters<(typeof client.addons)['supported-versions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['addons', '/addons/supported-versions', keyArgs] as const
}

export function useGetAddonsSupportedVersions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.addons)['supported-versions']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.addons)['supported-versions']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.addons)['supported-versions']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAddonsSupportedVersionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.addons)['supported-versions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.addons['supported-versions'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAddonsSupportedVersions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.addons)['supported-versions']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.addons)['supported-versions']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.addons)['supported-versions']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAddonsSupportedVersionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.addons)['supported-versions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.addons['supported-versions'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostClustersNameIdentityProviderConfigsDescribeKey() {
  return ['clusters', '/clusters/{name}/identity-provider-configs/describe', 'POST'] as const
}

export function usePostClustersNameIdentityProviderConfigsDescribe<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.clusters>['identity-provider-configs']['describe']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.clusters>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.clusters>['identity-provider-configs']['describe']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.clusters>['identity-provider-configs']['describe']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.clusters>['identity-provider-configs']['describe']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostClustersNameIdentityProviderConfigsDescribeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.clusters>['identity-provider-configs']['describe']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.clusters>['identity-provider-configs']['describe']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.clusters>['identity-provider-configs']['describe']['post']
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
              ReturnType<typeof client.clusters>['identity-provider-configs']['describe']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.clusters>['identity-provider-configs']['describe']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .clusters(params)
          ['identity-provider-configs'].describe.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetClustersNameUpdatesUpdateIdKey(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['updates']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.clusters>['updates']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['clusters', '/clusters/{name}/updates/{updateId}', params, params2, keyArgs] as const
}

export function useGetClustersNameUpdatesUpdateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.clusters>['updates']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['updates']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.clusters>['updates']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.clusters>['updates']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetClustersNameUpdatesUpdateIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.clusters>['updates']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.clusters(params).updates(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetClustersNameUpdatesUpdateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.clusters>['updates']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['updates']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.clusters>['updates']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.clusters>['updates']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetClustersNameUpdatesUpdateIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.clusters>['updates']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.clusters(params).updates(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostClustersNameIdentityProviderConfigsDisassociateKey() {
  return ['clusters', '/clusters/{name}/identity-provider-configs/disassociate', 'POST'] as const
}

export function usePostClustersNameIdentityProviderConfigsDisassociate<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.clusters>['identity-provider-configs']['disassociate']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.clusters>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.clusters>['identity-provider-configs']['disassociate']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.clusters>['identity-provider-configs']['disassociate']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.clusters>['identity-provider-configs']['disassociate']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostClustersNameIdentityProviderConfigsDisassociateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.clusters>['identity-provider-configs']['disassociate']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.clusters>['identity-provider-configs']['disassociate']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.clusters>['identity-provider-configs']['disassociate']['post']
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
                typeof client.clusters
              >['identity-provider-configs']['disassociate']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                typeof client.clusters
              >['identity-provider-configs']['disassociate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .clusters(params)
          ['identity-provider-configs'].disassociate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetClustersNameIdentityProviderConfigsKey(
  params: Parameters<typeof client.clusters>[0],
  options?: Parameters<ReturnType<typeof client.clusters>['identity-provider-configs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['clusters', '/clusters/{name}/identity-provider-configs', params, keyArgs] as const
}

export function useGetClustersNameIdentityProviderConfigs<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.clusters>['identity-provider-configs']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.clusters>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.clusters>['identity-provider-configs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.clusters>['identity-provider-configs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetClustersNameIdentityProviderConfigsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.clusters>['identity-provider-configs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .clusters(params)
          ['identity-provider-configs'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetClustersNameIdentityProviderConfigs<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.clusters>['identity-provider-configs']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.clusters>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.clusters>['identity-provider-configs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.clusters>['identity-provider-configs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetClustersNameIdentityProviderConfigsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.clusters>['identity-provider-configs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .clusters(params)
          ['identity-provider-configs'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTagsResourceArnKey(params: Parameters<typeof client.tags>[0]) {
  return ['tags', '/tags/{resourceArn}', params] as const
}

export function useGetTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTagsResourceArnKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tags(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTagsResourceArnKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tags(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTagsResourceArnKey() {
  return ['tags', '/tags/{resourceArn}', 'POST'] as const
}

export function usePostTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tags>['post']>[0]
        options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTagsResourceArnKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tags>['post']>[0]
        options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.tags>['post']>[0]
            options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.tags(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetClustersNameUpdatesKey(
  params: Parameters<typeof client.clusters>[0],
  options?: Parameters<ReturnType<typeof client.clusters>['updates']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['clusters', '/clusters/{name}/updates', params, keyArgs] as const
}

export function useGetClustersNameUpdates<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.clusters>['updates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.clusters>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.clusters>['updates']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.clusters>['updates']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetClustersNameUpdatesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.clusters>['updates']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.clusters(params).updates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetClustersNameUpdates<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.clusters>['updates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.clusters>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.clusters>['updates']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.clusters>['updates']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetClustersNameUpdatesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.clusters>['updates']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.clusters(params).updates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostClustersNameUpdatesKey() {
  return ['clusters', '/clusters/{name}/updates', 'POST'] as const
}

export function usePostClustersNameUpdates<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.clusters>['updates']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.clusters>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.clusters>['updates']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.clusters>['updates']['post']>[0]
        options?: Parameters<ReturnType<typeof client.clusters>['updates']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostClustersNameUpdatesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.clusters>['updates']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.clusters>['updates']['post']>[0]
        options?: Parameters<ReturnType<typeof client.clusters>['updates']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.clusters>['updates']['post']>[0]
            options?: Parameters<ReturnType<typeof client.clusters>['updates']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.clusters(params).updates.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostClusterRegistrationsKey() {
  return ['cluster-registrations', '/cluster-registrations', 'POST'] as const
}

export function usePostClusterRegistrations<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['cluster-registrations']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['cluster-registrations']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['cluster-registrations']['post']>[0]
      options?: Parameters<(typeof client)['cluster-registrations']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostClusterRegistrationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['cluster-registrations']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['cluster-registrations']['post']>[0]
        options?: Parameters<(typeof client)['cluster-registrations']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['cluster-registrations']['post']>[0]
            options?: Parameters<(typeof client)['cluster-registrations']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['cluster-registrations'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostClustersNameAddonsAddonNameUpdateKey() {
  return ['clusters', '/clusters/{name}/addons/{addonName}/update', 'POST'] as const
}

export function usePostClustersNameAddonsAddonNameUpdate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.clusters>['addons']>['update']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['addons']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.clusters>['addons']>['update']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.clusters>['addons']>['update']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.clusters>['addons']>['update']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostClustersNameAddonsAddonNameUpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.clusters>['addons']>['update']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.clusters>['addons']>['update']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.clusters>['addons']>['update']['post']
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
              ReturnType<ReturnType<typeof client.clusters>['addons']>['update']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.clusters>['addons']>['update']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .clusters(params)
          .addons(params2)
          .update.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostClustersNameUpdateConfigKey() {
  return ['clusters', '/clusters/{name}/update-config', 'POST'] as const
}

export function usePostClustersNameUpdateConfig<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.clusters>['update-config']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.clusters>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.clusters>['update-config']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.clusters>['update-config']['post']>[0]
        options?: Parameters<ReturnType<typeof client.clusters>['update-config']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostClustersNameUpdateConfigKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.clusters>['update-config']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.clusters>['update-config']['post']>[0]
        options?: Parameters<ReturnType<typeof client.clusters>['update-config']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.clusters>['update-config']['post']>[0]
            options?: Parameters<ReturnType<typeof client.clusters>['update-config']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .clusters(params)
          ['update-config'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostClustersNameNodeGroupsNodegroupNameUpdateConfigKey() {
  return ['clusters', '/clusters/{name}/node-groups/{nodegroupName}/update-config', 'POST'] as const
}

export function usePostClustersNameNodeGroupsNodegroupNameUpdateConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.clusters>['node-groups']>['update-config']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['node-groups']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.clusters>['node-groups']>['update-config']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.clusters>['node-groups']>['update-config']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.clusters>['node-groups']>['update-config']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostClustersNameNodeGroupsNodegroupNameUpdateConfigKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.clusters>['node-groups']>['update-config']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.clusters>['node-groups']>['update-config']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.clusters>['node-groups']>['update-config']['post']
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
              ReturnType<ReturnType<typeof client.clusters>['node-groups']>['update-config']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.clusters>['node-groups']>['update-config']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .clusters(params)
          ['node-groups'](params2)
          ['update-config'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostClustersNameNodeGroupsNodegroupNameUpdateVersionKey() {
  return [
    'clusters',
    '/clusters/{name}/node-groups/{nodegroupName}/update-version',
    'POST',
  ] as const
}

export function usePostClustersNameNodeGroupsNodegroupNameUpdateVersion<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.clusters>['node-groups']>['update-version']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['node-groups']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.clusters>['node-groups']>['update-version']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.clusters>['node-groups']>['update-version']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.clusters>['node-groups']>['update-version']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostClustersNameNodeGroupsNodegroupNameUpdateVersionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.clusters>['node-groups']>['update-version']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.clusters>['node-groups']>['update-version']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.clusters>['node-groups']>['update-version']['post']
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
                ReturnType<typeof client.clusters>['node-groups']
              >['update-version']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.clusters>['node-groups']
              >['update-version']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .clusters(params)
          ['node-groups'](params2)
          ['update-version'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
