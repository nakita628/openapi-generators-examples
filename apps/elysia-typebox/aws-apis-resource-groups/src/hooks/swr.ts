import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getDeleteGroupKey() {
  return ['delete-group'] as const
}

export function getGetAccountSettingsKey() {
  return ['get-account-settings'] as const
}

export function getGetGroupKey() {
  return ['get-group'] as const
}

export function getGetGroupConfigurationKey() {
  return ['get-group-configuration'] as const
}

export function getGetGroupQueryKey() {
  return ['get-group-query'] as const
}

export function getGroupResourcesKey() {
  return ['group-resources'] as const
}

export function getGroupsKey() {
  return ['groups'] as const
}

export function getGroupsListKey() {
  return ['groups-list'] as const
}

export function getListGroupResourcesKey() {
  return ['list-group-resources'] as const
}

export function getPutGroupConfigurationKey() {
  return ['put-group-configuration'] as const
}

export function getResourcesKey() {
  return ['resources'] as const
}

export function getUngroupResourcesKey() {
  return ['ungroup-resources'] as const
}

export function getUpdateAccountSettingsKey() {
  return ['update-account-settings'] as const
}

export function getUpdateGroupKey() {
  return ['update-group'] as const
}

export function getUpdateGroupQueryKey() {
  return ['update-group-query'] as const
}

export function getPostGroupsKey() {
  return ['groups', '/groups', 'POST'] as const
}

export function usePostGroups<
  TError = Exclude<Awaited<ReturnType<typeof client.groups.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.groups.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.groups.post>[0]
      options?: Parameters<typeof client.groups.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGroupsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.groups.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.groups.post>[0]
        options?: Parameters<typeof client.groups.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.groups.post>[0]
            options?: Parameters<typeof client.groups.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.groups.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDeleteGroupKey() {
  return ['delete-group', '/delete-group', 'POST'] as const
}

export function usePostDeleteGroup<
  TError = Exclude<Awaited<ReturnType<(typeof client)['delete-group']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['delete-group']['post']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['delete-group']['post']>[0]
      options?: Parameters<(typeof client)['delete-group']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDeleteGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['delete-group']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['delete-group']['post']>[0]
        options?: Parameters<(typeof client)['delete-group']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['delete-group']['post']>[0]
            options?: Parameters<(typeof client)['delete-group']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['delete-group'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGetAccountSettingsKey() {
  return ['get-account-settings', '/get-account-settings', 'POST'] as const
}

export function usePostGetAccountSettings<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['get-account-settings']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['get-account-settings']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client)['get-account-settings']['post']>[0]
      options?: Parameters<(typeof client)['get-account-settings']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGetAccountSettingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['get-account-settings']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client)['get-account-settings']['post']>[0]
        options?: Parameters<(typeof client)['get-account-settings']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client)['get-account-settings']['post']>[0]
            options?: Parameters<(typeof client)['get-account-settings']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['get-account-settings'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGetGroupKey() {
  return ['get-group', '/get-group', 'POST'] as const
}

export function usePostGetGroup<
  TError = Exclude<Awaited<ReturnType<(typeof client)['get-group']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['get-group']['post']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['get-group']['post']>[0]
      options?: Parameters<(typeof client)['get-group']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGetGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<(typeof client)['get-group']['post']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['get-group']['post']>[0]
        options?: Parameters<(typeof client)['get-group']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['get-group']['post']>[0]
            options?: Parameters<(typeof client)['get-group']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['get-group'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGetGroupConfigurationKey() {
  return ['get-group-configuration', '/get-group-configuration', 'POST'] as const
}

export function usePostGetGroupConfiguration<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['get-group-configuration']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['get-group-configuration']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['get-group-configuration']['post']>[0]
      options?: Parameters<(typeof client)['get-group-configuration']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGetGroupConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['get-group-configuration']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['get-group-configuration']['post']>[0]
        options?: Parameters<(typeof client)['get-group-configuration']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['get-group-configuration']['post']>[0]
            options?: Parameters<(typeof client)['get-group-configuration']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['get-group-configuration'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGetGroupQueryKey() {
  return ['get-group-query', '/get-group-query', 'POST'] as const
}

export function usePostGetGroupQuery<
  TError = Exclude<Awaited<ReturnType<(typeof client)['get-group-query']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['get-group-query']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['get-group-query']['post']>[0]
      options?: Parameters<(typeof client)['get-group-query']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGetGroupQueryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['get-group-query']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['get-group-query']['post']>[0]
        options?: Parameters<(typeof client)['get-group-query']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['get-group-query']['post']>[0]
            options?: Parameters<(typeof client)['get-group-query']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['get-group-query'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetResourcesArnTagsKey(params: Parameters<typeof client.resources>[0]) {
  return ['resources', '/resources/{Arn}/tags', params] as const
}

export function useGetResourcesArnTags<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.resources>['tags']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.resources>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.resources>['tags']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.resources>['tags']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetResourcesArnTagsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.resources>['tags']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.resources(params).tags.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetResourcesArnTags<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.resources>['tags']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.resources>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.resources>['tags']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.resources>['tags']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetResourcesArnTagsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.resources>['tags']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.resources(params).tags.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutResourcesArnTagsKey() {
  return ['resources', '/resources/{Arn}/tags', 'PUT'] as const
}

export function usePutResourcesArnTags<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.resources>['tags']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.resources>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.resources>['tags']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.resources>['tags']['put']>[0]
        options?: Parameters<ReturnType<typeof client.resources>['tags']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutResourcesArnTagsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.resources>['tags']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.resources>['tags']['put']>[0]
        options?: Parameters<ReturnType<typeof client.resources>['tags']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.resources>['tags']['put']>[0]
            options?: Parameters<ReturnType<typeof client.resources>['tags']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.resources(params).tags.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchResourcesArnTagsKey() {
  return ['resources', '/resources/{Arn}/tags', 'PATCH'] as const
}

export function usePatchResourcesArnTags<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.resources>['tags']['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.resources>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.resources>['tags']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.resources>['tags']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.resources>['tags']['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchResourcesArnTagsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.resources>['tags']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.resources>['tags']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.resources>['tags']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.resources>['tags']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.resources>['tags']['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.resources(params).tags.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGroupResourcesKey() {
  return ['group-resources', '/group-resources', 'POST'] as const
}

export function usePostGroupResources<
  TError = Exclude<Awaited<ReturnType<(typeof client)['group-resources']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['group-resources']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['group-resources']['post']>[0]
      options?: Parameters<(typeof client)['group-resources']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGroupResourcesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['group-resources']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['group-resources']['post']>[0]
        options?: Parameters<(typeof client)['group-resources']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['group-resources']['post']>[0]
            options?: Parameters<(typeof client)['group-resources']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['group-resources'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostListGroupResourcesKey() {
  return ['list-group-resources', '/list-group-resources', 'POST'] as const
}

export function usePostListGroupResources<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['list-group-resources']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['list-group-resources']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['list-group-resources']['post']>[0]
      options?: Parameters<(typeof client)['list-group-resources']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostListGroupResourcesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['list-group-resources']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['list-group-resources']['post']>[0]
        options?: Parameters<(typeof client)['list-group-resources']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['list-group-resources']['post']>[0]
            options?: Parameters<(typeof client)['list-group-resources']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['list-group-resources'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGroupsListKey() {
  return ['groups-list', '/groups-list', 'POST'] as const
}

export function usePostGroupsList<
  TError = Exclude<Awaited<ReturnType<(typeof client)['groups-list']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['groups-list']['post']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['groups-list']['post']>[0]
      options?: Parameters<(typeof client)['groups-list']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGroupsListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<(typeof client)['groups-list']['post']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['groups-list']['post']>[0]
        options?: Parameters<(typeof client)['groups-list']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['groups-list']['post']>[0]
            options?: Parameters<(typeof client)['groups-list']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['groups-list'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPutGroupConfigurationKey() {
  return ['put-group-configuration', '/put-group-configuration', 'POST'] as const
}

export function usePostPutGroupConfiguration<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['put-group-configuration']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['put-group-configuration']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['put-group-configuration']['post']>[0]
      options?: Parameters<(typeof client)['put-group-configuration']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPutGroupConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['put-group-configuration']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['put-group-configuration']['post']>[0]
        options?: Parameters<(typeof client)['put-group-configuration']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['put-group-configuration']['post']>[0]
            options?: Parameters<(typeof client)['put-group-configuration']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['put-group-configuration'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostResourcesSearchKey() {
  return ['resources', '/resources/search', 'POST'] as const
}

export function usePostResourcesSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.resources.search.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.resources.search.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.resources.search.post>[0]
      options?: Parameters<typeof client.resources.search.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostResourcesSearchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.resources.search.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.resources.search.post>[0]
        options?: Parameters<typeof client.resources.search.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.resources.search.post>[0]
            options?: Parameters<typeof client.resources.search.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.resources.search.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUngroupResourcesKey() {
  return ['ungroup-resources', '/ungroup-resources', 'POST'] as const
}

export function usePostUngroupResources<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['ungroup-resources']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['ungroup-resources']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['ungroup-resources']['post']>[0]
      options?: Parameters<(typeof client)['ungroup-resources']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUngroupResourcesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['ungroup-resources']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['ungroup-resources']['post']>[0]
        options?: Parameters<(typeof client)['ungroup-resources']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['ungroup-resources']['post']>[0]
            options?: Parameters<(typeof client)['ungroup-resources']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['ungroup-resources'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUpdateAccountSettingsKey() {
  return ['update-account-settings', '/update-account-settings', 'POST'] as const
}

export function usePostUpdateAccountSettings<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['update-account-settings']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['update-account-settings']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['update-account-settings']['post']>[0]
      options?: Parameters<(typeof client)['update-account-settings']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUpdateAccountSettingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['update-account-settings']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['update-account-settings']['post']>[0]
        options?: Parameters<(typeof client)['update-account-settings']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['update-account-settings']['post']>[0]
            options?: Parameters<(typeof client)['update-account-settings']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['update-account-settings'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUpdateGroupKey() {
  return ['update-group', '/update-group', 'POST'] as const
}

export function usePostUpdateGroup<
  TError = Exclude<Awaited<ReturnType<(typeof client)['update-group']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['update-group']['post']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['update-group']['post']>[0]
      options?: Parameters<(typeof client)['update-group']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUpdateGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['update-group']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['update-group']['post']>[0]
        options?: Parameters<(typeof client)['update-group']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['update-group']['post']>[0]
            options?: Parameters<(typeof client)['update-group']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['update-group'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUpdateGroupQueryKey() {
  return ['update-group-query', '/update-group-query', 'POST'] as const
}

export function usePostUpdateGroupQuery<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['update-group-query']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['update-group-query']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['update-group-query']['post']>[0]
      options?: Parameters<(typeof client)['update-group-query']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUpdateGroupQueryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['update-group-query']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['update-group-query']['post']>[0]
        options?: Parameters<(typeof client)['update-group-query']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['update-group-query']['post']>[0]
            options?: Parameters<(typeof client)['update-group-query']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['update-group-query'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
