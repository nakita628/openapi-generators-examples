import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getGroupKey() {
  return ['group'] as const
}

export function getMonitorKey() {
  return ['monitor'] as const
}

export function getOrgKey() {
  return ['org'] as const
}

export function getOrgsKey() {
  return ['orgs'] as const
}

export function getReportingKey() {
  return ['reporting'] as const
}

export function getTestKey() {
  return ['test'] as const
}

export function getUserKey() {
  return ['user'] as const
}

export function getPostGroupGroupIdAuditKey() {
  return ['group', '/group/{groupId}/audit', 'POST'] as const
}

export function usePostGroupGroupIdAudit<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.group>['audit']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.group>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.group>['audit']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.group>['audit']['post']>[0]
        options?: Parameters<ReturnType<typeof client.group>['audit']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGroupGroupIdAuditKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.group>['audit']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.group>['audit']['post']>[0]
        options?: Parameters<ReturnType<typeof client.group>['audit']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.group>['audit']['post']>[0]
            options?: Parameters<ReturnType<typeof client.group>['audit']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.group(params).audit.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGroupGroupIdMembersKey(params: Parameters<typeof client.group>[0]) {
  return ['group', '/group/{groupId}/members', params] as const
}

export function useGetGroupGroupIdMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.group>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.group>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.group>['members']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.group>['members']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGroupGroupIdMembersKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.group>['members']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.group(params).members.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGroupGroupIdMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.group>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.group>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.group>['members']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.group>['members']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGroupGroupIdMembersKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.group>['members']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.group(params).members.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostGroupGroupIdOrgOrgIdMembersKey() {
  return ['group', '/group/{groupId}/org/{orgId}/members', 'POST'] as const
}

export function usePostGroupGroupIdOrgOrgIdMembers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.group>['org']>['members']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.group>[0],
  params2: Parameters<ReturnType<typeof client.group>['org']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.group>['org']>['members']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.group>['org']>['members']['post']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.group>['org']>['members']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGroupGroupIdOrgOrgIdMembersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.group>['org']>['members']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.group>['org']>['members']['post']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.group>['org']>['members']['post']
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
              ReturnType<ReturnType<typeof client.group>['org']>['members']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.group>['org']>['members']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .group(params)
          .org(params2)
          .members.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGroupGroupIdOrgsKey(
  params: Parameters<typeof client.group>[0],
  options?: Parameters<ReturnType<typeof client.group>['orgs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['group', '/group/{groupId}/orgs', params, keyArgs] as const
}

export function useGetGroupGroupIdOrgs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.group>['orgs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.group>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.group>['orgs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.group>['orgs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGroupGroupIdOrgsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.group>['orgs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.group(params).orgs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGroupGroupIdOrgs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.group>['orgs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.group>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.group>['orgs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.group>['orgs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGroupGroupIdOrgsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.group>['orgs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.group(params).orgs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGroupGroupIdRolesKey(params: Parameters<typeof client.group>[0]) {
  return ['group', '/group/{groupId}/roles', params] as const
}

export function useGetGroupGroupIdRoles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.group>['roles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.group>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.group>['roles']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.group>['roles']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGroupGroupIdRolesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.group>['roles']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.group(params).roles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGroupGroupIdRoles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.group>['roles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.group>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.group>['roles']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.group>['roles']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGroupGroupIdRolesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.group>['roles']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.group(params).roles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGroupGroupIdSettingsKey(params: Parameters<typeof client.group>[0]) {
  return ['group', '/group/{groupId}/settings', params] as const
}

export function useGetGroupGroupIdSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.group>['settings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.group>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.group>['settings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.group>['settings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGroupGroupIdSettingsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.group>['settings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.group(params).settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGroupGroupIdSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.group>['settings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.group>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.group>['settings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.group>['settings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGroupGroupIdSettingsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.group>['settings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.group(params).settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutGroupGroupIdSettingsKey() {
  return ['group', '/group/{groupId}/settings', 'PUT'] as const
}

export function usePutGroupGroupIdSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.group>['settings']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.group>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.group>['settings']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.group>['settings']['put']>[0]
        options?: Parameters<ReturnType<typeof client.group>['settings']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutGroupGroupIdSettingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.group>['settings']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.group>['settings']['put']>[0]
        options?: Parameters<ReturnType<typeof client.group>['settings']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.group>['settings']['put']>[0]
            options?: Parameters<ReturnType<typeof client.group>['settings']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.group(params).settings.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGroupGroupIdTagsKey(
  params: Parameters<typeof client.group>[0],
  options?: Parameters<ReturnType<typeof client.group>['tags']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['group', '/group/{groupId}/tags', params, keyArgs] as const
}

export function useGetGroupGroupIdTags<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.group>['tags']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.group>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.group>['tags']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.group>['tags']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGroupGroupIdTagsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.group>['tags']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.group(params).tags.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGroupGroupIdTags<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.group>['tags']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.group>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.group>['tags']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.group>['tags']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGroupGroupIdTagsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.group>['tags']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.group(params).tags.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostGroupGroupIdTagsDeleteKey() {
  return ['group', '/group/{groupId}/tags/delete', 'POST'] as const
}

export function usePostGroupGroupIdTagsDelete<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.group>['tags']['delete']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.group>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.group>['tags']['delete']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.group>['tags']['delete']['post']>[0]
        options?: Parameters<ReturnType<typeof client.group>['tags']['delete']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGroupGroupIdTagsDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.group>['tags']['delete']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.group>['tags']['delete']['post']>[0]
        options?: Parameters<ReturnType<typeof client.group>['tags']['delete']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.group>['tags']['delete']['post']>[0]
            options?: Parameters<ReturnType<typeof client.group>['tags']['delete']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.group(params).tags.delete.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMonitorDepGraphKey() {
  return ['monitor', '/monitor/dep-graph', 'POST'] as const
}

export function usePostMonitorDepGraph<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.monitor)['dep-graph']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.monitor)['dep-graph']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.monitor)['dep-graph']['post']>[0]
      options?: Parameters<(typeof client.monitor)['dep-graph']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMonitorDepGraphKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.monitor)['dep-graph']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.monitor)['dep-graph']['post']>[0]
        options?: Parameters<(typeof client.monitor)['dep-graph']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.monitor)['dep-graph']['post']>[0]
            options?: Parameters<(typeof client.monitor)['dep-graph']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.monitor['dep-graph'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOrgKey() {
  return ['org', '/org', 'POST'] as const
}

export function usePostOrg<
  TError = Exclude<Awaited<ReturnType<typeof client.org.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.org.post>>, { error: null }>['data'],
    TError,
    Key,
    { body: Parameters<typeof client.org.post>[0]; options?: Parameters<typeof client.org.post>[1] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrgKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.org.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.org.post>[0]
        options?: Parameters<typeof client.org.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.org.post>[0]
            options?: Parameters<typeof client.org.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.org.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteOrgOrgIdKey() {
  return ['org', '/org/{orgId}', 'DELETE'] as const
}

export function useDeleteOrgOrgId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.org>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.org>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.org>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.org>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.org>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOrgOrgIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.org>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.org>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.org>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.org>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.org>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.org(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOrgOrgIdAuditKey() {
  return ['org', '/org/{orgId}/audit', 'POST'] as const
}

export function usePostOrgOrgIdAudit<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.org>['audit']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.org>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.org>['audit']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.org>['audit']['post']>[0]
        options?: Parameters<ReturnType<typeof client.org>['audit']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrgOrgIdAuditKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.org>['audit']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.org>['audit']['post']>[0]
        options?: Parameters<ReturnType<typeof client.org>['audit']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.org>['audit']['post']>[0]
            options?: Parameters<ReturnType<typeof client.org>['audit']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.org(params).audit.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOrgOrgIdDependenciesKey() {
  return ['org', '/org/{orgId}/dependencies', 'POST'] as const
}

export function usePostOrgOrgIdDependencies<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.org>['dependencies']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.org>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.org>['dependencies']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.org>['dependencies']['post']>[0]
        options?: Parameters<ReturnType<typeof client.org>['dependencies']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrgOrgIdDependenciesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.org>['dependencies']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.org>['dependencies']['post']>[0]
        options?: Parameters<ReturnType<typeof client.org>['dependencies']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.org>['dependencies']['post']>[0]
            options?: Parameters<ReturnType<typeof client.org>['dependencies']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.org(params).dependencies.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOrgOrgIdEntitlementEntitlementKeyKey(
  params: Parameters<typeof client.org>[0],
  params2: Parameters<ReturnType<typeof client.org>['entitlement']>[0],
) {
  return ['org', '/org/{orgId}/entitlement/{entitlementKey}', params, params2] as const
}

export function useGetOrgOrgIdEntitlementEntitlementKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.org>['entitlement']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.org>[0],
  params2: Parameters<ReturnType<typeof client.org>['entitlement']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.org>['entitlement']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.org>['entitlement']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrgOrgIdEntitlementEntitlementKeyKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.org>['entitlement']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.org(params).entitlement(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrgOrgIdEntitlementEntitlementKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.org>['entitlement']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.org>[0],
  params2: Parameters<ReturnType<typeof client.org>['entitlement']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.org>['entitlement']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.org>['entitlement']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrgOrgIdEntitlementEntitlementKeyKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.org>['entitlement']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.org(params).entitlement(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOrgOrgIdEntitlementsKey(params: Parameters<typeof client.org>[0]) {
  return ['org', '/org/{orgId}/entitlements', params] as const
}

export function useGetOrgOrgIdEntitlements<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.org>['entitlements']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.org>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.org>['entitlements']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.org>['entitlements']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrgOrgIdEntitlementsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.org>['entitlements']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.org(params).entitlements.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrgOrgIdEntitlements<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.org>['entitlements']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.org>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.org>['entitlements']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.org>['entitlements']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrgOrgIdEntitlementsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.org>['entitlements']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.org(params).entitlements.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOrgOrgIdIntegrationsKey(params: Parameters<typeof client.org>[0]) {
  return ['org', '/org/{orgId}/integrations', params] as const
}

export function useGetOrgOrgIdIntegrations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.org>['integrations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.org>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.org>['integrations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.org>['integrations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrgOrgIdIntegrationsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.org>['integrations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.org(params).integrations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrgOrgIdIntegrations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.org>['integrations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.org>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.org>['integrations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.org>['integrations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrgOrgIdIntegrationsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.org>['integrations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.org(params).integrations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOrgOrgIdIntegrationsKey() {
  return ['org', '/org/{orgId}/integrations', 'POST'] as const
}

export function usePostOrgOrgIdIntegrations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.org>['integrations']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.org>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.org>['integrations']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.org>['integrations']['post']>[0]
        options?: Parameters<ReturnType<typeof client.org>['integrations']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrgOrgIdIntegrationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.org>['integrations']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.org>['integrations']['post']>[0]
        options?: Parameters<ReturnType<typeof client.org>['integrations']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.org>['integrations']['post']>[0]
            options?: Parameters<ReturnType<typeof client.org>['integrations']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.org(params).integrations.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutOrgOrgIdIntegrationsIntegrationIdKey() {
  return ['org', '/org/{orgId}/integrations/{integrationId}', 'PUT'] as const
}

export function usePutOrgOrgIdIntegrationsIntegrationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.org>['integrations']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.org>[0],
  params2: Parameters<ReturnType<typeof client.org>['integrations']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.org>['integrations']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.org>['integrations']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.org>['integrations']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutOrgOrgIdIntegrationsIntegrationIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.org>['integrations']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.org>['integrations']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.org>['integrations']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.org>['integrations']>['put']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.org>['integrations']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .org(params)
          .integrations(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteOrgOrgIdIntegrationsIntegrationIdAuthenticationKey() {
  return ['org', '/org/{orgId}/integrations/{integrationId}/authentication', 'DELETE'] as const
}

export function useDeleteOrgOrgIdIntegrationsIntegrationIdAuthentication<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.org>['integrations']>['authentication']['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.org>[0],
  params2: Parameters<ReturnType<typeof client.org>['integrations']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.org>['integrations']>['authentication']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.org>['integrations']>['authentication']['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.org>['integrations']>['authentication']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOrgOrgIdIntegrationsIntegrationIdAuthenticationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.org>['integrations']>['authentication']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.org>['integrations']>['authentication']['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.org>['integrations']>['authentication']['delete']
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
              ReturnType<ReturnType<typeof client.org>['integrations']>['authentication']['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.org>['integrations']>['authentication']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .org(params)
          .integrations(params2)
          .authentication.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOrgOrgIdIntegrationsIntegrationIdAuthenticationProvisionTokenKey() {
  return [
    'org',
    '/org/{orgId}/integrations/{integrationId}/authentication/provision-token',
    'POST',
  ] as const
}

export function usePostOrgOrgIdIntegrationsIntegrationIdAuthenticationProvisionToken<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.org>['integrations']
        >['authentication']['provision-token']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.org>[0],
  params2: Parameters<ReturnType<typeof client.org>['integrations']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.org>['integrations']
            >['authentication']['provision-token']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<typeof client.org>['integrations']
          >['authentication']['provision-token']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.org>['integrations']
          >['authentication']['provision-token']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostOrgOrgIdIntegrationsIntegrationIdAuthenticationProvisionTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.org>['integrations']
            >['authentication']['provision-token']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<typeof client.org>['integrations']
          >['authentication']['provision-token']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.org>['integrations']
          >['authentication']['provision-token']['post']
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
                ReturnType<typeof client.org>['integrations']
              >['authentication']['provision-token']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.org>['integrations']
              >['authentication']['provision-token']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .org(params)
          .integrations(params2)
          .authentication['provision-token'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOrgOrgIdIntegrationsIntegrationIdAuthenticationSwitchTokenKey() {
  return [
    'org',
    '/org/{orgId}/integrations/{integrationId}/authentication/switch-token',
    'POST',
  ] as const
}

export function usePostOrgOrgIdIntegrationsIntegrationIdAuthenticationSwitchToken<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.org>['integrations']
        >['authentication']['switch-token']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.org>[0],
  params2: Parameters<ReturnType<typeof client.org>['integrations']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.org>['integrations']
            >['authentication']['switch-token']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<typeof client.org>['integrations']
          >['authentication']['switch-token']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.org>['integrations']
          >['authentication']['switch-token']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrgOrgIdIntegrationsIntegrationIdAuthenticationSwitchTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.org>['integrations']
            >['authentication']['switch-token']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<typeof client.org>['integrations']
          >['authentication']['switch-token']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.org>['integrations']
          >['authentication']['switch-token']['post']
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
                ReturnType<typeof client.org>['integrations']
              >['authentication']['switch-token']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.org>['integrations']
              >['authentication']['switch-token']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .org(params)
          .integrations(params2)
          .authentication['switch-token'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOrgOrgIdIntegrationsIntegrationIdCloneKey() {
  return ['org', '/org/{orgId}/integrations/{integrationId}/clone', 'POST'] as const
}

export function usePostOrgOrgIdIntegrationsIntegrationIdClone<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.org>['integrations']>['clone']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.org>[0],
  params2: Parameters<ReturnType<typeof client.org>['integrations']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.org>['integrations']>['clone']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.org>['integrations']>['clone']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.org>['integrations']>['clone']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrgOrgIdIntegrationsIntegrationIdCloneKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.org>['integrations']>['clone']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.org>['integrations']>['clone']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.org>['integrations']>['clone']['post']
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
              ReturnType<ReturnType<typeof client.org>['integrations']>['clone']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.org>['integrations']>['clone']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .org(params)
          .integrations(params2)
          .clone.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOrgOrgIdIntegrationsIntegrationIdImportKey() {
  return ['org', '/org/{orgId}/integrations/{integrationId}/import', 'POST'] as const
}

export function usePostOrgOrgIdIntegrationsIntegrationIdImport<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.org>['integrations']>['import']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.org>[0],
  params2: Parameters<ReturnType<typeof client.org>['integrations']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.org>['integrations']>['import']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.org>['integrations']>['import']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.org>['integrations']>['import']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrgOrgIdIntegrationsIntegrationIdImportKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.org>['integrations']>['import']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.org>['integrations']>['import']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.org>['integrations']>['import']['post']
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
              ReturnType<ReturnType<typeof client.org>['integrations']>['import']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.org>['integrations']>['import']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .org(params)
          .integrations(params2)
          .import.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOrgOrgIdIntegrationsIntegrationIdImportJobIdKey(
  params: Parameters<typeof client.org>[0],
  params2: Parameters<ReturnType<typeof client.org>['integrations']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.org>['integrations']>['import']>[0],
) {
  return [
    'org',
    '/org/{orgId}/integrations/{integrationId}/import/{jobId}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetOrgOrgIdIntegrationsIntegrationIdImportJobId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.org>['integrations']>['import']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.org>[0],
  params2: Parameters<ReturnType<typeof client.org>['integrations']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.org>['integrations']>['import']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.org>['integrations']>['import']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.org>['integrations']>['import']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrgOrgIdIntegrationsIntegrationIdImportJobIdKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.org>['integrations']>['import']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .org(params)
          .integrations(params2)
          .import(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrgOrgIdIntegrationsIntegrationIdImportJobId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.org>['integrations']>['import']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.org>[0],
  params2: Parameters<ReturnType<typeof client.org>['integrations']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.org>['integrations']>['import']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.org>['integrations']>['import']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.org>['integrations']>['import']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrgOrgIdIntegrationsIntegrationIdImportJobIdKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.org>['integrations']>['import']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .org(params)
          .integrations(params2)
          .import(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOrgOrgIdIntegrationsIntegrationIdSettingsKey(
  params: Parameters<typeof client.org>[0],
  params2: Parameters<ReturnType<typeof client.org>['integrations']>[0],
) {
  return ['org', '/org/{orgId}/integrations/{integrationId}/settings', params, params2] as const
}

export function useGetOrgOrgIdIntegrationsIntegrationIdSettings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.org>['integrations']>['settings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.org>[0],
  params2: Parameters<ReturnType<typeof client.org>['integrations']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.org>['integrations']>['settings']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.org>['integrations']>['settings']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrgOrgIdIntegrationsIntegrationIdSettingsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.org>['integrations']>['settings']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .org(params)
          .integrations(params2)
          .settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrgOrgIdIntegrationsIntegrationIdSettings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.org>['integrations']>['settings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.org>[0],
  params2: Parameters<ReturnType<typeof client.org>['integrations']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.org>['integrations']>['settings']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.org>['integrations']>['settings']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrgOrgIdIntegrationsIntegrationIdSettingsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.org>['integrations']>['settings']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .org(params)
          .integrations(params2)
          .settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutOrgOrgIdIntegrationsIntegrationIdSettingsKey() {
  return ['org', '/org/{orgId}/integrations/{integrationId}/settings', 'PUT'] as const
}

export function usePutOrgOrgIdIntegrationsIntegrationIdSettings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.org>['integrations']>['settings']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.org>[0],
  params2: Parameters<ReturnType<typeof client.org>['integrations']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.org>['integrations']>['settings']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.org>['integrations']>['settings']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.org>['integrations']>['settings']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutOrgOrgIdIntegrationsIntegrationIdSettingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.org>['integrations']>['settings']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.org>['integrations']>['settings']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.org>['integrations']>['settings']['put']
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
              ReturnType<ReturnType<typeof client.org>['integrations']>['settings']['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.org>['integrations']>['settings']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .org(params)
          .integrations(params2)
          .settings.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOrgOrgIdIntegrationsTypeKey(
  params: Parameters<typeof client.org>[0],
  params2: Parameters<ReturnType<typeof client.org>['integrations']>[0],
) {
  return ['org', '/org/{orgId}/integrations/{type}', params, params2] as const
}

export function useGetOrgOrgIdIntegrationsType<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.org>['integrations']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.org>[0],
  params2: Parameters<ReturnType<typeof client.org>['integrations']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.org>['integrations']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.org>['integrations']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrgOrgIdIntegrationsTypeKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.org>['integrations']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.org(params).integrations(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrgOrgIdIntegrationsType<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.org>['integrations']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.org>[0],
  params2: Parameters<ReturnType<typeof client.org>['integrations']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.org>['integrations']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.org>['integrations']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrgOrgIdIntegrationsTypeKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.org>['integrations']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.org(params).integrations(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOrgOrgIdInviteKey() {
  return ['org', '/org/{orgId}/invite', 'POST'] as const
}

export function usePostOrgOrgIdInvite<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.org>['invite']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.org>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.org>['invite']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.org>['invite']['post']>[0]
        options?: Parameters<ReturnType<typeof client.org>['invite']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrgOrgIdInviteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.org>['invite']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.org>['invite']['post']>[0]
        options?: Parameters<ReturnType<typeof client.org>['invite']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.org>['invite']['post']>[0]
            options?: Parameters<ReturnType<typeof client.org>['invite']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.org(params).invite.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOrgOrgIdLicensesKey() {
  return ['org', '/org/{orgId}/licenses', 'POST'] as const
}

export function usePostOrgOrgIdLicenses<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.org>['licenses']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.org>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.org>['licenses']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.org>['licenses']['post']>[0]
        options?: Parameters<ReturnType<typeof client.org>['licenses']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrgOrgIdLicensesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.org>['licenses']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.org>['licenses']['post']>[0]
        options?: Parameters<ReturnType<typeof client.org>['licenses']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.org>['licenses']['post']>[0]
            options?: Parameters<ReturnType<typeof client.org>['licenses']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.org(params).licenses.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOrgOrgIdMembersKey(
  params: Parameters<typeof client.org>[0],
  options?: Parameters<ReturnType<typeof client.org>['members']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['org', '/org/{orgId}/members', params, keyArgs] as const
}

export function useGetOrgOrgIdMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.org>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.org>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.org>['members']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.org>['members']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrgOrgIdMembersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.org>['members']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.org(params).members.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrgOrgIdMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.org>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.org>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.org>['members']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.org>['members']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrgOrgIdMembersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.org>['members']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.org(params).members.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutOrgOrgIdMembersUpdateUserIdKey() {
  return ['org', '/org/{orgId}/members/update/{userId}', 'PUT'] as const
}

export function usePutOrgOrgIdMembersUpdateUserId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.org>['members']['update']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.org>[0],
  params2: Parameters<ReturnType<typeof client.org>['members']['update']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.org>['members']['update']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.org>['members']['update']>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.org>['members']['update']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutOrgOrgIdMembersUpdateUserIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.org>['members']['update']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.org>['members']['update']>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.org>['members']['update']>['put']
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
              ReturnType<ReturnType<typeof client.org>['members']['update']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.org>['members']['update']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .org(params)
          .members.update(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutOrgOrgIdMembersUserIdKey() {
  return ['org', '/org/{orgId}/members/{userId}', 'PUT'] as const
}

export function usePutOrgOrgIdMembersUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.org>['members']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.org>[0],
  params2: Parameters<ReturnType<typeof client.org>['members']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.org>['members']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.org>['members']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.org>['members']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutOrgOrgIdMembersUserIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.org>['members']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.org>['members']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.org>['members']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.org>['members']>['put']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.org>['members']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.org(params).members(params2).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteOrgOrgIdMembersUserIdKey() {
  return ['org', '/org/{orgId}/members/{userId}', 'DELETE'] as const
}

export function useDeleteOrgOrgIdMembersUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.org>['members']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.org>[0],
  params2: Parameters<ReturnType<typeof client.org>['members']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.org>['members']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.org>['members']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.org>['members']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOrgOrgIdMembersUserIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.org>['members']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.org>['members']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.org>['members']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.org>['members']>['delete']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.org>['members']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .org(params)
          .members(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOrgOrgIdNotificationSettingsKey(params: Parameters<typeof client.org>[0]) {
  return ['org', '/org/{orgId}/notification-settings', params] as const
}

export function useGetOrgOrgIdNotificationSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.org>['notification-settings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.org>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.org>['notification-settings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.org>['notification-settings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrgOrgIdNotificationSettingsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.org>['notification-settings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.org(params)['notification-settings'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrgOrgIdNotificationSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.org>['notification-settings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.org>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.org>['notification-settings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.org>['notification-settings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrgOrgIdNotificationSettingsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.org>['notification-settings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.org(params)['notification-settings'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutOrgOrgIdNotificationSettingsKey() {
  return ['org', '/org/{orgId}/notification-settings', 'PUT'] as const
}

export function usePutOrgOrgIdNotificationSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.org>['notification-settings']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.org>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.org>['notification-settings']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.org>['notification-settings']['put']>[0]
        options?: Parameters<ReturnType<typeof client.org>['notification-settings']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutOrgOrgIdNotificationSettingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.org>['notification-settings']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.org>['notification-settings']['put']>[0]
        options?: Parameters<ReturnType<typeof client.org>['notification-settings']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.org>['notification-settings']['put']>[0]
            options?: Parameters<ReturnType<typeof client.org>['notification-settings']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .org(params)
          ['notification-settings'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOrgOrgIdProjectProjectIdKey(
  params: Parameters<typeof client.org>[0],
  params2: Parameters<ReturnType<typeof client.org>['project']>[0],
) {
  return ['org', '/org/{orgId}/project/{projectId}', params, params2] as const
}

export function useGetOrgOrgIdProjectProjectId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.org>[0],
  params2: Parameters<ReturnType<typeof client.org>['project']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.org>['project']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrgOrgIdProjectProjectIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.org(params).project(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrgOrgIdProjectProjectId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.org>[0],
  params2: Parameters<ReturnType<typeof client.org>['project']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.org>['project']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrgOrgIdProjectProjectIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.org(params).project(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutOrgOrgIdProjectProjectIdKey() {
  return ['org', '/org/{orgId}/project/{projectId}', 'PUT'] as const
}

export function usePutOrgOrgIdProjectProjectId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.org>[0],
  params2: Parameters<ReturnType<typeof client.org>['project']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.org>['project']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.org>['project']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutOrgOrgIdProjectProjectIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.org>['project']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.org>['project']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.org>['project']>['put']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.org>['project']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.org(params).project(params2).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteOrgOrgIdProjectProjectIdKey() {
  return ['org', '/org/{orgId}/project/{projectId}', 'DELETE'] as const
}

export function useDeleteOrgOrgIdProjectProjectId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.org>[0],
  params2: Parameters<ReturnType<typeof client.org>['project']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.org>['project']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.org>['project']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOrgOrgIdProjectProjectIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.org>['project']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.org>['project']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.org>['project']>['delete']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.org>['project']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .org(params)
          .project(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOrgOrgIdProjectProjectIdActivateKey() {
  return ['org', '/org/{orgId}/project/{projectId}/activate', 'POST'] as const
}

export function usePostOrgOrgIdProjectProjectIdActivate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['activate']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.org>[0],
  params2: Parameters<ReturnType<typeof client.org>['project']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['activate']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.org>['project']>['activate']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.org>['project']>['activate']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrgOrgIdProjectProjectIdActivateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['activate']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.org>['project']>['activate']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.org>['project']>['activate']['post']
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
              ReturnType<ReturnType<typeof client.org>['project']>['activate']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.org>['project']>['activate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .org(params)
          .project(params2)
          .activate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOrgOrgIdProjectProjectIdAggregatedIssuesKey() {
  return ['org', '/org/{orgId}/project/{projectId}/aggregated-issues', 'POST'] as const
}

export function usePostOrgOrgIdProjectProjectIdAggregatedIssues<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['aggregated-issues']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.org>[0],
  params2: Parameters<ReturnType<typeof client.org>['project']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.org>['project']>['aggregated-issues']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.org>['project']>['aggregated-issues']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.org>['project']>['aggregated-issues']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrgOrgIdProjectProjectIdAggregatedIssuesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.org>['project']>['aggregated-issues']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.org>['project']>['aggregated-issues']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.org>['project']>['aggregated-issues']['post']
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
              ReturnType<ReturnType<typeof client.org>['project']>['aggregated-issues']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.org>['project']>['aggregated-issues']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .org(params)
          .project(params2)
          ['aggregated-issues'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOrgOrgIdProjectProjectIdAttributesKey() {
  return ['org', '/org/{orgId}/project/{projectId}/attributes', 'POST'] as const
}

export function usePostOrgOrgIdProjectProjectIdAttributes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['attributes']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.org>[0],
  params2: Parameters<ReturnType<typeof client.org>['project']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['attributes']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.org>['project']>['attributes']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.org>['project']>['attributes']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrgOrgIdProjectProjectIdAttributesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['attributes']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.org>['project']>['attributes']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.org>['project']>['attributes']['post']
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
              ReturnType<ReturnType<typeof client.org>['project']>['attributes']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.org>['project']>['attributes']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .org(params)
          .project(params2)
          .attributes.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOrgOrgIdProjectProjectIdDeactivateKey() {
  return ['org', '/org/{orgId}/project/{projectId}/deactivate', 'POST'] as const
}

export function usePostOrgOrgIdProjectProjectIdDeactivate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['deactivate']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.org>[0],
  params2: Parameters<ReturnType<typeof client.org>['project']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['deactivate']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.org>['project']>['deactivate']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.org>['project']>['deactivate']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrgOrgIdProjectProjectIdDeactivateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['deactivate']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.org>['project']>['deactivate']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.org>['project']>['deactivate']['post']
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
              ReturnType<ReturnType<typeof client.org>['project']>['deactivate']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.org>['project']>['deactivate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .org(params)
          .project(params2)
          .deactivate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOrgOrgIdProjectProjectIdDepGraphKey(
  params: Parameters<typeof client.org>[0],
  params2: Parameters<ReturnType<typeof client.org>['project']>[0],
) {
  return ['org', '/org/{orgId}/project/{projectId}/dep-graph', params, params2] as const
}

export function useGetOrgOrgIdProjectProjectIdDepGraph<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['dep-graph']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.org>[0],
  params2: Parameters<ReturnType<typeof client.org>['project']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['dep-graph']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.org>['project']>['dep-graph']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrgOrgIdProjectProjectIdDepGraphKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['dep-graph']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .org(params)
          .project(params2)
          ['dep-graph'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrgOrgIdProjectProjectIdDepGraph<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['dep-graph']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.org>[0],
  params2: Parameters<ReturnType<typeof client.org>['project']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['dep-graph']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.org>['project']>['dep-graph']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrgOrgIdProjectProjectIdDepGraphKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['dep-graph']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .org(params)
          .project(params2)
          ['dep-graph'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOrgOrgIdProjectProjectIdHistoryKey() {
  return ['org', '/org/{orgId}/project/{projectId}/history', 'POST'] as const
}

export function usePostOrgOrgIdProjectProjectIdHistory<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['history']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.org>[0],
  params2: Parameters<ReturnType<typeof client.org>['project']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['history']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.org>['project']>['history']['post']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.org>['project']>['history']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrgOrgIdProjectProjectIdHistoryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['history']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.org>['project']>['history']['post']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.org>['project']>['history']['post']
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
              ReturnType<ReturnType<typeof client.org>['project']>['history']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.org>['project']>['history']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .org(params)
          .project(params2)
          .history.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOrgOrgIdProjectProjectIdHistorySnapshotIdAggregatedIssuesKey() {
  return [
    'org',
    '/org/{orgId}/project/{projectId}/history/{snapshotId}/aggregated-issues',
    'POST',
  ] as const
}

export function usePostOrgOrgIdProjectProjectIdHistorySnapshotIdAggregatedIssues<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.org>['project']>['history']
        >['aggregated-issues']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.org>[0],
  params2: Parameters<ReturnType<typeof client.org>['project']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.org>['project']>['history']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.org>['project']>['history']
            >['aggregated-issues']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.org>['project']>['history']
          >['aggregated-issues']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.org>['project']>['history']
          >['aggregated-issues']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrgOrgIdProjectProjectIdHistorySnapshotIdAggregatedIssuesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.org>['project']>['history']
            >['aggregated-issues']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.org>['project']>['history']
          >['aggregated-issues']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.org>['project']>['history']
          >['aggregated-issues']['post']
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
                ReturnType<ReturnType<typeof client.org>['project']>['history']
              >['aggregated-issues']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.org>['project']>['history']
              >['aggregated-issues']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .org(params)
          .project(params2)
          .history(params3)
          ['aggregated-issues'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOrgOrgIdProjectProjectIdHistorySnapshotIdIssueIssueIdPathsKey(
  params: Parameters<typeof client.org>[0],
  params2: Parameters<ReturnType<typeof client.org>['project']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.org>['project']>['history']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['history']>['issue']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['history']>['issue']
    >['paths']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'org',
    '/org/{orgId}/project/{projectId}/history/{snapshotId}/issue/{issueId}/paths',
    params,
    params2,
    params3,
    params4,
    keyArgs,
  ] as const
}

export function useGetOrgOrgIdProjectProjectIdHistorySnapshotIdIssueIssueIdPaths<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['history']>['issue']
        >['paths']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.org>[0],
  params2: Parameters<ReturnType<typeof client.org>['project']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.org>['project']>['history']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['history']>['issue']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['history']>['issue']
            >['paths']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['history']>['issue']
      >['paths']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrgOrgIdProjectProjectIdHistorySnapshotIdIssueIssueIdPathsKey(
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
              ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['history']>['issue']
            >['paths']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .org(params)
          .project(params2)
          .history(params3)
          .issue(params4)
          .paths.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrgOrgIdProjectProjectIdHistorySnapshotIdIssueIssueIdPaths<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['history']>['issue']
        >['paths']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.org>[0],
  params2: Parameters<ReturnType<typeof client.org>['project']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.org>['project']>['history']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['history']>['issue']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['history']>['issue']
            >['paths']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['history']>['issue']
      >['paths']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrgOrgIdProjectProjectIdHistorySnapshotIdIssueIssueIdPathsKey(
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
              ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['history']>['issue']
            >['paths']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .org(params)
          .project(params2)
          .history(params3)
          .issue(params4)
          .paths.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOrgOrgIdProjectProjectIdIgnoreIssueIdKey(
  params: Parameters<typeof client.org>[0],
  params2: Parameters<ReturnType<typeof client.org>['project']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.org>['project']>['ignore']>[0],
) {
  return [
    'org',
    '/org/{orgId}/project/{projectId}/ignore/{issueId}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetOrgOrgIdProjectProjectIdIgnoreIssueId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['ignore']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.org>[0],
  params2: Parameters<ReturnType<typeof client.org>['project']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.org>['project']>['ignore']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['ignore']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['ignore']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrgOrgIdProjectProjectIdIgnoreIssueIdKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['ignore']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .org(params)
          .project(params2)
          .ignore(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrgOrgIdProjectProjectIdIgnoreIssueId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['ignore']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.org>[0],
  params2: Parameters<ReturnType<typeof client.org>['project']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.org>['project']>['ignore']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['ignore']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['ignore']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrgOrgIdProjectProjectIdIgnoreIssueIdKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['ignore']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .org(params)
          .project(params2)
          .ignore(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutOrgOrgIdProjectProjectIdIgnoreIssueIdKey() {
  return ['org', '/org/{orgId}/project/{projectId}/ignore/{issueId}', 'PUT'] as const
}

export function usePutOrgOrgIdProjectProjectIdIgnoreIssueId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['ignore']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.org>[0],
  params2: Parameters<ReturnType<typeof client.org>['project']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.org>['project']>['ignore']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['ignore']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['ignore']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['ignore']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutOrgOrgIdProjectProjectIdIgnoreIssueIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['ignore']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['ignore']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['ignore']>['put']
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
              ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['ignore']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['ignore']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .org(params)
          .project(params2)
          .ignore(params3)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOrgOrgIdProjectProjectIdIgnoreIssueIdKey() {
  return ['org', '/org/{orgId}/project/{projectId}/ignore/{issueId}', 'POST'] as const
}

export function usePostOrgOrgIdProjectProjectIdIgnoreIssueId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['ignore']>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.org>[0],
  params2: Parameters<ReturnType<typeof client.org>['project']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.org>['project']>['ignore']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['ignore']>['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['ignore']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['ignore']>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrgOrgIdProjectProjectIdIgnoreIssueIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['ignore']>['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['ignore']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['ignore']>['post']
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
              ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['ignore']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['ignore']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .org(params)
          .project(params2)
          .ignore(params3)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteOrgOrgIdProjectProjectIdIgnoreIssueIdKey() {
  return ['org', '/org/{orgId}/project/{projectId}/ignore/{issueId}', 'DELETE'] as const
}

export function useDeleteOrgOrgIdProjectProjectIdIgnoreIssueId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['ignore']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.org>[0],
  params2: Parameters<ReturnType<typeof client.org>['project']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.org>['project']>['ignore']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['ignore']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['ignore']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['ignore']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOrgOrgIdProjectProjectIdIgnoreIssueIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['ignore']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['ignore']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['ignore']>['delete']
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
              ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['ignore']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['ignore']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .org(params)
          .project(params2)
          .ignore(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOrgOrgIdProjectProjectIdIgnoresKey(
  params: Parameters<typeof client.org>[0],
  params2: Parameters<ReturnType<typeof client.org>['project']>[0],
) {
  return ['org', '/org/{orgId}/project/{projectId}/ignores', params, params2] as const
}

export function useGetOrgOrgIdProjectProjectIdIgnores<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['ignores']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.org>[0],
  params2: Parameters<ReturnType<typeof client.org>['project']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['ignores']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.org>['project']>['ignores']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrgOrgIdProjectProjectIdIgnoresKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['ignores']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.org(params).project(params2).ignores.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrgOrgIdProjectProjectIdIgnores<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['ignores']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.org>[0],
  params2: Parameters<ReturnType<typeof client.org>['project']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['ignores']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.org>['project']>['ignores']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrgOrgIdProjectProjectIdIgnoresKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['ignores']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.org(params).project(params2).ignores.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOrgOrgIdProjectProjectIdIssueIssueIdJiraIssueKey() {
  return ['org', '/org/{orgId}/project/{projectId}/issue/{issueId}/jira-issue', 'POST'] as const
}

export function usePostOrgOrgIdProjectProjectIdIssueIssueIdJiraIssue<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.org>['project']>['issue']
        >['jira-issue']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.org>[0],
  params2: Parameters<ReturnType<typeof client.org>['project']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.org>['project']>['issue']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.org>['project']>['issue']
            >['jira-issue']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.org>['project']>['issue']
          >['jira-issue']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.org>['project']>['issue']
          >['jira-issue']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrgOrgIdProjectProjectIdIssueIssueIdJiraIssueKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.org>['project']>['issue']
            >['jira-issue']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.org>['project']>['issue']
          >['jira-issue']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.org>['project']>['issue']
          >['jira-issue']['post']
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
                ReturnType<ReturnType<typeof client.org>['project']>['issue']
              >['jira-issue']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.org>['project']>['issue']
              >['jira-issue']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .org(params)
          .project(params2)
          .issue(params3)
          ['jira-issue'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOrgOrgIdProjectProjectIdIssueIssueIdPathsKey(
  params: Parameters<typeof client.org>[0],
  params2: Parameters<ReturnType<typeof client.org>['project']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.org>['project']>['issue']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['issue']>['paths']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'org',
    '/org/{orgId}/project/{projectId}/issue/{issueId}/paths',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function useGetOrgOrgIdProjectProjectIdIssueIssueIdPaths<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['issue']>['paths']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.org>[0],
  params2: Parameters<ReturnType<typeof client.org>['project']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.org>['project']>['issue']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.org>['project']>['issue']
            >['paths']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['issue']>['paths']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrgOrgIdProjectProjectIdIssueIssueIdPathsKey(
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
              ReturnType<ReturnType<typeof client.org>['project']>['issue']
            >['paths']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .org(params)
          .project(params2)
          .issue(params3)
          .paths.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrgOrgIdProjectProjectIdIssueIssueIdPaths<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['issue']>['paths']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.org>[0],
  params2: Parameters<ReturnType<typeof client.org>['project']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.org>['project']>['issue']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.org>['project']>['issue']
            >['paths']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['issue']>['paths']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrgOrgIdProjectProjectIdIssueIssueIdPathsKey(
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
              ReturnType<ReturnType<typeof client.org>['project']>['issue']
            >['paths']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .org(params)
          .project(params2)
          .issue(params3)
          .paths.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOrgOrgIdProjectProjectIdJiraIssuesKey(
  params: Parameters<typeof client.org>[0],
  params2: Parameters<ReturnType<typeof client.org>['project']>[0],
) {
  return ['org', '/org/{orgId}/project/{projectId}/jira-issues', params, params2] as const
}

export function useGetOrgOrgIdProjectProjectIdJiraIssues<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['jira-issues']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.org>[0],
  params2: Parameters<ReturnType<typeof client.org>['project']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['jira-issues']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.org>['project']>['jira-issues']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrgOrgIdProjectProjectIdJiraIssuesKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['jira-issues']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .org(params)
          .project(params2)
          ['jira-issues'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrgOrgIdProjectProjectIdJiraIssues<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['jira-issues']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.org>[0],
  params2: Parameters<ReturnType<typeof client.org>['project']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['jira-issues']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.org>['project']>['jira-issues']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrgOrgIdProjectProjectIdJiraIssuesKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['jira-issues']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .org(params)
          .project(params2)
          ['jira-issues'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutOrgOrgIdProjectProjectIdMoveKey() {
  return ['org', '/org/{orgId}/project/{projectId}/move', 'PUT'] as const
}

export function usePutOrgOrgIdProjectProjectIdMove<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['move']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.org>[0],
  params2: Parameters<ReturnType<typeof client.org>['project']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['move']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.org>['project']>['move']['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.org>['project']>['move']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutOrgOrgIdProjectProjectIdMoveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['move']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.org>['project']>['move']['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.org>['project']>['move']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.org>['project']>['move']['put']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.org>['project']>['move']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .org(params)
          .project(params2)
          .move.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOrgOrgIdProjectProjectIdSettingsKey(
  params: Parameters<typeof client.org>[0],
  params2: Parameters<ReturnType<typeof client.org>['project']>[0],
) {
  return ['org', '/org/{orgId}/project/{projectId}/settings', params, params2] as const
}

export function useGetOrgOrgIdProjectProjectIdSettings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['settings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.org>[0],
  params2: Parameters<ReturnType<typeof client.org>['project']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['settings']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.org>['project']>['settings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrgOrgIdProjectProjectIdSettingsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['settings']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .org(params)
          .project(params2)
          .settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrgOrgIdProjectProjectIdSettings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['settings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.org>[0],
  params2: Parameters<ReturnType<typeof client.org>['project']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['settings']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.org>['project']>['settings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrgOrgIdProjectProjectIdSettingsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['settings']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .org(params)
          .project(params2)
          .settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutOrgOrgIdProjectProjectIdSettingsKey() {
  return ['org', '/org/{orgId}/project/{projectId}/settings', 'PUT'] as const
}

export function usePutOrgOrgIdProjectProjectIdSettings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['settings']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.org>[0],
  params2: Parameters<ReturnType<typeof client.org>['project']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['settings']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.org>['project']>['settings']['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.org>['project']>['settings']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutOrgOrgIdProjectProjectIdSettingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['settings']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.org>['project']>['settings']['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.org>['project']>['settings']['put']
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
              ReturnType<ReturnType<typeof client.org>['project']>['settings']['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.org>['project']>['settings']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .org(params)
          .project(params2)
          .settings.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteOrgOrgIdProjectProjectIdSettingsKey() {
  return ['org', '/org/{orgId}/project/{projectId}/settings', 'DELETE'] as const
}

export function useDeleteOrgOrgIdProjectProjectIdSettings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['settings']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.org>[0],
  params2: Parameters<ReturnType<typeof client.org>['project']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['settings']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.org>['project']>['settings']['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.org>['project']>['settings']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOrgOrgIdProjectProjectIdSettingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['settings']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.org>['project']>['settings']['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.org>['project']>['settings']['delete']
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
              ReturnType<ReturnType<typeof client.org>['project']>['settings']['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.org>['project']>['settings']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .org(params)
          .project(params2)
          .settings.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOrgOrgIdProjectProjectIdTagsKey() {
  return ['org', '/org/{orgId}/project/{projectId}/tags', 'POST'] as const
}

export function usePostOrgOrgIdProjectProjectIdTags<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['tags']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.org>[0],
  params2: Parameters<ReturnType<typeof client.org>['project']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['tags']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.org>['project']>['tags']['post']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.org>['project']>['tags']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrgOrgIdProjectProjectIdTagsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['tags']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.org>['project']>['tags']['post']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.org>['project']>['tags']['post']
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
              ReturnType<ReturnType<typeof client.org>['project']>['tags']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.org>['project']>['tags']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .org(params)
          .project(params2)
          .tags.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOrgOrgIdProjectProjectIdTagsRemoveKey() {
  return ['org', '/org/{orgId}/project/{projectId}/tags/remove', 'POST'] as const
}

export function usePostOrgOrgIdProjectProjectIdTagsRemove<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['tags']['remove']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.org>[0],
  params2: Parameters<ReturnType<typeof client.org>['project']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['tags']['remove']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.org>['project']>['tags']['remove']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.org>['project']>['tags']['remove']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrgOrgIdProjectProjectIdTagsRemoveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['tags']['remove']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.org>['project']>['tags']['remove']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.org>['project']>['tags']['remove']['post']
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
              ReturnType<ReturnType<typeof client.org>['project']>['tags']['remove']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.org>['project']>['tags']['remove']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .org(params)
          .project(params2)
          .tags.remove.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOrgOrgIdProjectsKey() {
  return ['org', '/org/{orgId}/projects', 'POST'] as const
}

export function usePostOrgOrgIdProjects<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.org>['projects']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.org>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.org>['projects']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.org>['projects']['post']>[0]
        options?: Parameters<ReturnType<typeof client.org>['projects']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrgOrgIdProjectsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.org>['projects']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.org>['projects']['post']>[0]
        options?: Parameters<ReturnType<typeof client.org>['projects']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.org>['projects']['post']>[0]
            options?: Parameters<ReturnType<typeof client.org>['projects']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.org(params).projects.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOrgOrgIdProvisionKey(params: Parameters<typeof client.org>[0]) {
  return ['org', '/org/{orgId}/provision', params] as const
}

export function useGetOrgOrgIdProvision<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.org>['provision']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.org>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.org>['provision']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.org>['provision']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrgOrgIdProvisionKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.org>['provision']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.org(params).provision.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrgOrgIdProvision<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.org>['provision']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.org>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.org>['provision']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.org>['provision']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrgOrgIdProvisionKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.org>['provision']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.org(params).provision.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOrgOrgIdProvisionKey() {
  return ['org', '/org/{orgId}/provision', 'POST'] as const
}

export function usePostOrgOrgIdProvision<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.org>['provision']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.org>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.org>['provision']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.org>['provision']['post']>[0]
        options?: Parameters<ReturnType<typeof client.org>['provision']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrgOrgIdProvisionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.org>['provision']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.org>['provision']['post']>[0]
        options?: Parameters<ReturnType<typeof client.org>['provision']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.org>['provision']['post']>[0]
            options?: Parameters<ReturnType<typeof client.org>['provision']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.org(params).provision.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteOrgOrgIdProvisionKey() {
  return ['org', '/org/{orgId}/provision', 'DELETE'] as const
}

export function useDeleteOrgOrgIdProvision<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.org>['provision']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.org>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.org>['provision']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.org>['provision']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.org>['provision']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOrgOrgIdProvisionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.org>['provision']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.org>['provision']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.org>['provision']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.org>['provision']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.org>['provision']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.org(params).provision.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOrgOrgIdSettingsKey(params: Parameters<typeof client.org>[0]) {
  return ['org', '/org/{orgId}/settings', params] as const
}

export function useGetOrgOrgIdSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.org>['settings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.org>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.org>['settings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.org>['settings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrgOrgIdSettingsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.org>['settings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.org(params).settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrgOrgIdSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.org>['settings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.org>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.org>['settings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.org>['settings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrgOrgIdSettingsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.org>['settings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.org(params).settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutOrgOrgIdSettingsKey() {
  return ['org', '/org/{orgId}/settings', 'PUT'] as const
}

export function usePutOrgOrgIdSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.org>['settings']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.org>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.org>['settings']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.org>['settings']['put']>[0]
        options?: Parameters<ReturnType<typeof client.org>['settings']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutOrgOrgIdSettingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.org>['settings']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.org>['settings']['put']>[0]
        options?: Parameters<ReturnType<typeof client.org>['settings']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.org>['settings']['put']>[0]
            options?: Parameters<ReturnType<typeof client.org>['settings']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.org(params).settings.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOrgOrgIdWebhooksKey(params: Parameters<typeof client.org>[0]) {
  return ['org', '/org/{orgId}/webhooks', params] as const
}

export function useGetOrgOrgIdWebhooks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.org>['webhooks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.org>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.org>['webhooks']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.org>['webhooks']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrgOrgIdWebhooksKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.org>['webhooks']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.org(params).webhooks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrgOrgIdWebhooks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.org>['webhooks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.org>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.org>['webhooks']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.org>['webhooks']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrgOrgIdWebhooksKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.org>['webhooks']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.org(params).webhooks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOrgOrgIdWebhooksKey() {
  return ['org', '/org/{orgId}/webhooks', 'POST'] as const
}

export function usePostOrgOrgIdWebhooks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.org>['webhooks']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.org>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.org>['webhooks']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.org>['webhooks']['post']>[0]
        options?: Parameters<ReturnType<typeof client.org>['webhooks']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrgOrgIdWebhooksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.org>['webhooks']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.org>['webhooks']['post']>[0]
        options?: Parameters<ReturnType<typeof client.org>['webhooks']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.org>['webhooks']['post']>[0]
            options?: Parameters<ReturnType<typeof client.org>['webhooks']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.org(params).webhooks.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOrgOrgIdWebhooksWebhookIdKey(
  params: Parameters<typeof client.org>[0],
  params2: Parameters<ReturnType<typeof client.org>['webhooks']>[0],
) {
  return ['org', '/org/{orgId}/webhooks/{webhookId}', params, params2] as const
}

export function useGetOrgOrgIdWebhooksWebhookId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.org>['webhooks']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.org>[0],
  params2: Parameters<ReturnType<typeof client.org>['webhooks']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.org>['webhooks']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.org>['webhooks']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrgOrgIdWebhooksWebhookIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.org>['webhooks']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.org(params).webhooks(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrgOrgIdWebhooksWebhookId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.org>['webhooks']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.org>[0],
  params2: Parameters<ReturnType<typeof client.org>['webhooks']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.org>['webhooks']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.org>['webhooks']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrgOrgIdWebhooksWebhookIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.org>['webhooks']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.org(params).webhooks(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteOrgOrgIdWebhooksWebhookIdKey() {
  return ['org', '/org/{orgId}/webhooks/{webhookId}', 'DELETE'] as const
}

export function useDeleteOrgOrgIdWebhooksWebhookId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.org>['webhooks']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.org>[0],
  params2: Parameters<ReturnType<typeof client.org>['webhooks']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.org>['webhooks']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.org>['webhooks']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.org>['webhooks']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOrgOrgIdWebhooksWebhookIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.org>['webhooks']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.org>['webhooks']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.org>['webhooks']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.org>['webhooks']>['delete']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.org>['webhooks']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .org(params)
          .webhooks(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOrgOrgIdWebhooksWebhookIdPingKey() {
  return ['org', '/org/{orgId}/webhooks/{webhookId}/ping', 'POST'] as const
}

export function usePostOrgOrgIdWebhooksWebhookIdPing<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.org>['webhooks']>['ping']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.org>[0],
  params2: Parameters<ReturnType<typeof client.org>['webhooks']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.org>['webhooks']>['ping']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.org>['webhooks']>['ping']['post']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.org>['webhooks']>['ping']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrgOrgIdWebhooksWebhookIdPingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.org>['webhooks']>['ping']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.org>['webhooks']>['ping']['post']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.org>['webhooks']>['ping']['post']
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
              ReturnType<ReturnType<typeof client.org>['webhooks']>['ping']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.org>['webhooks']>['ping']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .org(params)
          .webhooks(params2)
          .ping.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOrgsKey() {
  return ['orgs', '/orgs'] as const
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
  const swrKey = enabled !== false ? (customKey === undefined ? getGetOrgsKey() : customKey) : null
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
  const swrKey = enabled !== false ? (customKey === undefined ? getGetOrgsKey() : customKey) : null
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

export function getPostReportingCountsIssuesKey() {
  return ['reporting', '/reporting/counts/issues', 'POST'] as const
}

export function usePostReportingCountsIssues<
  TError = Exclude<Awaited<ReturnType<typeof client.reporting.counts.issues.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.reporting.counts.issues.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.reporting.counts.issues.post>[0]
      options: Parameters<typeof client.reporting.counts.issues.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostReportingCountsIssuesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.reporting.counts.issues.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.reporting.counts.issues.post>[0]
        options: Parameters<typeof client.reporting.counts.issues.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.reporting.counts.issues.post>[0]
            options: Parameters<typeof client.reporting.counts.issues.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.reporting.counts.issues.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostReportingCountsIssuesLatestKey() {
  return ['reporting', '/reporting/counts/issues/latest', 'POST'] as const
}

export function usePostReportingCountsIssuesLatest<
  TError = Exclude<
    Awaited<ReturnType<typeof client.reporting.counts.issues.latest.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.reporting.counts.issues.latest.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.reporting.counts.issues.latest.post>[0]
      options?: Parameters<typeof client.reporting.counts.issues.latest.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostReportingCountsIssuesLatestKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.reporting.counts.issues.latest.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.reporting.counts.issues.latest.post>[0]
        options?: Parameters<typeof client.reporting.counts.issues.latest.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.reporting.counts.issues.latest.post>[0]
            options?: Parameters<typeof client.reporting.counts.issues.latest.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.reporting.counts.issues.latest.post(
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

export function getPostReportingCountsProjectsKey() {
  return ['reporting', '/reporting/counts/projects', 'POST'] as const
}

export function usePostReportingCountsProjects<
  TError = Exclude<
    Awaited<ReturnType<typeof client.reporting.counts.projects.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.reporting.counts.projects.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.reporting.counts.projects.post>[0]
      options: Parameters<typeof client.reporting.counts.projects.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostReportingCountsProjectsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.reporting.counts.projects.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.reporting.counts.projects.post>[0]
        options: Parameters<typeof client.reporting.counts.projects.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.reporting.counts.projects.post>[0]
            options: Parameters<typeof client.reporting.counts.projects.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.reporting.counts.projects.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostReportingCountsProjectsLatestKey() {
  return ['reporting', '/reporting/counts/projects/latest', 'POST'] as const
}

export function usePostReportingCountsProjectsLatest<
  TError = Exclude<
    Awaited<ReturnType<typeof client.reporting.counts.projects.latest.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.reporting.counts.projects.latest.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.reporting.counts.projects.latest.post>[0]
      options?: Parameters<typeof client.reporting.counts.projects.latest.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostReportingCountsProjectsLatestKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.reporting.counts.projects.latest.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.reporting.counts.projects.latest.post>[0]
        options?: Parameters<typeof client.reporting.counts.projects.latest.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.reporting.counts.projects.latest.post>[0]
            options?: Parameters<typeof client.reporting.counts.projects.latest.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.reporting.counts.projects.latest.post(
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

export function getPostReportingCountsTestsKey() {
  return ['reporting', '/reporting/counts/tests', 'POST'] as const
}

export function usePostReportingCountsTests<
  TError = Exclude<Awaited<ReturnType<typeof client.reporting.counts.tests.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.reporting.counts.tests.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.reporting.counts.tests.post>[0]
      options: Parameters<typeof client.reporting.counts.tests.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostReportingCountsTestsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.reporting.counts.tests.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.reporting.counts.tests.post>[0]
        options: Parameters<typeof client.reporting.counts.tests.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.reporting.counts.tests.post>[0]
            options: Parameters<typeof client.reporting.counts.tests.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.reporting.counts.tests.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostReportingIssuesIndexKey() {
  return ['reporting', '/reporting/issues/', 'POST'] as const
}

export function usePostReportingIssuesIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.reporting.issues.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.reporting.issues.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.reporting.issues.post>[0]
      options: Parameters<typeof client.reporting.issues.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostReportingIssuesIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.reporting.issues.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.reporting.issues.post>[0]
        options: Parameters<typeof client.reporting.issues.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.reporting.issues.post>[0]
            options: Parameters<typeof client.reporting.issues.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.reporting.issues.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostReportingIssuesLatestKey() {
  return ['reporting', '/reporting/issues/latest', 'POST'] as const
}

export function usePostReportingIssuesLatest<
  TError = Exclude<Awaited<ReturnType<typeof client.reporting.issues.latest.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.reporting.issues.latest.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.reporting.issues.latest.post>[0]
      options?: Parameters<typeof client.reporting.issues.latest.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostReportingIssuesLatestKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.reporting.issues.latest.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.reporting.issues.latest.post>[0]
        options?: Parameters<typeof client.reporting.issues.latest.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.reporting.issues.latest.post>[0]
            options?: Parameters<typeof client.reporting.issues.latest.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.reporting.issues.latest.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTestComposerKey() {
  return ['test', '/test/composer', 'POST'] as const
}

export function usePostTestComposer<
  TError = Exclude<Awaited<ReturnType<typeof client.test.composer.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.test.composer.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.test.composer.post>[0]
      options?: Parameters<typeof client.test.composer.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTestComposerKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.test.composer.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.test.composer.post>[0]
        options?: Parameters<typeof client.test.composer.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.test.composer.post>[0]
            options?: Parameters<typeof client.test.composer.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.test.composer.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTestDepGraphKey() {
  return ['test', '/test/dep-graph', 'POST'] as const
}

export function usePostTestDepGraph<
  TError = Exclude<Awaited<ReturnType<(typeof client.test)['dep-graph']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.test)['dep-graph']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.test)['dep-graph']['post']>[0]
      options?: Parameters<(typeof client.test)['dep-graph']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTestDepGraphKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.test)['dep-graph']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.test)['dep-graph']['post']>[0]
        options?: Parameters<(typeof client.test)['dep-graph']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.test)['dep-graph']['post']>[0]
            options?: Parameters<(typeof client.test)['dep-graph']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.test['dep-graph'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTestGolangdepKey() {
  return ['test', '/test/golangdep', 'POST'] as const
}

export function usePostTestGolangdep<
  TError = Exclude<Awaited<ReturnType<typeof client.test.golangdep.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.test.golangdep.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.test.golangdep.post>[0]
      options?: Parameters<typeof client.test.golangdep.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTestGolangdepKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.test.golangdep.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.test.golangdep.post>[0]
        options?: Parameters<typeof client.test.golangdep.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.test.golangdep.post>[0]
            options?: Parameters<typeof client.test.golangdep.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.test.golangdep.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTestGovendorKey() {
  return ['test', '/test/govendor', 'POST'] as const
}

export function usePostTestGovendor<
  TError = Exclude<Awaited<ReturnType<typeof client.test.govendor.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.test.govendor.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.test.govendor.post>[0]
      options?: Parameters<typeof client.test.govendor.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTestGovendorKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.test.govendor.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.test.govendor.post>[0]
        options?: Parameters<typeof client.test.govendor.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.test.govendor.post>[0]
            options?: Parameters<typeof client.test.govendor.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.test.govendor.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTestGradleKey() {
  return ['test', '/test/gradle', 'POST'] as const
}

export function usePostTestGradle<
  TError = Exclude<Awaited<ReturnType<typeof client.test.gradle.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.test.gradle.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.test.gradle.post>[0]
      options?: Parameters<typeof client.test.gradle.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTestGradleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.test.gradle.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.test.gradle.post>[0]
        options?: Parameters<typeof client.test.gradle.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.test.gradle.post>[0]
            options?: Parameters<typeof client.test.gradle.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.test.gradle.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTestGradleGroupNameVersionKey(
  params: Parameters<typeof client.test.gradle>[0],
  params2: Parameters<ReturnType<typeof client.test.gradle>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.test.gradle>>>[0],
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.test.gradle>>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'test',
    '/test/gradle/{group}/{name}/{version}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function useGetTestGradleGroupNameVersion<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.test.gradle>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.test.gradle>[0],
  params2: Parameters<ReturnType<typeof client.test.gradle>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.test.gradle>>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.test.gradle>>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.test.gradle>>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTestGradleGroupNameVersionKey(params, params2, params3, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.test.gradle>>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.test
          .gradle(params)(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTestGradleGroupNameVersion<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.test.gradle>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.test.gradle>[0],
  params2: Parameters<ReturnType<typeof client.test.gradle>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.test.gradle>>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.test.gradle>>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.test.gradle>>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTestGradleGroupNameVersionKey(params, params2, params3, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.test.gradle>>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.test
          .gradle(params)(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTestMavenKey() {
  return ['test', '/test/maven', 'POST'] as const
}

export function usePostTestMaven<
  TError = Exclude<Awaited<ReturnType<typeof client.test.maven.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.test.maven.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.test.maven.post>[0]
      options?: Parameters<typeof client.test.maven.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTestMavenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.test.maven.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.test.maven.post>[0]
        options?: Parameters<typeof client.test.maven.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.test.maven.post>[0]
            options?: Parameters<typeof client.test.maven.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.test.maven.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTestMavenGroupIdArtifactIdVersionKey(
  params: Parameters<typeof client.test.maven>[0],
  params2: Parameters<ReturnType<typeof client.test.maven>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.test.maven>>>[0],
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.test.maven>>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'test',
    '/test/maven/{groupId}/{artifactId}/{version}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function useGetTestMavenGroupIdArtifactIdVersion<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.test.maven>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.test.maven>[0],
  params2: Parameters<ReturnType<typeof client.test.maven>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.test.maven>>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.test.maven>>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.test.maven>>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTestMavenGroupIdArtifactIdVersionKey(params, params2, params3, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.test.maven>>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.test.maven(params)(params2)(params3).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTestMavenGroupIdArtifactIdVersion<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.test.maven>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.test.maven>[0],
  params2: Parameters<ReturnType<typeof client.test.maven>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.test.maven>>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.test.maven>>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.test.maven>>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTestMavenGroupIdArtifactIdVersionKey(params, params2, params3, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.test.maven>>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.test.maven(params)(params2)(params3).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTestNpmKey() {
  return ['test', '/test/npm', 'POST'] as const
}

export function usePostTestNpm<
  TError = Exclude<Awaited<ReturnType<typeof client.test.npm.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.test.npm.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.test.npm.post>[0]
      options?: Parameters<typeof client.test.npm.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTestNpmKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.test.npm.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.test.npm.post>[0]
        options?: Parameters<typeof client.test.npm.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.test.npm.post>[0]
            options?: Parameters<typeof client.test.npm.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.test.npm.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTestNpmPackageNameVersionKey(
  params: Parameters<typeof client.test.npm>[0],
  params2: Parameters<ReturnType<typeof client.test.npm>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.test.npm>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['test', '/test/npm/{packageName}/{version}', params, params2, keyArgs] as const
}

export function useGetTestNpmPackageNameVersion<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.test.npm>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.test.npm>[0],
  params2: Parameters<ReturnType<typeof client.test.npm>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.test.npm>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.test.npm>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTestNpmPackageNameVersionKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.test.npm>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.test.npm(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTestNpmPackageNameVersion<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.test.npm>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.test.npm>[0],
  params2: Parameters<ReturnType<typeof client.test.npm>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.test.npm>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.test.npm>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTestNpmPackageNameVersionKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.test.npm>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.test.npm(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTestPipKey() {
  return ['test', '/test/pip', 'POST'] as const
}

export function usePostTestPip<
  TError = Exclude<Awaited<ReturnType<typeof client.test.pip.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.test.pip.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.test.pip.post>[0]
      options?: Parameters<typeof client.test.pip.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTestPipKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.test.pip.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.test.pip.post>[0]
        options?: Parameters<typeof client.test.pip.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.test.pip.post>[0]
            options?: Parameters<typeof client.test.pip.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.test.pip.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTestPipPackageNameVersionKey(
  params: Parameters<typeof client.test.pip>[0],
  params2: Parameters<ReturnType<typeof client.test.pip>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.test.pip>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['test', '/test/pip/{packageName}/{version}', params, params2, keyArgs] as const
}

export function useGetTestPipPackageNameVersion<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.test.pip>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.test.pip>[0],
  params2: Parameters<ReturnType<typeof client.test.pip>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.test.pip>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.test.pip>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTestPipPackageNameVersionKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.test.pip>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.test.pip(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTestPipPackageNameVersion<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.test.pip>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.test.pip>[0],
  params2: Parameters<ReturnType<typeof client.test.pip>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.test.pip>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.test.pip>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTestPipPackageNameVersionKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.test.pip>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.test.pip(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTestRubygemsKey() {
  return ['test', '/test/rubygems', 'POST'] as const
}

export function usePostTestRubygems<
  TError = Exclude<Awaited<ReturnType<typeof client.test.rubygems.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.test.rubygems.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.test.rubygems.post>[0]
      options?: Parameters<typeof client.test.rubygems.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTestRubygemsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.test.rubygems.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.test.rubygems.post>[0]
        options?: Parameters<typeof client.test.rubygems.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.test.rubygems.post>[0]
            options?: Parameters<typeof client.test.rubygems.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.test.rubygems.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTestRubygemsGemNameVersionKey(
  params: Parameters<typeof client.test.rubygems>[0],
  params2: Parameters<ReturnType<typeof client.test.rubygems>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.test.rubygems>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['test', '/test/rubygems/{gemName}/{version}', params, params2, keyArgs] as const
}

export function useGetTestRubygemsGemNameVersion<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.test.rubygems>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.test.rubygems>[0],
  params2: Parameters<ReturnType<typeof client.test.rubygems>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.test.rubygems>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.test.rubygems>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTestRubygemsGemNameVersionKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.test.rubygems>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.test.rubygems(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTestRubygemsGemNameVersion<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.test.rubygems>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.test.rubygems>[0],
  params2: Parameters<ReturnType<typeof client.test.rubygems>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.test.rubygems>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.test.rubygems>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTestRubygemsGemNameVersionKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.test.rubygems>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.test.rubygems(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTestSbtKey() {
  return ['test', '/test/sbt', 'POST'] as const
}

export function usePostTestSbt<
  TError = Exclude<Awaited<ReturnType<typeof client.test.sbt.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.test.sbt.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.test.sbt.post>[0]
      options?: Parameters<typeof client.test.sbt.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTestSbtKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.test.sbt.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.test.sbt.post>[0]
        options?: Parameters<typeof client.test.sbt.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.test.sbt.post>[0]
            options?: Parameters<typeof client.test.sbt.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.test.sbt.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTestSbtGroupIdArtifactIdVersionKey(
  params: Parameters<typeof client.test.sbt>[0],
  params2: Parameters<ReturnType<typeof client.test.sbt>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.test.sbt>>>[0],
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.test.sbt>>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'test',
    '/test/sbt/{groupId}/{artifactId}/{version}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function useGetTestSbtGroupIdArtifactIdVersion<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.test.sbt>>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.test.sbt>[0],
  params2: Parameters<ReturnType<typeof client.test.sbt>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.test.sbt>>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.test.sbt>>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.test.sbt>>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTestSbtGroupIdArtifactIdVersionKey(params, params2, params3, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.test.sbt>>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.test.sbt(params)(params2)(params3).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTestSbtGroupIdArtifactIdVersion<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.test.sbt>>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.test.sbt>[0],
  params2: Parameters<ReturnType<typeof client.test.sbt>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.test.sbt>>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.test.sbt>>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.test.sbt>>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTestSbtGroupIdArtifactIdVersionKey(params, params2, params3, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.test.sbt>>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.test.sbt(params)(params2)(params3).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTestYarnKey() {
  return ['test', '/test/yarn', 'POST'] as const
}

export function usePostTestYarn<
  TError = Exclude<Awaited<ReturnType<typeof client.test.yarn.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.test.yarn.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.test.yarn.post>[0]
      options?: Parameters<typeof client.test.yarn.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTestYarnKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.test.yarn.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.test.yarn.post>[0]
        options?: Parameters<typeof client.test.yarn.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.test.yarn.post>[0]
            options?: Parameters<typeof client.test.yarn.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.test.yarn.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUserMeKey() {
  return ['user', '/user/me'] as const
}

export function useGetUserMe<
  TError = Exclude<Awaited<ReturnType<typeof client.user.me.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.user.me.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.user.me.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetUserMeKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.user.me.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.user.me.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserMe<
  TError = Exclude<Awaited<ReturnType<typeof client.user.me.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.user.me.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.user.me.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetUserMeKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.user.me.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.user.me.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUserMeNotificationSettingsOrgOrgIdKey(
  params: Parameters<(typeof client.user.me)['notification-settings']['org']>[0],
) {
  return ['user', '/user/me/notification-settings/org/{orgId}', params] as const
}

export function useGetUserMeNotificationSettingsOrgOrgId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.user.me)['notification-settings']['org']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.user.me)['notification-settings']['org']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.user.me)['notification-settings']['org']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.user.me)['notification-settings']['org']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserMeNotificationSettingsOrgOrgIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.user.me)['notification-settings']['org']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.user.me['notification-settings']
          .org(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserMeNotificationSettingsOrgOrgId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.user.me)['notification-settings']['org']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.user.me)['notification-settings']['org']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.user.me)['notification-settings']['org']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.user.me)['notification-settings']['org']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserMeNotificationSettingsOrgOrgIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.user.me)['notification-settings']['org']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.user.me['notification-settings']
          .org(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutUserMeNotificationSettingsOrgOrgIdKey() {
  return ['user', '/user/me/notification-settings/org/{orgId}', 'PUT'] as const
}

export function usePutUserMeNotificationSettingsOrgOrgId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.user.me)['notification-settings']['org']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.user.me)['notification-settings']['org']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.user.me)['notification-settings']['org']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.user.me)['notification-settings']['org']>['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.user.me)['notification-settings']['org']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutUserMeNotificationSettingsOrgOrgIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.user.me)['notification-settings']['org']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.user.me)['notification-settings']['org']>['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.user.me)['notification-settings']['org']>['put']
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
              ReturnType<(typeof client.user.me)['notification-settings']['org']>['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.user.me)['notification-settings']['org']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.user.me['notification-settings']
          .org(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUserMeNotificationSettingsOrgOrgIdProjectProjectIdKey(
  params: Parameters<(typeof client.user.me)['notification-settings']['org']>[0],
  params2: Parameters<
    ReturnType<(typeof client.user.me)['notification-settings']['org']>['project']
  >[0],
) {
  return [
    'user',
    '/user/me/notification-settings/org/{orgId}/project/{projectId}',
    params,
    params2,
  ] as const
}

export function useGetUserMeNotificationSettingsOrgOrgIdProjectProjectId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.user.me)['notification-settings']['org']>['project']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.user.me)['notification-settings']['org']>[0],
  params2: Parameters<
    ReturnType<(typeof client.user.me)['notification-settings']['org']>['project']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.user.me)['notification-settings']['org']>['project']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.user.me)['notification-settings']['org']>['project']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserMeNotificationSettingsOrgOrgIdProjectProjectIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.user.me)['notification-settings']['org']>['project']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.user.me['notification-settings']
          .org(params)
          .project(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserMeNotificationSettingsOrgOrgIdProjectProjectId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.user.me)['notification-settings']['org']>['project']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.user.me)['notification-settings']['org']>[0],
  params2: Parameters<
    ReturnType<(typeof client.user.me)['notification-settings']['org']>['project']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.user.me)['notification-settings']['org']>['project']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.user.me)['notification-settings']['org']>['project']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserMeNotificationSettingsOrgOrgIdProjectProjectIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.user.me)['notification-settings']['org']>['project']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.user.me['notification-settings']
          .org(params)
          .project(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutUserMeNotificationSettingsOrgOrgIdProjectProjectIdKey() {
  return ['user', '/user/me/notification-settings/org/{orgId}/project/{projectId}', 'PUT'] as const
}

export function usePutUserMeNotificationSettingsOrgOrgIdProjectProjectId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.user.me)['notification-settings']['org']>['project']
        >['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.user.me)['notification-settings']['org']>[0],
  params2: Parameters<
    ReturnType<(typeof client.user.me)['notification-settings']['org']>['project']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.user.me)['notification-settings']['org']>['project']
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
            ReturnType<(typeof client.user.me)['notification-settings']['org']>['project']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client.user.me)['notification-settings']['org']>['project']
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutUserMeNotificationSettingsOrgOrgIdProjectProjectIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.user.me)['notification-settings']['org']>['project']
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
            ReturnType<(typeof client.user.me)['notification-settings']['org']>['project']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client.user.me)['notification-settings']['org']>['project']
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
                ReturnType<(typeof client.user.me)['notification-settings']['org']>['project']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client.user.me)['notification-settings']['org']>['project']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.user.me['notification-settings']
          .org(params)
          .project(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUserUserIdKey(params: Parameters<typeof client.user>[0]) {
  return ['user', '/user/{userId}', params] as const
}

export function useGetUserUserId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.user>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.user>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.user>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.user>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetUserUserIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.user>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.user(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserUserId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.user>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.user>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.user>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.user>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetUserUserIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.user>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.user(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
