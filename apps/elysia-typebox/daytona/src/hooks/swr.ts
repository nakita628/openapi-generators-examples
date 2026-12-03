import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getAdminKey() {
  return ['admin'] as const
}

export function getApiKeysKey() {
  return ['api-keys'] as const
}

export function getAuditKey() {
  return ['audit'] as const
}

export function getConfigKey() {
  return ['config'] as const
}

export function getDockerRegistryKey() {
  return ['docker-registry'] as const
}

export function getHealthKey() {
  return ['health'] as const
}

export function getJobsKey() {
  return ['jobs'] as const
}

export function getObjectStorageKey() {
  return ['object-storage'] as const
}

export function getOrganizationsKey() {
  return ['organizations'] as const
}

export function getPreviewKey() {
  return ['preview'] as const
}

export function getRegionsKey() {
  return ['regions'] as const
}

export function getRunnersKey() {
  return ['runners'] as const
}

export function getSandboxKey() {
  return ['sandbox'] as const
}

export function getSharedRegionsKey() {
  return ['shared-regions'] as const
}

export function getSnapshotsKey() {
  return ['snapshots'] as const
}

export function getToolboxKey() {
  return ['toolbox'] as const
}

export function getUsersKey() {
  return ['users'] as const
}

export function getVolumesKey() {
  return ['volumes'] as const
}

export function getWebhooksKey() {
  return ['webhooks'] as const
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

export function getGetApiKeysKey() {
  return ['api-keys', '/api-keys'] as const
}

export function useGetApiKeys<
  TError = Exclude<Awaited<ReturnType<(typeof client)['api-keys']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['api-keys']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['api-keys']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiKeysKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<(typeof client)['api-keys']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['api-keys'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiKeys<
  TError = Exclude<Awaited<ReturnType<(typeof client)['api-keys']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['api-keys']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['api-keys']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiKeysKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<(typeof client)['api-keys']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['api-keys'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiKeysKey() {
  return ['api-keys', '/api-keys', 'POST'] as const
}

export function usePostApiKeys<
  TError = Exclude<Awaited<ReturnType<(typeof client)['api-keys']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['api-keys']['post']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['api-keys']['post']>[0]
      options?: Parameters<(typeof client)['api-keys']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiKeysKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<(typeof client)['api-keys']['post']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['api-keys']['post']>[0]
        options?: Parameters<(typeof client)['api-keys']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['api-keys']['post']>[0]
            options?: Parameters<(typeof client)['api-keys']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['api-keys'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiKeysCurrentKey() {
  return ['api-keys', '/api-keys/current'] as const
}

export function useGetApiKeysCurrent<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['api-keys']['current']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['api-keys']['current']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['api-keys']['current']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiKeysCurrentKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['api-keys']['current']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['api-keys'].current.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiKeysCurrent<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['api-keys']['current']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['api-keys']['current']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['api-keys']['current']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiKeysCurrentKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['api-keys']['current']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['api-keys'].current.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiKeysNameKey(params: Parameters<(typeof client)['api-keys']>[0]) {
  return ['api-keys', '/api-keys/{name}', params] as const
}

export function useGetApiKeysName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['api-keys']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['api-keys']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['api-keys']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['api-keys']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiKeysNameKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['api-keys']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['api-keys'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiKeysName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['api-keys']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['api-keys']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['api-keys']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['api-keys']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiKeysNameKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['api-keys']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['api-keys'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiKeysNameKey() {
  return ['api-keys', '/api-keys/{name}', 'DELETE'] as const
}

export function useDeleteApiKeysName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['api-keys']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['api-keys']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['api-keys']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['api-keys']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['api-keys']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiKeysNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['api-keys']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['api-keys']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['api-keys']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client)['api-keys']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['api-keys']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client['api-keys'](params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiKeysUserIdNameKey() {
  return ['api-keys', '/api-keys/{userId}/{name}', 'DELETE'] as const
}

export function useDeleteApiKeysUserIdName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['api-keys']>>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['api-keys']>[0],
  params2: Parameters<ReturnType<(typeof client)['api-keys']>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['api-keys']>>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<(typeof client)['api-keys']>>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<(typeof client)['api-keys']>>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiKeysUserIdNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['api-keys']>>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<(typeof client)['api-keys']>>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<(typeof client)['api-keys']>>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<(typeof client)['api-keys']>>['delete']>[0]
            options?: Parameters<ReturnType<ReturnType<(typeof client)['api-keys']>>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client['api-keys'](params)(params2).delete(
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

export function getGetOrganizationsInvitationsKey() {
  return ['organizations', '/organizations/invitations'] as const
}

export function useGetOrganizationsInvitations<
  TError = Exclude<Awaited<ReturnType<typeof client.organizations.invitations.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.organizations.invitations.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.organizations.invitations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsInvitationsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.organizations.invitations.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organizations.invitations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganizationsInvitations<
  TError = Exclude<Awaited<ReturnType<typeof client.organizations.invitations.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.organizations.invitations.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.organizations.invitations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsInvitationsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.organizations.invitations.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organizations.invitations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOrganizationsInvitationsCountKey() {
  return ['organizations', '/organizations/invitations/count'] as const
}

export function useGetOrganizationsInvitationsCount<
  TError = Exclude<
    Awaited<ReturnType<typeof client.organizations.invitations.count.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.organizations.invitations.count.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.organizations.invitations.count.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsInvitationsCountKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.organizations.invitations.count.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organizations.invitations.count.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganizationsInvitationsCount<
  TError = Exclude<
    Awaited<ReturnType<typeof client.organizations.invitations.count.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.organizations.invitations.count.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.organizations.invitations.count.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsInvitationsCountKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.organizations.invitations.count.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organizations.invitations.count.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOrganizationsInvitationsInvitationIdAcceptKey() {
  return ['organizations', '/organizations/invitations/{invitationId}/accept', 'POST'] as const
}

export function usePostOrganizationsInvitationsInvitationIdAccept<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations.invitations>['accept']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations.invitations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations.invitations>['accept']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.organizations.invitations>['accept']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.organizations.invitations>['accept']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrganizationsInvitationsInvitationIdAcceptKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations.invitations>['accept']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.organizations.invitations>['accept']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.organizations.invitations>['accept']['post']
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
              ReturnType<typeof client.organizations.invitations>['accept']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.organizations.invitations>['accept']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.organizations
          .invitations(params)
          .accept.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOrganizationsInvitationsInvitationIdDeclineKey() {
  return ['organizations', '/organizations/invitations/{invitationId}/decline', 'POST'] as const
}

export function usePostOrganizationsInvitationsInvitationIdDecline<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations.invitations>['decline']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations.invitations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations.invitations>['decline']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.organizations.invitations>['decline']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.organizations.invitations>['decline']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrganizationsInvitationsInvitationIdDeclineKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations.invitations>['decline']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.organizations.invitations>['decline']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.organizations.invitations>['decline']['post']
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
              ReturnType<typeof client.organizations.invitations>['decline']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.organizations.invitations>['decline']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.organizations
          .invitations(params)
          .decline.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOrganizationsKey() {
  return ['organizations', '/organizations'] as const
}

export function useGetOrganizations<
  TError = Exclude<Awaited<ReturnType<typeof client.organizations.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.organizations.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.organizations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetOrganizationsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.organizations.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organizations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganizations<
  TError = Exclude<Awaited<ReturnType<typeof client.organizations.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.organizations.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.organizations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetOrganizationsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.organizations.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organizations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOrganizationsKey() {
  return ['organizations', '/organizations', 'POST'] as const
}

export function usePostOrganizations<
  TError = Exclude<Awaited<ReturnType<typeof client.organizations.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.organizations.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.organizations.post>[0]
      options?: Parameters<typeof client.organizations.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrganizationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.organizations.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.organizations.post>[0]
        options?: Parameters<typeof client.organizations.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.organizations.post>[0]
            options?: Parameters<typeof client.organizations.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.organizations.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchOrganizationsOrganizationIdDefaultRegionKey() {
  return ['organizations', '/organizations/{organizationId}/default-region', 'PATCH'] as const
}

export function usePatchOrganizationsOrganizationIdDefaultRegion<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['default-region']['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['default-region']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.organizations>['default-region']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.organizations>['default-region']['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchOrganizationsOrganizationIdDefaultRegionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['default-region']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.organizations>['default-region']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.organizations>['default-region']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.organizations>['default-region']['patch']>[0]
            options?: Parameters<
              ReturnType<typeof client.organizations>['default-region']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organizations(params)
          ['default-region'].patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOrganizationsOrganizationIdKey(
  params: Parameters<typeof client.organizations>[0],
) {
  return ['organizations', '/organizations/{organizationId}', params] as const
}

export function useGetOrganizationsOrganizationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organizations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsOrganizationIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organizations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganizationsOrganizationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organizations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsOrganizationIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organizations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteOrganizationsOrganizationIdKey() {
  return ['organizations', '/organizations/{organizationId}', 'DELETE'] as const
}

export function useDeleteOrganizationsOrganizationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.organizations>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.organizations>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOrganizationsOrganizationIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.organizations>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.organizations>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.organizations>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.organizations>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.organizations(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOrganizationsOrganizationIdUsageKey(
  params: Parameters<typeof client.organizations>[0],
) {
  return ['organizations', '/organizations/{organizationId}/usage', params] as const
}

export function useGetOrganizationsOrganizationIdUsage<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['usage']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['usage']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organizations>['usage']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsOrganizationIdUsageKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['usage']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organizations(params).usage.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganizationsOrganizationIdUsage<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['usage']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['usage']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organizations>['usage']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsOrganizationIdUsageKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['usage']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organizations(params).usage.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchOrganizationsOrganizationIdQuotaKey() {
  return ['organizations', '/organizations/{organizationId}/quota', 'PATCH'] as const
}

export function usePatchOrganizationsOrganizationIdQuota<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['quota']['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['quota']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.organizations>['quota']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.organizations>['quota']['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchOrganizationsOrganizationIdQuotaKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['quota']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.organizations>['quota']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.organizations>['quota']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.organizations>['quota']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.organizations>['quota']['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organizations(params)
          .quota.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchOrganizationsOrganizationIdQuotaRegionIdKey() {
  return ['organizations', '/organizations/{organizationId}/quota/{regionId}', 'PATCH'] as const
}

export function usePatchOrganizationsOrganizationIdQuotaRegionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['quota']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['quota']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>['quota']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.organizations>['quota']>['patch']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.organizations>['quota']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchOrganizationsOrganizationIdQuotaRegionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>['quota']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.organizations>['quota']>['patch']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.organizations>['quota']>['patch']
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
              ReturnType<ReturnType<typeof client.organizations>['quota']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organizations>['quota']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organizations(params)
          .quota(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOrganizationsOrganizationIdLeaveKey() {
  return ['organizations', '/organizations/{organizationId}/leave', 'POST'] as const
}

export function usePostOrganizationsOrganizationIdLeave<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['leave']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['leave']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.organizations>['leave']['post']>[0]
        options?: Parameters<ReturnType<typeof client.organizations>['leave']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrganizationsOrganizationIdLeaveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['leave']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.organizations>['leave']['post']>[0]
        options?: Parameters<ReturnType<typeof client.organizations>['leave']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.organizations>['leave']['post']>[0]
            options?: Parameters<ReturnType<typeof client.organizations>['leave']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.organizations(params).leave.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOrganizationsOrganizationIdSuspendKey() {
  return ['organizations', '/organizations/{organizationId}/suspend', 'POST'] as const
}

export function usePostOrganizationsOrganizationIdSuspend<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['suspend']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['suspend']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.organizations>['suspend']['post']>[0]
        options?: Parameters<ReturnType<typeof client.organizations>['suspend']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrganizationsOrganizationIdSuspendKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['suspend']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.organizations>['suspend']['post']>[0]
        options?: Parameters<ReturnType<typeof client.organizations>['suspend']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.organizations>['suspend']['post']>[0]
            options?: Parameters<ReturnType<typeof client.organizations>['suspend']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organizations(params)
          .suspend.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOrganizationsOrganizationIdUnsuspendKey() {
  return ['organizations', '/organizations/{organizationId}/unsuspend', 'POST'] as const
}

export function usePostOrganizationsOrganizationIdUnsuspend<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['unsuspend']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['unsuspend']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.organizations>['unsuspend']['post']>[0]
        options?: Parameters<ReturnType<typeof client.organizations>['unsuspend']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrganizationsOrganizationIdUnsuspendKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['unsuspend']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.organizations>['unsuspend']['post']>[0]
        options?: Parameters<ReturnType<typeof client.organizations>['unsuspend']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.organizations>['unsuspend']['post']>[0]
            options?: Parameters<ReturnType<typeof client.organizations>['unsuspend']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organizations(params)
          .unsuspend.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOrganizationsOtelConfigBySandboxAuthTokenAuthTokenKey(
  params: Parameters<(typeof client.organizations)['otel-config']['by-sandbox-auth-token']>[0],
) {
  return [
    'organizations',
    '/organizations/otel-config/by-sandbox-auth-token/{authToken}',
    params,
  ] as const
}

export function useGetOrganizationsOtelConfigBySandboxAuthTokenAuthToken<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.organizations)['otel-config']['by-sandbox-auth-token']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.organizations)['otel-config']['by-sandbox-auth-token']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.organizations)['otel-config']['by-sandbox-auth-token']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.organizations)['otel-config']['by-sandbox-auth-token']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsOtelConfigBySandboxAuthTokenAuthTokenKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.organizations)['otel-config']['by-sandbox-auth-token']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organizations['otel-config']
          ['by-sandbox-auth-token'](params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganizationsOtelConfigBySandboxAuthTokenAuthToken<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.organizations)['otel-config']['by-sandbox-auth-token']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.organizations)['otel-config']['by-sandbox-auth-token']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.organizations)['otel-config']['by-sandbox-auth-token']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.organizations)['otel-config']['by-sandbox-auth-token']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsOtelConfigBySandboxAuthTokenAuthTokenKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.organizations)['otel-config']['by-sandbox-auth-token']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organizations['otel-config']
          ['by-sandbox-auth-token'](params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOrganizationsOrganizationIdOtelConfigKey(
  params: Parameters<typeof client.organizations>[0],
) {
  return ['organizations', '/organizations/{organizationId}/otel-config', params] as const
}

export function useGetOrganizationsOrganizationIdOtelConfig<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['otel-config']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['otel-config']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organizations>['otel-config']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsOrganizationIdOtelConfigKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['otel-config']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organizations(params)['otel-config'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganizationsOrganizationIdOtelConfig<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['otel-config']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['otel-config']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organizations>['otel-config']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsOrganizationIdOtelConfigKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['otel-config']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organizations(params)['otel-config'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutOrganizationsOrganizationIdOtelConfigKey() {
  return ['organizations', '/organizations/{organizationId}/otel-config', 'PUT'] as const
}

export function usePutOrganizationsOrganizationIdOtelConfig<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['otel-config']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['otel-config']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.organizations>['otel-config']['put']>[0]
        options?: Parameters<ReturnType<typeof client.organizations>['otel-config']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutOrganizationsOrganizationIdOtelConfigKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['otel-config']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.organizations>['otel-config']['put']>[0]
        options?: Parameters<ReturnType<typeof client.organizations>['otel-config']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.organizations>['otel-config']['put']>[0]
            options?: Parameters<ReturnType<typeof client.organizations>['otel-config']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organizations(params)
          ['otel-config'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteOrganizationsOrganizationIdOtelConfigKey() {
  return ['organizations', '/organizations/{organizationId}/otel-config', 'DELETE'] as const
}

export function useDeleteOrganizationsOrganizationIdOtelConfig<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['otel-config']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['otel-config']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.organizations>['otel-config']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.organizations>['otel-config']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOrganizationsOrganizationIdOtelConfigKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['otel-config']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.organizations>['otel-config']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.organizations>['otel-config']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.organizations>['otel-config']['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.organizations>['otel-config']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organizations(params)
          ['otel-config'].delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOrganizationsOrganizationIdSandboxDefaultLimitedNetworkEgressKey() {
  return [
    'organizations',
    '/organizations/{organizationId}/sandbox-default-limited-network-egress',
    'POST',
  ] as const
}

export function usePostOrganizationsOrganizationIdSandboxDefaultLimitedNetworkEgress<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.organizations>['sandbox-default-limited-network-egress']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.organizations
            >['sandbox-default-limited-network-egress']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.organizations>['sandbox-default-limited-network-egress']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.organizations>['sandbox-default-limited-network-egress']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostOrganizationsOrganizationIdSandboxDefaultLimitedNetworkEgressKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.organizations
            >['sandbox-default-limited-network-egress']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.organizations>['sandbox-default-limited-network-egress']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.organizations>['sandbox-default-limited-network-egress']['post']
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
                typeof client.organizations
              >['sandbox-default-limited-network-egress']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                typeof client.organizations
              >['sandbox-default-limited-network-egress']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organizations(params)
          ['sandbox-default-limited-network-egress'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutOrganizationsOrganizationIdExperimentalConfigKey() {
  return ['organizations', '/organizations/{organizationId}/experimental-config', 'PUT'] as const
}

export function usePutOrganizationsOrganizationIdExperimentalConfig<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['experimental-config']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['experimental-config']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.organizations>['experimental-config']['put']>[0]
        options?: Parameters<
          ReturnType<typeof client.organizations>['experimental-config']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutOrganizationsOrganizationIdExperimentalConfigKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['experimental-config']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.organizations>['experimental-config']['put']>[0]
        options?: Parameters<
          ReturnType<typeof client.organizations>['experimental-config']['put']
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
              ReturnType<typeof client.organizations>['experimental-config']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.organizations>['experimental-config']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organizations(params)
          ['experimental-config'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOrganizationsOrganizationIdRolesKey(
  params: Parameters<typeof client.organizations>[0],
) {
  return ['organizations', '/organizations/{organizationId}/roles', params] as const
}

export function useGetOrganizationsOrganizationIdRoles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['roles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['roles']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organizations>['roles']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsOrganizationIdRolesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['roles']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organizations(params).roles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganizationsOrganizationIdRoles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['roles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['roles']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organizations>['roles']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsOrganizationIdRolesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['roles']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organizations(params).roles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOrganizationsOrganizationIdRolesKey() {
  return ['organizations', '/organizations/{organizationId}/roles', 'POST'] as const
}

export function usePostOrganizationsOrganizationIdRoles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['roles']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['roles']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.organizations>['roles']['post']>[0]
        options?: Parameters<ReturnType<typeof client.organizations>['roles']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrganizationsOrganizationIdRolesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['roles']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.organizations>['roles']['post']>[0]
        options?: Parameters<ReturnType<typeof client.organizations>['roles']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.organizations>['roles']['post']>[0]
            options?: Parameters<ReturnType<typeof client.organizations>['roles']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.organizations(params).roles.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutOrganizationsOrganizationIdRolesRoleIdKey() {
  return ['organizations', '/organizations/{organizationId}/roles/{roleId}', 'PUT'] as const
}

export function usePutOrganizationsOrganizationIdRolesRoleId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['roles']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['roles']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>['roles']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.organizations>['roles']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.organizations>['roles']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutOrganizationsOrganizationIdRolesRoleIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>['roles']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.organizations>['roles']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.organizations>['roles']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.organizations>['roles']>['put']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organizations>['roles']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organizations(params)
          .roles(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteOrganizationsOrganizationIdRolesRoleIdKey() {
  return ['organizations', '/organizations/{organizationId}/roles/{roleId}', 'DELETE'] as const
}

export function useDeleteOrganizationsOrganizationIdRolesRoleId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['roles']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['roles']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>['roles']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.organizations>['roles']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.organizations>['roles']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOrganizationsOrganizationIdRolesRoleIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>['roles']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.organizations>['roles']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.organizations>['roles']>['delete']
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
              ReturnType<ReturnType<typeof client.organizations>['roles']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organizations>['roles']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organizations(params)
          .roles(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOrganizationsOrganizationIdUsersKey(
  params: Parameters<typeof client.organizations>[0],
) {
  return ['organizations', '/organizations/{organizationId}/users', params] as const
}

export function useGetOrganizationsOrganizationIdUsers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['users']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organizations>['users']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsOrganizationIdUsersKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['users']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organizations(params).users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganizationsOrganizationIdUsers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['users']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organizations>['users']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsOrganizationIdUsersKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['users']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organizations(params).users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOrganizationsOrganizationIdUsersUserIdAccessKey() {
  return ['organizations', '/organizations/{organizationId}/users/{userId}/access', 'POST'] as const
}

export function usePostOrganizationsOrganizationIdUsersUserIdAccess<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['users']>['access']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['users']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.organizations>['users']>['access']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.organizations>['users']>['access']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.organizations>['users']>['access']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrganizationsOrganizationIdUsersUserIdAccessKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.organizations>['users']>['access']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.organizations>['users']>['access']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.organizations>['users']>['access']['post']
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
              ReturnType<ReturnType<typeof client.organizations>['users']>['access']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organizations>['users']>['access']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organizations(params)
          .users(params2)
          .access.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteOrganizationsOrganizationIdUsersUserIdKey() {
  return ['organizations', '/organizations/{organizationId}/users/{userId}', 'DELETE'] as const
}

export function useDeleteOrganizationsOrganizationIdUsersUserId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['users']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['users']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>['users']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.organizations>['users']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.organizations>['users']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOrganizationsOrganizationIdUsersUserIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>['users']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.organizations>['users']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.organizations>['users']>['delete']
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
              ReturnType<ReturnType<typeof client.organizations>['users']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organizations>['users']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organizations(params)
          .users(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOrganizationsOrganizationIdInvitationsKey(
  params: Parameters<typeof client.organizations>[0],
) {
  return ['organizations', '/organizations/{organizationId}/invitations', params] as const
}

export function useGetOrganizationsOrganizationIdInvitations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['invitations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['invitations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organizations>['invitations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsOrganizationIdInvitationsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['invitations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organizations(params).invitations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganizationsOrganizationIdInvitations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['invitations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['invitations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organizations>['invitations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsOrganizationIdInvitationsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['invitations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organizations(params).invitations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOrganizationsOrganizationIdInvitationsKey() {
  return ['organizations', '/organizations/{organizationId}/invitations', 'POST'] as const
}

export function usePostOrganizationsOrganizationIdInvitations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['invitations']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['invitations']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.organizations>['invitations']['post']>[0]
        options?: Parameters<ReturnType<typeof client.organizations>['invitations']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrganizationsOrganizationIdInvitationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['invitations']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.organizations>['invitations']['post']>[0]
        options?: Parameters<ReturnType<typeof client.organizations>['invitations']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.organizations>['invitations']['post']>[0]
            options?: Parameters<ReturnType<typeof client.organizations>['invitations']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organizations(params)
          .invitations.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutOrganizationsOrganizationIdInvitationsInvitationIdKey() {
  return [
    'organizations',
    '/organizations/{organizationId}/invitations/{invitationId}',
    'PUT',
  ] as const
}

export function usePutOrganizationsOrganizationIdInvitationsInvitationId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['invitations']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['invitations']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.organizations>['invitations']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.organizations>['invitations']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.organizations>['invitations']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutOrganizationsOrganizationIdInvitationsInvitationIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.organizations>['invitations']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.organizations>['invitations']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.organizations>['invitations']>['put']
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
              ReturnType<ReturnType<typeof client.organizations>['invitations']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organizations>['invitations']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organizations(params)
          .invitations(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOrganizationsOrganizationIdInvitationsInvitationIdCancelKey() {
  return [
    'organizations',
    '/organizations/{organizationId}/invitations/{invitationId}/cancel',
    'POST',
  ] as const
}

export function usePostOrganizationsOrganizationIdInvitationsInvitationIdCancel<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organizations>['invitations']>['cancel']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['invitations']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.organizations>['invitations']>['cancel']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.organizations>['invitations']>['cancel']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.organizations>['invitations']>['cancel']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrganizationsOrganizationIdInvitationsInvitationIdCancelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.organizations>['invitations']>['cancel']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.organizations>['invitations']>['cancel']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.organizations>['invitations']>['cancel']['post']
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
              ReturnType<ReturnType<typeof client.organizations>['invitations']>['cancel']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organizations>['invitations']>['cancel']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organizations(params)
          .invitations(params2)
          .cancel.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRegionsKey() {
  return ['regions', '/regions'] as const
}

export function useGetRegions<
  TError = Exclude<Awaited<ReturnType<typeof client.regions.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.regions.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.regions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetRegionsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.regions.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.regions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRegions<
  TError = Exclude<Awaited<ReturnType<typeof client.regions.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.regions.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.regions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetRegionsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.regions.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.regions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostRegionsKey() {
  return ['regions', '/regions', 'POST'] as const
}

export function usePostRegions<
  TError = Exclude<Awaited<ReturnType<typeof client.regions.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.regions.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.regions.post>[0]
      options?: Parameters<typeof client.regions.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRegionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.regions.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.regions.post>[0]
        options?: Parameters<typeof client.regions.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.regions.post>[0]
            options?: Parameters<typeof client.regions.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.regions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRegionsIdKey(params: Parameters<typeof client.regions>[0]) {
  return ['regions', '/regions/{id}', params] as const
}

export function useGetRegionsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.regions>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.regions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.regions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.regions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetRegionsIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.regions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.regions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRegionsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.regions>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.regions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.regions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.regions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetRegionsIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.regions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.regions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteRegionsIdKey() {
  return ['regions', '/regions/{id}', 'DELETE'] as const
}

export function useDeleteRegionsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.regions>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.regions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.regions>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.regions>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.regions>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteRegionsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.regions>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.regions>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.regions>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.regions>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.regions>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.regions(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchRegionsIdKey() {
  return ['regions', '/regions/{id}', 'PATCH'] as const
}

export function usePatchRegionsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.regions>['patch']>>['error'], null>,
>(
  params: Parameters<typeof client.regions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.regions>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.regions>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.regions>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchRegionsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.regions>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.regions>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.regions>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.regions>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.regions>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.regions(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostRegionsIdRegenerateProxyApiKeyKey() {
  return ['regions', '/regions/{id}/regenerate-proxy-api-key', 'POST'] as const
}

export function usePostRegionsIdRegenerateProxyApiKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.regions>['regenerate-proxy-api-key']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.regions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.regions>['regenerate-proxy-api-key']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.regions>['regenerate-proxy-api-key']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.regions>['regenerate-proxy-api-key']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRegionsIdRegenerateProxyApiKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.regions>['regenerate-proxy-api-key']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.regions>['regenerate-proxy-api-key']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.regions>['regenerate-proxy-api-key']['post']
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
              ReturnType<typeof client.regions>['regenerate-proxy-api-key']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.regions>['regenerate-proxy-api-key']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .regions(params)
          ['regenerate-proxy-api-key'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostRegionsIdRegenerateSshGatewayApiKeyKey() {
  return ['regions', '/regions/{id}/regenerate-ssh-gateway-api-key', 'POST'] as const
}

export function usePostRegionsIdRegenerateSshGatewayApiKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.regions>['regenerate-ssh-gateway-api-key']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.regions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.regions>['regenerate-ssh-gateway-api-key']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.regions>['regenerate-ssh-gateway-api-key']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.regions>['regenerate-ssh-gateway-api-key']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRegionsIdRegenerateSshGatewayApiKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.regions>['regenerate-ssh-gateway-api-key']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.regions>['regenerate-ssh-gateway-api-key']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.regions>['regenerate-ssh-gateway-api-key']['post']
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
              ReturnType<typeof client.regions>['regenerate-ssh-gateway-api-key']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.regions>['regenerate-ssh-gateway-api-key']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .regions(params)
          ['regenerate-ssh-gateway-api-key'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostRegionsIdRegenerateSnapshotManagerCredentialsKey() {
  return ['regions', '/regions/{id}/regenerate-snapshot-manager-credentials', 'POST'] as const
}

export function usePostRegionsIdRegenerateSnapshotManagerCredentials<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.regions>['regenerate-snapshot-manager-credentials']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.regions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.regions>['regenerate-snapshot-manager-credentials']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.regions>['regenerate-snapshot-manager-credentials']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.regions>['regenerate-snapshot-manager-credentials']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRegionsIdRegenerateSnapshotManagerCredentialsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.regions>['regenerate-snapshot-manager-credentials']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.regions>['regenerate-snapshot-manager-credentials']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.regions>['regenerate-snapshot-manager-credentials']['post']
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
              ReturnType<typeof client.regions>['regenerate-snapshot-manager-credentials']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.regions>['regenerate-snapshot-manager-credentials']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .regions(params)
          ['regenerate-snapshot-manager-credentials'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUsersMeKey() {
  return ['users', '/users/me'] as const
}

export function useGetUsersMe<
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.users.me.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.users.me.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetUsersMeKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.users.me.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users.me.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersMe<
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.users.me.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.users.me.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetUsersMeKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.users.me.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users.me.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUsersAccountProvidersKey() {
  return ['users', '/users/account-providers'] as const
}

export function useGetUsersAccountProviders<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.users)['account-providers']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.users)['account-providers']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.users)['account-providers']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersAccountProvidersKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.users)['account-providers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users['account-providers'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersAccountProviders<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.users)['account-providers']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.users)['account-providers']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.users)['account-providers']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersAccountProvidersKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.users)['account-providers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users['account-providers'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostUsersLinkedAccountsKey() {
  return ['users', '/users/linked-accounts', 'POST'] as const
}

export function usePostUsersLinkedAccounts<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.users)['linked-accounts']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.users)['linked-accounts']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.users)['linked-accounts']['post']>[0]
      options?: Parameters<(typeof client.users)['linked-accounts']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsersLinkedAccountsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.users)['linked-accounts']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.users)['linked-accounts']['post']>[0]
        options?: Parameters<(typeof client.users)['linked-accounts']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.users)['linked-accounts']['post']>[0]
            options?: Parameters<(typeof client.users)['linked-accounts']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.users['linked-accounts'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteUsersLinkedAccountsProviderProviderUserIdKey() {
  return ['users', '/users/linked-accounts/{provider}/{providerUserId}', 'DELETE'] as const
}

export function useDeleteUsersLinkedAccountsProviderProviderUserId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.users)['linked-accounts']>>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.users)['linked-accounts']>[0],
  params2: Parameters<ReturnType<(typeof client.users)['linked-accounts']>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client.users)['linked-accounts']>>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client.users)['linked-accounts']>>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client.users)['linked-accounts']>>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteUsersLinkedAccountsProviderProviderUserIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client.users)['linked-accounts']>>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client.users)['linked-accounts']>>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client.users)['linked-accounts']>>['delete']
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
              ReturnType<ReturnType<(typeof client.users)['linked-accounts']>>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client.users)['linked-accounts']>>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.users['linked-accounts'](params)(params2).delete(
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

export function getPostUsersMfaSmsEnrollKey() {
  return ['users', '/users/mfa/sms/enroll', 'POST'] as const
}

export function usePostUsersMfaSmsEnroll<
  TError = Exclude<Awaited<ReturnType<typeof client.users.mfa.sms.enroll.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.users.mfa.sms.enroll.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.users.mfa.sms.enroll.post>[0]
      options?: Parameters<typeof client.users.mfa.sms.enroll.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsersMfaSmsEnrollKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.users.mfa.sms.enroll.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.users.mfa.sms.enroll.post>[0]
        options?: Parameters<typeof client.users.mfa.sms.enroll.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.users.mfa.sms.enroll.post>[0]
            options?: Parameters<typeof client.users.mfa.sms.enroll.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.users.mfa.sms.enroll.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSharedRegionsKey() {
  return ['shared-regions', '/shared-regions'] as const
}

export function useGetSharedRegions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['shared-regions']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['shared-regions']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['shared-regions']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSharedRegionsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['shared-regions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['shared-regions'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSharedRegions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['shared-regions']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['shared-regions']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['shared-regions']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSharedRegionsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['shared-regions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['shared-regions'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSandboxKey(options?: Parameters<typeof client.sandbox.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sandbox', '/sandbox', keyArgs] as const
}

export function useGetSandbox<
  TError = Exclude<Awaited<ReturnType<typeof client.sandbox.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.sandbox.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.sandbox.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSandboxKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.sandbox.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sandbox.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSandbox<
  TError = Exclude<Awaited<ReturnType<typeof client.sandbox.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.sandbox.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.sandbox.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSandboxKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.sandbox.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sandbox.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSandboxKey() {
  return ['sandbox', '/sandbox', 'POST'] as const
}

export function usePostSandbox<
  TError = Exclude<Awaited<ReturnType<typeof client.sandbox.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.sandbox.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.sandbox.post>[0]
      options?: Parameters<typeof client.sandbox.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSandboxKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.sandbox.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.sandbox.post>[0]
        options?: Parameters<typeof client.sandbox.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.sandbox.post>[0]
            options?: Parameters<typeof client.sandbox.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sandbox.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSandboxPaginatedKey(
  options?: Parameters<typeof client.sandbox.paginated.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sandbox', '/sandbox/paginated', keyArgs] as const
}

export function useGetSandboxPaginated<
  TError = Exclude<Awaited<ReturnType<typeof client.sandbox.paginated.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.sandbox.paginated.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.sandbox.paginated.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSandboxPaginatedKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.sandbox.paginated.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sandbox.paginated.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSandboxPaginated<
  TError = Exclude<Awaited<ReturnType<typeof client.sandbox.paginated.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.sandbox.paginated.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.sandbox.paginated.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSandboxPaginatedKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.sandbox.paginated.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sandbox.paginated.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSandboxForRunnerKey(
  options?: Parameters<(typeof client.sandbox)['for-runner']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sandbox', '/sandbox/for-runner', keyArgs] as const
}

export function useGetSandboxForRunner<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sandbox)['for-runner']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.sandbox)['for-runner']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.sandbox)['for-runner']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSandboxForRunnerKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.sandbox)['for-runner']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sandbox['for-runner'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSandboxForRunner<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sandbox)['for-runner']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.sandbox)['for-runner']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.sandbox)['for-runner']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSandboxForRunnerKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.sandbox)['for-runner']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sandbox['for-runner'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSandboxSandboxIdOrNameKey(
  params: Parameters<typeof client.sandbox>[0],
  options?: Parameters<ReturnType<typeof client.sandbox>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sandbox', '/sandbox/{sandboxIdOrName}', params, keyArgs] as const
}

export function useGetSandboxSandboxIdOrName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sandbox>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.sandbox>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sandbox>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.sandbox>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSandboxSandboxIdOrNameKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sandbox>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sandbox(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSandboxSandboxIdOrName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sandbox>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.sandbox>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sandbox>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.sandbox>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSandboxSandboxIdOrNameKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sandbox>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sandbox(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteSandboxSandboxIdOrNameKey() {
  return ['sandbox', '/sandbox/{sandboxIdOrName}', 'DELETE'] as const
}

export function useDeleteSandboxSandboxIdOrName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sandbox>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.sandbox>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sandbox>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.sandbox>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.sandbox>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSandboxSandboxIdOrNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sandbox>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.sandbox>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.sandbox>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.sandbox>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.sandbox>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.sandbox(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSandboxSandboxIdOrNameRecoverKey() {
  return ['sandbox', '/sandbox/{sandboxIdOrName}/recover', 'POST'] as const
}

export function usePostSandboxSandboxIdOrNameRecover<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandbox>['recover']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sandbox>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sandbox>['recover']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.sandbox>['recover']['post']>[0]
        options?: Parameters<ReturnType<typeof client.sandbox>['recover']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSandboxSandboxIdOrNameRecoverKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sandbox>['recover']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.sandbox>['recover']['post']>[0]
        options?: Parameters<ReturnType<typeof client.sandbox>['recover']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.sandbox>['recover']['post']>[0]
            options?: Parameters<ReturnType<typeof client.sandbox>['recover']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.sandbox(params).recover.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSandboxSandboxIdOrNameStartKey() {
  return ['sandbox', '/sandbox/{sandboxIdOrName}/start', 'POST'] as const
}

export function usePostSandboxSandboxIdOrNameStart<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandbox>['start']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sandbox>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sandbox>['start']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.sandbox>['start']['post']>[0]
        options?: Parameters<ReturnType<typeof client.sandbox>['start']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSandboxSandboxIdOrNameStartKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sandbox>['start']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.sandbox>['start']['post']>[0]
        options?: Parameters<ReturnType<typeof client.sandbox>['start']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.sandbox>['start']['post']>[0]
            options?: Parameters<ReturnType<typeof client.sandbox>['start']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.sandbox(params).start.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSandboxSandboxIdOrNameStopKey() {
  return ['sandbox', '/sandbox/{sandboxIdOrName}/stop', 'POST'] as const
}

export function usePostSandboxSandboxIdOrNameStop<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandbox>['stop']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sandbox>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sandbox>['stop']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.sandbox>['stop']['post']>[0]
        options?: Parameters<ReturnType<typeof client.sandbox>['stop']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSandboxSandboxIdOrNameStopKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sandbox>['stop']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.sandbox>['stop']['post']>[0]
        options?: Parameters<ReturnType<typeof client.sandbox>['stop']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.sandbox>['stop']['post']>[0]
            options?: Parameters<ReturnType<typeof client.sandbox>['stop']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.sandbox(params).stop.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSandboxSandboxIdOrNamePauseKey() {
  return ['sandbox', '/sandbox/{sandboxIdOrName}/pause', 'POST'] as const
}

export function usePostSandboxSandboxIdOrNamePause<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandbox>['pause']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sandbox>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sandbox>['pause']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.sandbox>['pause']['post']>[0]
        options?: Parameters<ReturnType<typeof client.sandbox>['pause']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSandboxSandboxIdOrNamePauseKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sandbox>['pause']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.sandbox>['pause']['post']>[0]
        options?: Parameters<ReturnType<typeof client.sandbox>['pause']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.sandbox>['pause']['post']>[0]
            options?: Parameters<ReturnType<typeof client.sandbox>['pause']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.sandbox(params).pause.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSandboxSandboxIdOrNameResizeKey() {
  return ['sandbox', '/sandbox/{sandboxIdOrName}/resize', 'POST'] as const
}

export function usePostSandboxSandboxIdOrNameResize<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandbox>['resize']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sandbox>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sandbox>['resize']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.sandbox>['resize']['post']>[0]
        options?: Parameters<ReturnType<typeof client.sandbox>['resize']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSandboxSandboxIdOrNameResizeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sandbox>['resize']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.sandbox>['resize']['post']>[0]
        options?: Parameters<ReturnType<typeof client.sandbox>['resize']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.sandbox>['resize']['post']>[0]
            options?: Parameters<ReturnType<typeof client.sandbox>['resize']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.sandbox(params).resize.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutSandboxSandboxIdOrNameLabelsKey() {
  return ['sandbox', '/sandbox/{sandboxIdOrName}/labels', 'PUT'] as const
}

export function usePutSandboxSandboxIdOrNameLabels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandbox>['labels']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sandbox>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sandbox>['labels']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.sandbox>['labels']['put']>[0]
        options?: Parameters<ReturnType<typeof client.sandbox>['labels']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSandboxSandboxIdOrNameLabelsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sandbox>['labels']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.sandbox>['labels']['put']>[0]
        options?: Parameters<ReturnType<typeof client.sandbox>['labels']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.sandbox>['labels']['put']>[0]
            options?: Parameters<ReturnType<typeof client.sandbox>['labels']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.sandbox(params).labels.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutSandboxSandboxIdStateKey() {
  return ['sandbox', '/sandbox/{sandboxId}/state', 'PUT'] as const
}

export function usePutSandboxSandboxIdState<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandbox>['state']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sandbox>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sandbox>['state']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.sandbox>['state']['put']>[0]
        options?: Parameters<ReturnType<typeof client.sandbox>['state']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSandboxSandboxIdStateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sandbox>['state']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.sandbox>['state']['put']>[0]
        options?: Parameters<ReturnType<typeof client.sandbox>['state']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.sandbox>['state']['put']>[0]
            options?: Parameters<ReturnType<typeof client.sandbox>['state']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.sandbox(params).state.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSandboxSandboxIdOrNameBackupKey() {
  return ['sandbox', '/sandbox/{sandboxIdOrName}/backup', 'POST'] as const
}

export function usePostSandboxSandboxIdOrNameBackup<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandbox>['backup']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sandbox>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sandbox>['backup']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.sandbox>['backup']['post']>[0]
        options?: Parameters<ReturnType<typeof client.sandbox>['backup']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSandboxSandboxIdOrNameBackupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sandbox>['backup']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.sandbox>['backup']['post']>[0]
        options?: Parameters<ReturnType<typeof client.sandbox>['backup']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.sandbox>['backup']['post']>[0]
            options?: Parameters<ReturnType<typeof client.sandbox>['backup']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.sandbox(params).backup.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSandboxSandboxIdOrNameSnapshotKey() {
  return ['sandbox', '/sandbox/{sandboxIdOrName}/snapshot', 'POST'] as const
}

export function usePostSandboxSandboxIdOrNameSnapshot<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandbox>['snapshot']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sandbox>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sandbox>['snapshot']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.sandbox>['snapshot']['post']>[0]
        options?: Parameters<ReturnType<typeof client.sandbox>['snapshot']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSandboxSandboxIdOrNameSnapshotKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sandbox>['snapshot']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.sandbox>['snapshot']['post']>[0]
        options?: Parameters<ReturnType<typeof client.sandbox>['snapshot']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.sandbox>['snapshot']['post']>[0]
            options?: Parameters<ReturnType<typeof client.sandbox>['snapshot']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.sandbox(params).snapshot.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSandboxSandboxIdOrNameForkKey() {
  return ['sandbox', '/sandbox/{sandboxIdOrName}/fork', 'POST'] as const
}

export function usePostSandboxSandboxIdOrNameFork<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandbox>['fork']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sandbox>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sandbox>['fork']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.sandbox>['fork']['post']>[0]
        options?: Parameters<ReturnType<typeof client.sandbox>['fork']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSandboxSandboxIdOrNameForkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sandbox>['fork']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.sandbox>['fork']['post']>[0]
        options?: Parameters<ReturnType<typeof client.sandbox>['fork']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.sandbox>['fork']['post']>[0]
            options?: Parameters<ReturnType<typeof client.sandbox>['fork']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.sandbox(params).fork.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSandboxSandboxIdOrNameForksKey(
  params: Parameters<typeof client.sandbox>[0],
  options?: Parameters<ReturnType<typeof client.sandbox>['forks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sandbox', '/sandbox/{sandboxIdOrName}/forks', params, keyArgs] as const
}

export function useGetSandboxSandboxIdOrNameForks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandbox>['forks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sandbox>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sandbox>['forks']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.sandbox>['forks']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSandboxSandboxIdOrNameForksKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sandbox>['forks']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sandbox(params).forks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSandboxSandboxIdOrNameForks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandbox>['forks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sandbox>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sandbox>['forks']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.sandbox>['forks']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSandboxSandboxIdOrNameForksKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sandbox>['forks']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sandbox(params).forks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSandboxSandboxIdOrNameParentKey(
  params: Parameters<typeof client.sandbox>[0],
) {
  return ['sandbox', '/sandbox/{sandboxIdOrName}/parent', params] as const
}

export function useGetSandboxSandboxIdOrNameParent<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandbox>['parent']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sandbox>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sandbox>['parent']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.sandbox>['parent']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSandboxSandboxIdOrNameParentKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sandbox>['parent']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sandbox(params).parent.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSandboxSandboxIdOrNameParent<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandbox>['parent']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sandbox>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sandbox>['parent']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.sandbox>['parent']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSandboxSandboxIdOrNameParentKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sandbox>['parent']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sandbox(params).parent.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSandboxSandboxIdOrNameAncestorsKey(
  params: Parameters<typeof client.sandbox>[0],
) {
  return ['sandbox', '/sandbox/{sandboxIdOrName}/ancestors', params] as const
}

export function useGetSandboxSandboxIdOrNameAncestors<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandbox>['ancestors']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sandbox>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sandbox>['ancestors']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.sandbox>['ancestors']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSandboxSandboxIdOrNameAncestorsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sandbox>['ancestors']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sandbox(params).ancestors.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSandboxSandboxIdOrNameAncestors<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandbox>['ancestors']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sandbox>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sandbox>['ancestors']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.sandbox>['ancestors']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSandboxSandboxIdOrNameAncestorsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sandbox>['ancestors']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sandbox(params).ancestors.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSandboxSandboxIdOrNamePublicIsPublicKey() {
  return ['sandbox', '/sandbox/{sandboxIdOrName}/public/{isPublic}', 'POST'] as const
}

export function usePostSandboxSandboxIdOrNamePublicIsPublic<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sandbox>['public']>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sandbox>[0],
  params2: Parameters<ReturnType<typeof client.sandbox>['public']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.sandbox>['public']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.sandbox>['public']>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.sandbox>['public']>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSandboxSandboxIdOrNamePublicIsPublicKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.sandbox>['public']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.sandbox>['public']>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.sandbox>['public']>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.sandbox>['public']>['post']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.sandbox>['public']>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .sandbox(params)
          .public(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSandboxSandboxIdLastActivityKey() {
  return ['sandbox', '/sandbox/{sandboxId}/last-activity', 'POST'] as const
}

export function usePostSandboxSandboxIdLastActivity<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandbox>['last-activity']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sandbox>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sandbox>['last-activity']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.sandbox>['last-activity']['post']>[0]
        options?: Parameters<ReturnType<typeof client.sandbox>['last-activity']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSandboxSandboxIdLastActivityKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sandbox>['last-activity']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.sandbox>['last-activity']['post']>[0]
        options?: Parameters<ReturnType<typeof client.sandbox>['last-activity']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.sandbox>['last-activity']['post']>[0]
            options?: Parameters<ReturnType<typeof client.sandbox>['last-activity']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .sandbox(params)
          ['last-activity'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSandboxSandboxIdOrNameAutostopIntervalKey() {
  return ['sandbox', '/sandbox/{sandboxIdOrName}/autostop/{interval}', 'POST'] as const
}

export function usePostSandboxSandboxIdOrNameAutostopInterval<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sandbox>['autostop']>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sandbox>[0],
  params2: Parameters<ReturnType<typeof client.sandbox>['autostop']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.sandbox>['autostop']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.sandbox>['autostop']>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.sandbox>['autostop']>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSandboxSandboxIdOrNameAutostopIntervalKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.sandbox>['autostop']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.sandbox>['autostop']>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.sandbox>['autostop']>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.sandbox>['autostop']>['post']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.sandbox>['autostop']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .sandbox(params)
          .autostop(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSandboxSandboxIdOrNameAutoarchiveIntervalKey() {
  return ['sandbox', '/sandbox/{sandboxIdOrName}/autoarchive/{interval}', 'POST'] as const
}

export function usePostSandboxSandboxIdOrNameAutoarchiveInterval<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sandbox>['autoarchive']>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sandbox>[0],
  params2: Parameters<ReturnType<typeof client.sandbox>['autoarchive']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.sandbox>['autoarchive']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.sandbox>['autoarchive']>['post']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.sandbox>['autoarchive']>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSandboxSandboxIdOrNameAutoarchiveIntervalKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.sandbox>['autoarchive']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.sandbox>['autoarchive']>['post']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.sandbox>['autoarchive']>['post']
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
              ReturnType<ReturnType<typeof client.sandbox>['autoarchive']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.sandbox>['autoarchive']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .sandbox(params)
          .autoarchive(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSandboxSandboxIdOrNameAutodeleteIntervalKey() {
  return ['sandbox', '/sandbox/{sandboxIdOrName}/autodelete/{interval}', 'POST'] as const
}

export function usePostSandboxSandboxIdOrNameAutodeleteInterval<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sandbox>['autodelete']>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sandbox>[0],
  params2: Parameters<ReturnType<typeof client.sandbox>['autodelete']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.sandbox>['autodelete']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.sandbox>['autodelete']>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.sandbox>['autodelete']>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSandboxSandboxIdOrNameAutodeleteIntervalKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.sandbox>['autodelete']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.sandbox>['autodelete']>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.sandbox>['autodelete']>['post']>[1]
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
              ReturnType<ReturnType<typeof client.sandbox>['autodelete']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.sandbox>['autodelete']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .sandbox(params)
          .autodelete(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSandboxSandboxIdOrNameNetworkSettingsKey() {
  return ['sandbox', '/sandbox/{sandboxIdOrName}/network-settings', 'POST'] as const
}

export function usePostSandboxSandboxIdOrNameNetworkSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandbox>['network-settings']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sandbox>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sandbox>['network-settings']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.sandbox>['network-settings']['post']>[0]
        options?: Parameters<ReturnType<typeof client.sandbox>['network-settings']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSandboxSandboxIdOrNameNetworkSettingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sandbox>['network-settings']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.sandbox>['network-settings']['post']>[0]
        options?: Parameters<ReturnType<typeof client.sandbox>['network-settings']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.sandbox>['network-settings']['post']>[0]
            options?: Parameters<ReturnType<typeof client.sandbox>['network-settings']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .sandbox(params)
          ['network-settings'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSandboxSandboxIdOrNameArchiveKey() {
  return ['sandbox', '/sandbox/{sandboxIdOrName}/archive', 'POST'] as const
}

export function usePostSandboxSandboxIdOrNameArchive<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandbox>['archive']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sandbox>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sandbox>['archive']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.sandbox>['archive']['post']>[0]
        options?: Parameters<ReturnType<typeof client.sandbox>['archive']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSandboxSandboxIdOrNameArchiveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sandbox>['archive']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.sandbox>['archive']['post']>[0]
        options?: Parameters<ReturnType<typeof client.sandbox>['archive']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.sandbox>['archive']['post']>[0]
            options?: Parameters<ReturnType<typeof client.sandbox>['archive']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.sandbox(params).archive.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSandboxSandboxIdOrNamePortsPortPreviewUrlKey(
  params: Parameters<typeof client.sandbox>[0],
  params2: Parameters<ReturnType<typeof client.sandbox>['ports']>[0],
) {
  return [
    'sandbox',
    '/sandbox/{sandboxIdOrName}/ports/{port}/preview-url',
    params,
    params2,
  ] as const
}

export function useGetSandboxSandboxIdOrNamePortsPortPreviewUrl<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sandbox>['ports']>['preview-url']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sandbox>[0],
  params2: Parameters<ReturnType<typeof client.sandbox>['ports']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.sandbox>['ports']>['preview-url']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.sandbox>['ports']>['preview-url']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSandboxSandboxIdOrNamePortsPortPreviewUrlKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.sandbox>['ports']>['preview-url']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .sandbox(params)
          .ports(params2)
          ['preview-url'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSandboxSandboxIdOrNamePortsPortPreviewUrl<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sandbox>['ports']>['preview-url']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sandbox>[0],
  params2: Parameters<ReturnType<typeof client.sandbox>['ports']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.sandbox>['ports']>['preview-url']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.sandbox>['ports']>['preview-url']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSandboxSandboxIdOrNamePortsPortPreviewUrlKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.sandbox>['ports']>['preview-url']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .sandbox(params)
          .ports(params2)
          ['preview-url'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSandboxSandboxIdOrNamePortsPortSignedPreviewUrlKey(
  params: Parameters<typeof client.sandbox>[0],
  params2: Parameters<ReturnType<typeof client.sandbox>['ports']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.sandbox>['ports']>['signed-preview-url']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'sandbox',
    '/sandbox/{sandboxIdOrName}/ports/{port}/signed-preview-url',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetSandboxSandboxIdOrNamePortsPortSignedPreviewUrl<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.sandbox>['ports']>['signed-preview-url']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sandbox>[0],
  params2: Parameters<ReturnType<typeof client.sandbox>['ports']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.sandbox>['ports']>['signed-preview-url']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.sandbox>['ports']>['signed-preview-url']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSandboxSandboxIdOrNamePortsPortSignedPreviewUrlKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.sandbox>['ports']>['signed-preview-url']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .sandbox(params)
          .ports(params2)
          ['signed-preview-url'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSandboxSandboxIdOrNamePortsPortSignedPreviewUrl<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.sandbox>['ports']>['signed-preview-url']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sandbox>[0],
  params2: Parameters<ReturnType<typeof client.sandbox>['ports']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.sandbox>['ports']>['signed-preview-url']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.sandbox>['ports']>['signed-preview-url']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSandboxSandboxIdOrNamePortsPortSignedPreviewUrlKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.sandbox>['ports']>['signed-preview-url']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .sandbox(params)
          .ports(params2)
          ['signed-preview-url'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSandboxSandboxIdOrNamePortsPortSignedPreviewUrlTokenExpireKey() {
  return [
    'sandbox',
    '/sandbox/{sandboxIdOrName}/ports/{port}/signed-preview-url/{token}/expire',
    'POST',
  ] as const
}

export function usePostSandboxSandboxIdOrNamePortsPortSignedPreviewUrlTokenExpire<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.sandbox>['ports']>['signed-preview-url']
        >['expire']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sandbox>[0],
  params2: Parameters<ReturnType<typeof client.sandbox>['ports']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.sandbox>['ports']>['signed-preview-url']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.sandbox>['ports']>['signed-preview-url']
            >['expire']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.sandbox>['ports']>['signed-preview-url']
          >['expire']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.sandbox>['ports']>['signed-preview-url']
          >['expire']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSandboxSandboxIdOrNamePortsPortSignedPreviewUrlTokenExpireKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.sandbox>['ports']>['signed-preview-url']
            >['expire']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.sandbox>['ports']>['signed-preview-url']
          >['expire']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.sandbox>['ports']>['signed-preview-url']
          >['expire']['post']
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
                ReturnType<ReturnType<typeof client.sandbox>['ports']>['signed-preview-url']
              >['expire']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.sandbox>['ports']>['signed-preview-url']
              >['expire']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .sandbox(params)
          .ports(params2)
          ['signed-preview-url'](params3)
          .expire.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSandboxSandboxIdOrNameBuildLogsKey(
  params: Parameters<typeof client.sandbox>[0],
  options?: Parameters<ReturnType<typeof client.sandbox>['build-logs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sandbox', '/sandbox/{sandboxIdOrName}/build-logs', params, keyArgs] as const
}

export function useGetSandboxSandboxIdOrNameBuildLogs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandbox>['build-logs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sandbox>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sandbox>['build-logs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.sandbox>['build-logs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSandboxSandboxIdOrNameBuildLogsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sandbox>['build-logs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sandbox(params)['build-logs'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSandboxSandboxIdOrNameBuildLogs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandbox>['build-logs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sandbox>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sandbox>['build-logs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.sandbox>['build-logs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSandboxSandboxIdOrNameBuildLogsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sandbox>['build-logs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sandbox(params)['build-logs'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSandboxSandboxIdOrNameBuildLogsUrlKey(
  params: Parameters<typeof client.sandbox>[0],
) {
  return ['sandbox', '/sandbox/{sandboxIdOrName}/build-logs-url', params] as const
}

export function useGetSandboxSandboxIdOrNameBuildLogsUrl<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandbox>['build-logs-url']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sandbox>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sandbox>['build-logs-url']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.sandbox>['build-logs-url']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSandboxSandboxIdOrNameBuildLogsUrlKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sandbox>['build-logs-url']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sandbox(params)['build-logs-url'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSandboxSandboxIdOrNameBuildLogsUrl<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandbox>['build-logs-url']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sandbox>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sandbox>['build-logs-url']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.sandbox>['build-logs-url']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSandboxSandboxIdOrNameBuildLogsUrlKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sandbox>['build-logs-url']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sandbox(params)['build-logs-url'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSandboxSandboxIdOrNameSshAccessKey() {
  return ['sandbox', '/sandbox/{sandboxIdOrName}/ssh-access', 'POST'] as const
}

export function usePostSandboxSandboxIdOrNameSshAccess<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandbox>['ssh-access']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sandbox>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sandbox>['ssh-access']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.sandbox>['ssh-access']['post']>[0]
        options?: Parameters<ReturnType<typeof client.sandbox>['ssh-access']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSandboxSandboxIdOrNameSshAccessKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sandbox>['ssh-access']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.sandbox>['ssh-access']['post']>[0]
        options?: Parameters<ReturnType<typeof client.sandbox>['ssh-access']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.sandbox>['ssh-access']['post']>[0]
            options?: Parameters<ReturnType<typeof client.sandbox>['ssh-access']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .sandbox(params)
          ['ssh-access'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteSandboxSandboxIdOrNameSshAccessKey() {
  return ['sandbox', '/sandbox/{sandboxIdOrName}/ssh-access', 'DELETE'] as const
}

export function useDeleteSandboxSandboxIdOrNameSshAccess<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandbox>['ssh-access']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sandbox>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sandbox>['ssh-access']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.sandbox>['ssh-access']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.sandbox>['ssh-access']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSandboxSandboxIdOrNameSshAccessKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sandbox>['ssh-access']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.sandbox>['ssh-access']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.sandbox>['ssh-access']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.sandbox>['ssh-access']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.sandbox>['ssh-access']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .sandbox(params)
          ['ssh-access'].delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSandboxSshAccessValidateKey(
  options: Parameters<(typeof client.sandbox)['ssh-access']['validate']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sandbox', '/sandbox/ssh-access/validate', keyArgs] as const
}

export function useGetSandboxSshAccessValidate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sandbox)['ssh-access']['validate']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.sandbox)['ssh-access']['validate']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.sandbox)['ssh-access']['validate']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSandboxSshAccessValidateKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.sandbox)['ssh-access']['validate']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sandbox['ssh-access'].validate.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSandboxSshAccessValidate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sandbox)['ssh-access']['validate']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.sandbox)['ssh-access']['validate']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.sandbox)['ssh-access']['validate']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSandboxSshAccessValidateKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.sandbox)['ssh-access']['validate']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sandbox['ssh-access'].validate.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSandboxSandboxIdToolboxProxyUrlKey(
  params: Parameters<typeof client.sandbox>[0],
) {
  return ['sandbox', '/sandbox/{sandboxId}/toolbox-proxy-url', params] as const
}

export function useGetSandboxSandboxIdToolboxProxyUrl<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandbox>['toolbox-proxy-url']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sandbox>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sandbox>['toolbox-proxy-url']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.sandbox>['toolbox-proxy-url']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSandboxSandboxIdToolboxProxyUrlKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sandbox>['toolbox-proxy-url']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sandbox(params)['toolbox-proxy-url'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSandboxSandboxIdToolboxProxyUrl<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandbox>['toolbox-proxy-url']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sandbox>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sandbox>['toolbox-proxy-url']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.sandbox>['toolbox-proxy-url']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSandboxSandboxIdToolboxProxyUrlKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sandbox>['toolbox-proxy-url']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sandbox(params)['toolbox-proxy-url'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSandboxSandboxIdOrganizationKey(
  params: Parameters<typeof client.sandbox>[0],
) {
  return ['sandbox', '/sandbox/{sandboxId}/organization', params] as const
}

export function useGetSandboxSandboxIdOrganization<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandbox>['organization']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sandbox>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sandbox>['organization']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.sandbox>['organization']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSandboxSandboxIdOrganizationKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sandbox>['organization']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sandbox(params).organization.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSandboxSandboxIdOrganization<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandbox>['organization']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sandbox>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sandbox>['organization']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.sandbox>['organization']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSandboxSandboxIdOrganizationKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sandbox>['organization']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sandbox(params).organization.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSandboxSandboxIdRegionQuotaKey(params: Parameters<typeof client.sandbox>[0]) {
  return ['sandbox', '/sandbox/{sandboxId}/region-quota', params] as const
}

export function useGetSandboxSandboxIdRegionQuota<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandbox>['region-quota']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sandbox>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sandbox>['region-quota']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.sandbox>['region-quota']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSandboxSandboxIdRegionQuotaKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sandbox>['region-quota']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sandbox(params)['region-quota'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSandboxSandboxIdRegionQuota<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandbox>['region-quota']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sandbox>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sandbox>['region-quota']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.sandbox>['region-quota']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSandboxSandboxIdRegionQuotaKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sandbox>['region-quota']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sandbox(params)['region-quota'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetRunnersKey(options?: Parameters<typeof client.runners.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['runners', '/runners', keyArgs] as const
}

export function useGetRunners<
  TError = Exclude<Awaited<ReturnType<typeof client.runners.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.runners.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.runners.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRunnersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.runners.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.runners.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRunners<
  TError = Exclude<Awaited<ReturnType<typeof client.runners.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.runners.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.runners.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRunnersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.runners.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.runners.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostRunnersKey() {
  return ['runners', '/runners', 'POST'] as const
}

export function usePostRunners<
  TError = Exclude<Awaited<ReturnType<typeof client.runners.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.runners.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.runners.post>[0]
      options?: Parameters<typeof client.runners.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRunnersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.runners.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.runners.post>[0]
        options?: Parameters<typeof client.runners.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.runners.post>[0]
            options?: Parameters<typeof client.runners.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.runners.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRunnersMeKey() {
  return ['runners', '/runners/me'] as const
}

export function useGetRunnersMe<
  TError = Exclude<Awaited<ReturnType<typeof client.runners.me.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.runners.me.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.runners.me.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetRunnersMeKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.runners.me.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.runners.me.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRunnersMe<
  TError = Exclude<Awaited<ReturnType<typeof client.runners.me.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.runners.me.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.runners.me.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetRunnersMeKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.runners.me.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.runners.me.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetRunnersBySandboxSandboxIdKey(
  params: Parameters<(typeof client.runners)['by-sandbox']>[0],
) {
  return ['runners', '/runners/by-sandbox/{sandboxId}', params] as const
}

export function useGetRunnersBySandboxSandboxId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.runners)['by-sandbox']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.runners)['by-sandbox']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.runners)['by-sandbox']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.runners)['by-sandbox']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRunnersBySandboxSandboxIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.runners)['by-sandbox']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.runners['by-sandbox'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRunnersBySandboxSandboxId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.runners)['by-sandbox']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.runners)['by-sandbox']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.runners)['by-sandbox']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.runners)['by-sandbox']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRunnersBySandboxSandboxIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.runners)['by-sandbox']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.runners['by-sandbox'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetRunnersBySnapshotRefKey(
  options: Parameters<(typeof client.runners)['by-snapshot-ref']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['runners', '/runners/by-snapshot-ref', keyArgs] as const
}

export function useGetRunnersBySnapshotRef<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.runners)['by-snapshot-ref']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.runners)['by-snapshot-ref']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.runners)['by-snapshot-ref']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRunnersBySnapshotRefKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.runners)['by-snapshot-ref']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.runners['by-snapshot-ref'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRunnersBySnapshotRef<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.runners)['by-snapshot-ref']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.runners)['by-snapshot-ref']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.runners)['by-snapshot-ref']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRunnersBySnapshotRefKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.runners)['by-snapshot-ref']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.runners['by-snapshot-ref'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetRunnersIdKey(params: Parameters<typeof client.runners>[0]) {
  return ['runners', '/runners/{id}', params] as const
}

export function useGetRunnersId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.runners>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.runners>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.runners>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.runners>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetRunnersIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.runners>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.runners(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRunnersId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.runners>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.runners>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.runners>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.runners>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetRunnersIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.runners>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.runners(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteRunnersIdKey() {
  return ['runners', '/runners/{id}', 'DELETE'] as const
}

export function useDeleteRunnersId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.runners>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.runners>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.runners>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.runners>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.runners>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteRunnersIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.runners>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.runners>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.runners>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.runners>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.runners>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.runners(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRunnersIdFullKey(params: Parameters<typeof client.runners>[0]) {
  return ['runners', '/runners/{id}/full', params] as const
}

export function useGetRunnersIdFull<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.runners>['full']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.runners>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.runners>['full']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.runners>['full']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRunnersIdFullKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.runners>['full']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.runners(params).full.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRunnersIdFull<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.runners>['full']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.runners>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.runners>['full']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.runners>['full']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRunnersIdFullKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.runners>['full']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.runners(params).full.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchRunnersIdSchedulingKey() {
  return ['runners', '/runners/{id}/scheduling', 'PATCH'] as const
}

export function usePatchRunnersIdScheduling<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.runners>['scheduling']['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.runners>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.runners>['scheduling']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.runners>['scheduling']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.runners>['scheduling']['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchRunnersIdSchedulingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.runners>['scheduling']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.runners>['scheduling']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.runners>['scheduling']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.runners>['scheduling']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.runners>['scheduling']['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.runners(params).scheduling.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchRunnersIdDrainingKey() {
  return ['runners', '/runners/{id}/draining', 'PATCH'] as const
}

export function usePatchRunnersIdDraining<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.runners>['draining']['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.runners>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.runners>['draining']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.runners>['draining']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.runners>['draining']['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchRunnersIdDrainingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.runners>['draining']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.runners>['draining']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.runners>['draining']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.runners>['draining']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.runners>['draining']['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.runners(params).draining.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostRunnersHealthcheckKey() {
  return ['runners', '/runners/healthcheck', 'POST'] as const
}

export function usePostRunnersHealthcheck<
  TError = Exclude<Awaited<ReturnType<typeof client.runners.healthcheck.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.runners.healthcheck.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.runners.healthcheck.post>[0]
      options?: Parameters<typeof client.runners.healthcheck.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRunnersHealthcheckKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.runners.healthcheck.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.runners.healthcheck.post>[0]
        options?: Parameters<typeof client.runners.healthcheck.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.runners.healthcheck.post>[0]
            options?: Parameters<typeof client.runners.healthcheck.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.runners.healthcheck.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetToolboxSandboxIdToolboxProjectDirKey(
  params: Parameters<typeof client.toolbox>[0],
) {
  return ['toolbox', '/toolbox/{sandboxId}/toolbox/project-dir', params] as const
}

export function useGetToolboxSandboxIdToolboxProjectDir<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['project-dir']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolbox>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['project-dir']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.toolbox>['toolbox']['project-dir']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetToolboxSandboxIdToolboxProjectDirKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['project-dir']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .toolbox(params)
          .toolbox['project-dir'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetToolboxSandboxIdToolboxProjectDir<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['project-dir']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolbox>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['project-dir']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.toolbox>['toolbox']['project-dir']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetToolboxSandboxIdToolboxProjectDirKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['project-dir']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .toolbox(params)
          .toolbox['project-dir'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetToolboxSandboxIdToolboxUserHomeDirKey(
  params: Parameters<typeof client.toolbox>[0],
) {
  return ['toolbox', '/toolbox/{sandboxId}/toolbox/user-home-dir', params] as const
}

export function useGetToolboxSandboxIdToolboxUserHomeDir<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['user-home-dir']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolbox>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['user-home-dir']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.toolbox>['toolbox']['user-home-dir']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetToolboxSandboxIdToolboxUserHomeDirKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['user-home-dir']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .toolbox(params)
          .toolbox['user-home-dir'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetToolboxSandboxIdToolboxUserHomeDir<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['user-home-dir']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolbox>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['user-home-dir']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.toolbox>['toolbox']['user-home-dir']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetToolboxSandboxIdToolboxUserHomeDirKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['user-home-dir']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .toolbox(params)
          .toolbox['user-home-dir'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetToolboxSandboxIdToolboxWorkDirKey(
  params: Parameters<typeof client.toolbox>[0],
) {
  return ['toolbox', '/toolbox/{sandboxId}/toolbox/work-dir', params] as const
}

export function useGetToolboxSandboxIdToolboxWorkDir<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['work-dir']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolbox>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['work-dir']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.toolbox>['toolbox']['work-dir']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetToolboxSandboxIdToolboxWorkDirKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['work-dir']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.toolbox(params).toolbox['work-dir'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetToolboxSandboxIdToolboxWorkDir<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['work-dir']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolbox>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['work-dir']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.toolbox>['toolbox']['work-dir']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetToolboxSandboxIdToolboxWorkDirKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['work-dir']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.toolbox(params).toolbox['work-dir'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetToolboxSandboxIdToolboxFilesKey(
  params: Parameters<typeof client.toolbox>[0],
  options?: Parameters<ReturnType<typeof client.toolbox>['toolbox']['files']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['toolbox', '/toolbox/{sandboxId}/toolbox/files', params, keyArgs] as const
}

export function useGetToolboxSandboxIdToolboxFiles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['files']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolbox>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['files']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.toolbox>['toolbox']['files']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetToolboxSandboxIdToolboxFilesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['files']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.toolbox(params).toolbox.files.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetToolboxSandboxIdToolboxFiles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['files']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolbox>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['files']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.toolbox>['toolbox']['files']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetToolboxSandboxIdToolboxFilesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['files']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.toolbox(params).toolbox.files.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteToolboxSandboxIdToolboxFilesKey() {
  return ['toolbox', '/toolbox/{sandboxId}/toolbox/files', 'DELETE'] as const
}

export function useDeleteToolboxSandboxIdToolboxFiles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['files']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolbox>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['files']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.toolbox>['toolbox']['files']['delete']>[0]
        options: Parameters<ReturnType<typeof client.toolbox>['toolbox']['files']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteToolboxSandboxIdToolboxFilesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['files']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.toolbox>['toolbox']['files']['delete']>[0]
        options: Parameters<ReturnType<typeof client.toolbox>['toolbox']['files']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.toolbox>['toolbox']['files']['delete']>[0]
            options: Parameters<ReturnType<typeof client.toolbox>['toolbox']['files']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .toolbox(params)
          .toolbox.files.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetToolboxSandboxIdToolboxFilesDownloadKey(
  params: Parameters<typeof client.toolbox>[0],
  options: Parameters<ReturnType<typeof client.toolbox>['toolbox']['files']['download']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['toolbox', '/toolbox/{sandboxId}/toolbox/files/download', params, keyArgs] as const
}

export function useGetToolboxSandboxIdToolboxFilesDownload<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['files']['download']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolbox>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.toolbox>['toolbox']['files']['download']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.toolbox>['toolbox']['files']['download']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetToolboxSandboxIdToolboxFilesDownloadKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.toolbox>['toolbox']['files']['download']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .toolbox(params)
          .toolbox.files.download.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetToolboxSandboxIdToolboxFilesDownload<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['files']['download']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolbox>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.toolbox>['toolbox']['files']['download']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.toolbox>['toolbox']['files']['download']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetToolboxSandboxIdToolboxFilesDownloadKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.toolbox>['toolbox']['files']['download']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .toolbox(params)
          .toolbox.files.download.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostToolboxSandboxIdToolboxFilesBulkDownloadKey() {
  return ['toolbox', '/toolbox/{sandboxId}/toolbox/files/bulk-download', 'POST'] as const
}

export function usePostToolboxSandboxIdToolboxFilesBulkDownload<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['files']['bulk-download']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolbox>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.toolbox>['toolbox']['files']['bulk-download']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.toolbox>['toolbox']['files']['bulk-download']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.toolbox>['toolbox']['files']['bulk-download']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostToolboxSandboxIdToolboxFilesBulkDownloadKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.toolbox>['toolbox']['files']['bulk-download']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.toolbox>['toolbox']['files']['bulk-download']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.toolbox>['toolbox']['files']['bulk-download']['post']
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
              ReturnType<typeof client.toolbox>['toolbox']['files']['bulk-download']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.toolbox>['toolbox']['files']['bulk-download']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .toolbox(params)
          .toolbox.files['bulk-download'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetToolboxSandboxIdToolboxFilesFindKey(
  params: Parameters<typeof client.toolbox>[0],
  options: Parameters<ReturnType<typeof client.toolbox>['toolbox']['files']['find']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['toolbox', '/toolbox/{sandboxId}/toolbox/files/find', params, keyArgs] as const
}

export function useGetToolboxSandboxIdToolboxFilesFind<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['files']['find']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolbox>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['files']['find']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.toolbox>['toolbox']['files']['find']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetToolboxSandboxIdToolboxFilesFindKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['files']['find']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.toolbox(params).toolbox.files.find.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetToolboxSandboxIdToolboxFilesFind<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['files']['find']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolbox>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['files']['find']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.toolbox>['toolbox']['files']['find']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetToolboxSandboxIdToolboxFilesFindKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['files']['find']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.toolbox(params).toolbox.files.find.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostToolboxSandboxIdToolboxFilesFolderKey() {
  return ['toolbox', '/toolbox/{sandboxId}/toolbox/files/folder', 'POST'] as const
}

export function usePostToolboxSandboxIdToolboxFilesFolder<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['files']['folder']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolbox>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.toolbox>['toolbox']['files']['folder']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.toolbox>['toolbox']['files']['folder']['post']
        >[0]
        options: Parameters<
          ReturnType<typeof client.toolbox>['toolbox']['files']['folder']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostToolboxSandboxIdToolboxFilesFolderKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.toolbox>['toolbox']['files']['folder']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.toolbox>['toolbox']['files']['folder']['post']
        >[0]
        options: Parameters<
          ReturnType<typeof client.toolbox>['toolbox']['files']['folder']['post']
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
              ReturnType<typeof client.toolbox>['toolbox']['files']['folder']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.toolbox>['toolbox']['files']['folder']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .toolbox(params)
          .toolbox.files.folder.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetToolboxSandboxIdToolboxFilesInfoKey(
  params: Parameters<typeof client.toolbox>[0],
  options: Parameters<ReturnType<typeof client.toolbox>['toolbox']['files']['info']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['toolbox', '/toolbox/{sandboxId}/toolbox/files/info', params, keyArgs] as const
}

export function useGetToolboxSandboxIdToolboxFilesInfo<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['files']['info']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolbox>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['files']['info']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.toolbox>['toolbox']['files']['info']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetToolboxSandboxIdToolboxFilesInfoKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['files']['info']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.toolbox(params).toolbox.files.info.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetToolboxSandboxIdToolboxFilesInfo<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['files']['info']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolbox>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['files']['info']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.toolbox>['toolbox']['files']['info']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetToolboxSandboxIdToolboxFilesInfoKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['files']['info']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.toolbox(params).toolbox.files.info.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostToolboxSandboxIdToolboxFilesMoveKey() {
  return ['toolbox', '/toolbox/{sandboxId}/toolbox/files/move', 'POST'] as const
}

export function usePostToolboxSandboxIdToolboxFilesMove<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['files']['move']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolbox>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['files']['move']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.toolbox>['toolbox']['files']['move']['post']>[0]
        options: Parameters<
          ReturnType<typeof client.toolbox>['toolbox']['files']['move']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostToolboxSandboxIdToolboxFilesMoveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['files']['move']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.toolbox>['toolbox']['files']['move']['post']>[0]
        options: Parameters<
          ReturnType<typeof client.toolbox>['toolbox']['files']['move']['post']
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
              ReturnType<typeof client.toolbox>['toolbox']['files']['move']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.toolbox>['toolbox']['files']['move']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .toolbox(params)
          .toolbox.files.move.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostToolboxSandboxIdToolboxFilesPermissionsKey() {
  return ['toolbox', '/toolbox/{sandboxId}/toolbox/files/permissions', 'POST'] as const
}

export function usePostToolboxSandboxIdToolboxFilesPermissions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['files']['permissions']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolbox>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.toolbox>['toolbox']['files']['permissions']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.toolbox>['toolbox']['files']['permissions']['post']
        >[0]
        options: Parameters<
          ReturnType<typeof client.toolbox>['toolbox']['files']['permissions']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostToolboxSandboxIdToolboxFilesPermissionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.toolbox>['toolbox']['files']['permissions']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.toolbox>['toolbox']['files']['permissions']['post']
        >[0]
        options: Parameters<
          ReturnType<typeof client.toolbox>['toolbox']['files']['permissions']['post']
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
              ReturnType<typeof client.toolbox>['toolbox']['files']['permissions']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.toolbox>['toolbox']['files']['permissions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .toolbox(params)
          .toolbox.files.permissions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostToolboxSandboxIdToolboxFilesReplaceKey() {
  return ['toolbox', '/toolbox/{sandboxId}/toolbox/files/replace', 'POST'] as const
}

export function usePostToolboxSandboxIdToolboxFilesReplace<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['files']['replace']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolbox>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.toolbox>['toolbox']['files']['replace']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.toolbox>['toolbox']['files']['replace']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.toolbox>['toolbox']['files']['replace']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostToolboxSandboxIdToolboxFilesReplaceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.toolbox>['toolbox']['files']['replace']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.toolbox>['toolbox']['files']['replace']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.toolbox>['toolbox']['files']['replace']['post']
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
              ReturnType<typeof client.toolbox>['toolbox']['files']['replace']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.toolbox>['toolbox']['files']['replace']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .toolbox(params)
          .toolbox.files.replace.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetToolboxSandboxIdToolboxFilesSearchKey(
  params: Parameters<typeof client.toolbox>[0],
  options: Parameters<ReturnType<typeof client.toolbox>['toolbox']['files']['search']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['toolbox', '/toolbox/{sandboxId}/toolbox/files/search', params, keyArgs] as const
}

export function useGetToolboxSandboxIdToolboxFilesSearch<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['files']['search']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolbox>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['files']['search']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.toolbox>['toolbox']['files']['search']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetToolboxSandboxIdToolboxFilesSearchKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['files']['search']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.toolbox(params).toolbox.files.search.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetToolboxSandboxIdToolboxFilesSearch<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['files']['search']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolbox>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['files']['search']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.toolbox>['toolbox']['files']['search']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetToolboxSandboxIdToolboxFilesSearchKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['files']['search']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.toolbox(params).toolbox.files.search.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostToolboxSandboxIdToolboxFilesUploadKey() {
  return ['toolbox', '/toolbox/{sandboxId}/toolbox/files/upload', 'POST'] as const
}

export function usePostToolboxSandboxIdToolboxFilesUpload<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['files']['upload']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolbox>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.toolbox>['toolbox']['files']['upload']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.toolbox>['toolbox']['files']['upload']['post']>[0]
        options: Parameters<
          ReturnType<typeof client.toolbox>['toolbox']['files']['upload']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostToolboxSandboxIdToolboxFilesUploadKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.toolbox>['toolbox']['files']['upload']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.toolbox>['toolbox']['files']['upload']['post']>[0]
        options: Parameters<
          ReturnType<typeof client.toolbox>['toolbox']['files']['upload']['post']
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
              ReturnType<typeof client.toolbox>['toolbox']['files']['upload']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.toolbox>['toolbox']['files']['upload']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .toolbox(params)
          .toolbox.files.upload.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostToolboxSandboxIdToolboxFilesBulkUploadKey() {
  return ['toolbox', '/toolbox/{sandboxId}/toolbox/files/bulk-upload', 'POST'] as const
}

export function usePostToolboxSandboxIdToolboxFilesBulkUpload<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['files']['bulk-upload']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolbox>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.toolbox>['toolbox']['files']['bulk-upload']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.toolbox>['toolbox']['files']['bulk-upload']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.toolbox>['toolbox']['files']['bulk-upload']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostToolboxSandboxIdToolboxFilesBulkUploadKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.toolbox>['toolbox']['files']['bulk-upload']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.toolbox>['toolbox']['files']['bulk-upload']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.toolbox>['toolbox']['files']['bulk-upload']['post']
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
              ReturnType<typeof client.toolbox>['toolbox']['files']['bulk-upload']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.toolbox>['toolbox']['files']['bulk-upload']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .toolbox(params)
          .toolbox.files['bulk-upload'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostToolboxSandboxIdToolboxGitAddKey() {
  return ['toolbox', '/toolbox/{sandboxId}/toolbox/git/add', 'POST'] as const
}

export function usePostToolboxSandboxIdToolboxGitAdd<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['git']['add']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolbox>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['git']['add']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.toolbox>['toolbox']['git']['add']['post']>[0]
        options?: Parameters<ReturnType<typeof client.toolbox>['toolbox']['git']['add']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostToolboxSandboxIdToolboxGitAddKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['git']['add']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.toolbox>['toolbox']['git']['add']['post']>[0]
        options?: Parameters<ReturnType<typeof client.toolbox>['toolbox']['git']['add']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.toolbox>['toolbox']['git']['add']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.toolbox>['toolbox']['git']['add']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .toolbox(params)
          .toolbox.git.add.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetToolboxSandboxIdToolboxGitBranchesKey(
  params: Parameters<typeof client.toolbox>[0],
  options: Parameters<ReturnType<typeof client.toolbox>['toolbox']['git']['branches']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['toolbox', '/toolbox/{sandboxId}/toolbox/git/branches', params, keyArgs] as const
}

export function useGetToolboxSandboxIdToolboxGitBranches<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['git']['branches']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolbox>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['git']['branches']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.toolbox>['toolbox']['git']['branches']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetToolboxSandboxIdToolboxGitBranchesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['git']['branches']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.toolbox(params).toolbox.git.branches.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetToolboxSandboxIdToolboxGitBranches<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['git']['branches']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolbox>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['git']['branches']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.toolbox>['toolbox']['git']['branches']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetToolboxSandboxIdToolboxGitBranchesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['git']['branches']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.toolbox(params).toolbox.git.branches.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostToolboxSandboxIdToolboxGitBranchesKey() {
  return ['toolbox', '/toolbox/{sandboxId}/toolbox/git/branches', 'POST'] as const
}

export function usePostToolboxSandboxIdToolboxGitBranches<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['git']['branches']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolbox>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.toolbox>['toolbox']['git']['branches']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.toolbox>['toolbox']['git']['branches']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.toolbox>['toolbox']['git']['branches']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostToolboxSandboxIdToolboxGitBranchesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.toolbox>['toolbox']['git']['branches']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.toolbox>['toolbox']['git']['branches']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.toolbox>['toolbox']['git']['branches']['post']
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
              ReturnType<typeof client.toolbox>['toolbox']['git']['branches']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.toolbox>['toolbox']['git']['branches']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .toolbox(params)
          .toolbox.git.branches.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteToolboxSandboxIdToolboxGitBranchesKey() {
  return ['toolbox', '/toolbox/{sandboxId}/toolbox/git/branches', 'DELETE'] as const
}

export function useDeleteToolboxSandboxIdToolboxGitBranches<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['git']['branches']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolbox>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.toolbox>['toolbox']['git']['branches']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.toolbox>['toolbox']['git']['branches']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.toolbox>['toolbox']['git']['branches']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteToolboxSandboxIdToolboxGitBranchesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.toolbox>['toolbox']['git']['branches']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.toolbox>['toolbox']['git']['branches']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.toolbox>['toolbox']['git']['branches']['delete']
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
              ReturnType<typeof client.toolbox>['toolbox']['git']['branches']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.toolbox>['toolbox']['git']['branches']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .toolbox(params)
          .toolbox.git.branches.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostToolboxSandboxIdToolboxGitCloneKey() {
  return ['toolbox', '/toolbox/{sandboxId}/toolbox/git/clone', 'POST'] as const
}

export function usePostToolboxSandboxIdToolboxGitClone<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['git']['clone']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolbox>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['git']['clone']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.toolbox>['toolbox']['git']['clone']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.toolbox>['toolbox']['git']['clone']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostToolboxSandboxIdToolboxGitCloneKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['git']['clone']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.toolbox>['toolbox']['git']['clone']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.toolbox>['toolbox']['git']['clone']['post']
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
              ReturnType<typeof client.toolbox>['toolbox']['git']['clone']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.toolbox>['toolbox']['git']['clone']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .toolbox(params)
          .toolbox.git.clone.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostToolboxSandboxIdToolboxGitCommitKey() {
  return ['toolbox', '/toolbox/{sandboxId}/toolbox/git/commit', 'POST'] as const
}

export function usePostToolboxSandboxIdToolboxGitCommit<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['git']['commit']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolbox>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['git']['commit']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.toolbox>['toolbox']['git']['commit']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.toolbox>['toolbox']['git']['commit']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostToolboxSandboxIdToolboxGitCommitKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['git']['commit']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.toolbox>['toolbox']['git']['commit']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.toolbox>['toolbox']['git']['commit']['post']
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
              ReturnType<typeof client.toolbox>['toolbox']['git']['commit']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.toolbox>['toolbox']['git']['commit']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .toolbox(params)
          .toolbox.git.commit.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetToolboxSandboxIdToolboxGitHistoryKey(
  params: Parameters<typeof client.toolbox>[0],
  options: Parameters<ReturnType<typeof client.toolbox>['toolbox']['git']['history']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['toolbox', '/toolbox/{sandboxId}/toolbox/git/history', params, keyArgs] as const
}

export function useGetToolboxSandboxIdToolboxGitHistory<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['git']['history']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolbox>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['git']['history']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.toolbox>['toolbox']['git']['history']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetToolboxSandboxIdToolboxGitHistoryKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['git']['history']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.toolbox(params).toolbox.git.history.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetToolboxSandboxIdToolboxGitHistory<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['git']['history']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolbox>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['git']['history']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.toolbox>['toolbox']['git']['history']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetToolboxSandboxIdToolboxGitHistoryKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['git']['history']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.toolbox(params).toolbox.git.history.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostToolboxSandboxIdToolboxGitPullKey() {
  return ['toolbox', '/toolbox/{sandboxId}/toolbox/git/pull', 'POST'] as const
}

export function usePostToolboxSandboxIdToolboxGitPull<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['git']['pull']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolbox>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['git']['pull']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.toolbox>['toolbox']['git']['pull']['post']>[0]
        options?: Parameters<ReturnType<typeof client.toolbox>['toolbox']['git']['pull']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostToolboxSandboxIdToolboxGitPullKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['git']['pull']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.toolbox>['toolbox']['git']['pull']['post']>[0]
        options?: Parameters<ReturnType<typeof client.toolbox>['toolbox']['git']['pull']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.toolbox>['toolbox']['git']['pull']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.toolbox>['toolbox']['git']['pull']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .toolbox(params)
          .toolbox.git.pull.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostToolboxSandboxIdToolboxGitPushKey() {
  return ['toolbox', '/toolbox/{sandboxId}/toolbox/git/push', 'POST'] as const
}

export function usePostToolboxSandboxIdToolboxGitPush<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['git']['push']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolbox>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['git']['push']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.toolbox>['toolbox']['git']['push']['post']>[0]
        options?: Parameters<ReturnType<typeof client.toolbox>['toolbox']['git']['push']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostToolboxSandboxIdToolboxGitPushKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['git']['push']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.toolbox>['toolbox']['git']['push']['post']>[0]
        options?: Parameters<ReturnType<typeof client.toolbox>['toolbox']['git']['push']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.toolbox>['toolbox']['git']['push']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.toolbox>['toolbox']['git']['push']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .toolbox(params)
          .toolbox.git.push.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostToolboxSandboxIdToolboxGitCheckoutKey() {
  return ['toolbox', '/toolbox/{sandboxId}/toolbox/git/checkout', 'POST'] as const
}

export function usePostToolboxSandboxIdToolboxGitCheckout<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['git']['checkout']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolbox>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.toolbox>['toolbox']['git']['checkout']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.toolbox>['toolbox']['git']['checkout']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.toolbox>['toolbox']['git']['checkout']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostToolboxSandboxIdToolboxGitCheckoutKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.toolbox>['toolbox']['git']['checkout']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.toolbox>['toolbox']['git']['checkout']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.toolbox>['toolbox']['git']['checkout']['post']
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
              ReturnType<typeof client.toolbox>['toolbox']['git']['checkout']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.toolbox>['toolbox']['git']['checkout']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .toolbox(params)
          .toolbox.git.checkout.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetToolboxSandboxIdToolboxGitStatusKey(
  params: Parameters<typeof client.toolbox>[0],
  options: Parameters<ReturnType<typeof client.toolbox>['toolbox']['git']['status']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['toolbox', '/toolbox/{sandboxId}/toolbox/git/status', params, keyArgs] as const
}

export function useGetToolboxSandboxIdToolboxGitStatus<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['git']['status']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolbox>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['git']['status']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.toolbox>['toolbox']['git']['status']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetToolboxSandboxIdToolboxGitStatusKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['git']['status']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.toolbox(params).toolbox.git.status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetToolboxSandboxIdToolboxGitStatus<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['git']['status']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolbox>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['git']['status']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.toolbox>['toolbox']['git']['status']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetToolboxSandboxIdToolboxGitStatusKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['git']['status']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.toolbox(params).toolbox.git.status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostToolboxSandboxIdToolboxProcessExecuteKey() {
  return ['toolbox', '/toolbox/{sandboxId}/toolbox/process/execute', 'POST'] as const
}

export function usePostToolboxSandboxIdToolboxProcessExecute<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['execute']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolbox>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['execute']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.toolbox>['toolbox']['process']['execute']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.toolbox>['toolbox']['process']['execute']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostToolboxSandboxIdToolboxProcessExecuteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['execute']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.toolbox>['toolbox']['process']['execute']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.toolbox>['toolbox']['process']['execute']['post']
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
              ReturnType<typeof client.toolbox>['toolbox']['process']['execute']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.toolbox>['toolbox']['process']['execute']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .toolbox(params)
          .toolbox.process.execute.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetToolboxSandboxIdToolboxProcessSessionKey(
  params: Parameters<typeof client.toolbox>[0],
) {
  return ['toolbox', '/toolbox/{sandboxId}/toolbox/process/session', params] as const
}

export function useGetToolboxSandboxIdToolboxProcessSession<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['session']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolbox>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['session']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.toolbox>['toolbox']['process']['session']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetToolboxSandboxIdToolboxProcessSessionKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['session']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .toolbox(params)
          .toolbox.process.session.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetToolboxSandboxIdToolboxProcessSession<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['session']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolbox>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['session']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.toolbox>['toolbox']['process']['session']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetToolboxSandboxIdToolboxProcessSessionKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['session']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .toolbox(params)
          .toolbox.process.session.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostToolboxSandboxIdToolboxProcessSessionKey() {
  return ['toolbox', '/toolbox/{sandboxId}/toolbox/process/session', 'POST'] as const
}

export function usePostToolboxSandboxIdToolboxProcessSession<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['session']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolbox>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['session']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.toolbox>['toolbox']['process']['session']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.toolbox>['toolbox']['process']['session']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostToolboxSandboxIdToolboxProcessSessionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['session']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.toolbox>['toolbox']['process']['session']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.toolbox>['toolbox']['process']['session']['post']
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
              ReturnType<typeof client.toolbox>['toolbox']['process']['session']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.toolbox>['toolbox']['process']['session']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .toolbox(params)
          .toolbox.process.session.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetToolboxSandboxIdToolboxProcessSessionSessionIdKey(
  params: Parameters<typeof client.toolbox>[0],
  params2: Parameters<ReturnType<typeof client.toolbox>['toolbox']['process']['session']>[0],
) {
  return [
    'toolbox',
    '/toolbox/{sandboxId}/toolbox/process/session/{sessionId}',
    params,
    params2,
  ] as const
}

export function useGetToolboxSandboxIdToolboxProcessSessionSessionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['session']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolbox>[0],
  params2: Parameters<ReturnType<typeof client.toolbox>['toolbox']['process']['session']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['session']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['session']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetToolboxSandboxIdToolboxProcessSessionSessionIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['session']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .toolbox(params)
          .toolbox.process.session(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetToolboxSandboxIdToolboxProcessSessionSessionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['session']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolbox>[0],
  params2: Parameters<ReturnType<typeof client.toolbox>['toolbox']['process']['session']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['session']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['session']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetToolboxSandboxIdToolboxProcessSessionSessionIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['session']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .toolbox(params)
          .toolbox.process.session(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteToolboxSandboxIdToolboxProcessSessionSessionIdKey() {
  return ['toolbox', '/toolbox/{sandboxId}/toolbox/process/session/{sessionId}', 'DELETE'] as const
}

export function useDeleteToolboxSandboxIdToolboxProcessSessionSessionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['session']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolbox>[0],
  params2: Parameters<ReturnType<typeof client.toolbox>['toolbox']['process']['session']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['session']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['session']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['session']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteToolboxSandboxIdToolboxProcessSessionSessionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['session']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['session']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['session']>['delete']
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
                ReturnType<typeof client.toolbox>['toolbox']['process']['session']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.toolbox>['toolbox']['process']['session']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .toolbox(params)
          .toolbox.process.session(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostToolboxSandboxIdToolboxProcessSessionSessionIdExecKey() {
  return [
    'toolbox',
    '/toolbox/{sandboxId}/toolbox/process/session/{sessionId}/exec',
    'POST',
  ] as const
}

export function usePostToolboxSandboxIdToolboxProcessSessionSessionIdExec<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.toolbox>['toolbox']['process']['session']
        >['exec']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolbox>[0],
  params2: Parameters<ReturnType<typeof client.toolbox>['toolbox']['process']['session']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.toolbox>['toolbox']['process']['session']
            >['exec']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.toolbox>['toolbox']['process']['session']
          >['exec']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.toolbox>['toolbox']['process']['session']
          >['exec']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostToolboxSandboxIdToolboxProcessSessionSessionIdExecKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.toolbox>['toolbox']['process']['session']
            >['exec']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.toolbox>['toolbox']['process']['session']
          >['exec']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.toolbox>['toolbox']['process']['session']
          >['exec']['post']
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
                ReturnType<typeof client.toolbox>['toolbox']['process']['session']
              >['exec']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.toolbox>['toolbox']['process']['session']
              >['exec']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .toolbox(params)
          .toolbox.process.session(params2)
          .exec.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetToolboxSandboxIdToolboxProcessSessionSessionIdCommandCommandIdKey(
  params: Parameters<typeof client.toolbox>[0],
  params2: Parameters<ReturnType<typeof client.toolbox>['toolbox']['process']['session']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['session']>['command']
  >[0],
) {
  return [
    'toolbox',
    '/toolbox/{sandboxId}/toolbox/process/session/{sessionId}/command/{commandId}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetToolboxSandboxIdToolboxProcessSessionSessionIdCommandCommandId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['session']>['command']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolbox>[0],
  params2: Parameters<ReturnType<typeof client.toolbox>['toolbox']['process']['session']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['session']>['command']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.toolbox>['toolbox']['process']['session']
              >['command']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['session']>['command']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetToolboxSandboxIdToolboxProcessSessionSessionIdCommandCommandIdKey(
            params,
            params2,
            params3,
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
                ReturnType<typeof client.toolbox>['toolbox']['process']['session']
              >['command']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .toolbox(params)
          .toolbox.process.session(params2)
          .command(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetToolboxSandboxIdToolboxProcessSessionSessionIdCommandCommandId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['session']>['command']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolbox>[0],
  params2: Parameters<ReturnType<typeof client.toolbox>['toolbox']['process']['session']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['session']>['command']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.toolbox>['toolbox']['process']['session']
              >['command']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['session']>['command']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetToolboxSandboxIdToolboxProcessSessionSessionIdCommandCommandIdKey(
            params,
            params2,
            params3,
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
                ReturnType<typeof client.toolbox>['toolbox']['process']['session']
              >['command']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .toolbox(params)
          .toolbox.process.session(params2)
          .command(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetToolboxSandboxIdToolboxProcessSessionSessionIdCommandCommandIdLogsKey(
  params: Parameters<typeof client.toolbox>[0],
  params2: Parameters<ReturnType<typeof client.toolbox>['toolbox']['process']['session']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['session']>['command']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['session']>['command']
    >['logs']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'toolbox',
    '/toolbox/{sandboxId}/toolbox/process/session/{sessionId}/command/{commandId}/logs',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function useGetToolboxSandboxIdToolboxProcessSessionSessionIdCommandCommandIdLogs<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['session']>['command']
        >['logs']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolbox>[0],
  params2: Parameters<ReturnType<typeof client.toolbox>['toolbox']['process']['session']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['session']>['command']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.toolbox>['toolbox']['process']['session']
              >['command']
            >['logs']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['session']>['command']
      >['logs']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetToolboxSandboxIdToolboxProcessSessionSessionIdCommandCommandIdLogsKey(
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
              ReturnType<
                ReturnType<typeof client.toolbox>['toolbox']['process']['session']
              >['command']
            >['logs']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .toolbox(params)
          .toolbox.process.session(params2)
          .command(params3)
          .logs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetToolboxSandboxIdToolboxProcessSessionSessionIdCommandCommandIdLogs<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['session']>['command']
        >['logs']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolbox>[0],
  params2: Parameters<ReturnType<typeof client.toolbox>['toolbox']['process']['session']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['session']>['command']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.toolbox>['toolbox']['process']['session']
              >['command']
            >['logs']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['session']>['command']
      >['logs']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetToolboxSandboxIdToolboxProcessSessionSessionIdCommandCommandIdLogsKey(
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
              ReturnType<
                ReturnType<typeof client.toolbox>['toolbox']['process']['session']
              >['command']
            >['logs']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .toolbox(params)
          .toolbox.process.session(params2)
          .command(params3)
          .logs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetToolboxSandboxIdToolboxProcessPtyKey(
  params: Parameters<typeof client.toolbox>[0],
) {
  return ['toolbox', '/toolbox/{sandboxId}/toolbox/process/pty', params] as const
}

export function useGetToolboxSandboxIdToolboxProcessPty<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['pty']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolbox>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['pty']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.toolbox>['toolbox']['process']['pty']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetToolboxSandboxIdToolboxProcessPtyKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['pty']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.toolbox(params).toolbox.process.pty.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetToolboxSandboxIdToolboxProcessPty<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['pty']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolbox>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['pty']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.toolbox>['toolbox']['process']['pty']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetToolboxSandboxIdToolboxProcessPtyKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['pty']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.toolbox(params).toolbox.process.pty.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostToolboxSandboxIdToolboxProcessPtyKey() {
  return ['toolbox', '/toolbox/{sandboxId}/toolbox/process/pty', 'POST'] as const
}

export function usePostToolboxSandboxIdToolboxProcessPty<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['pty']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolbox>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['pty']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.toolbox>['toolbox']['process']['pty']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.toolbox>['toolbox']['process']['pty']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostToolboxSandboxIdToolboxProcessPtyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['pty']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.toolbox>['toolbox']['process']['pty']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.toolbox>['toolbox']['process']['pty']['post']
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
              ReturnType<typeof client.toolbox>['toolbox']['process']['pty']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.toolbox>['toolbox']['process']['pty']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .toolbox(params)
          .toolbox.process.pty.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetToolboxSandboxIdToolboxProcessPtySessionIdKey(
  params: Parameters<typeof client.toolbox>[0],
  params2: Parameters<ReturnType<typeof client.toolbox>['toolbox']['process']['pty']>[0],
) {
  return [
    'toolbox',
    '/toolbox/{sandboxId}/toolbox/process/pty/{sessionId}',
    params,
    params2,
  ] as const
}

export function useGetToolboxSandboxIdToolboxProcessPtySessionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['pty']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolbox>[0],
  params2: Parameters<ReturnType<typeof client.toolbox>['toolbox']['process']['pty']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['pty']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['pty']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetToolboxSandboxIdToolboxProcessPtySessionIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['pty']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .toolbox(params)
          .toolbox.process.pty(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetToolboxSandboxIdToolboxProcessPtySessionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['pty']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolbox>[0],
  params2: Parameters<ReturnType<typeof client.toolbox>['toolbox']['process']['pty']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['pty']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['pty']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetToolboxSandboxIdToolboxProcessPtySessionIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['pty']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .toolbox(params)
          .toolbox.process.pty(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteToolboxSandboxIdToolboxProcessPtySessionIdKey() {
  return ['toolbox', '/toolbox/{sandboxId}/toolbox/process/pty/{sessionId}', 'DELETE'] as const
}

export function useDeleteToolboxSandboxIdToolboxProcessPtySessionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['pty']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolbox>[0],
  params2: Parameters<ReturnType<typeof client.toolbox>['toolbox']['process']['pty']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['pty']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['pty']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['pty']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteToolboxSandboxIdToolboxProcessPtySessionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['pty']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['pty']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['pty']>['delete']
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
              ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['pty']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['pty']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .toolbox(params)
          .toolbox.process.pty(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostToolboxSandboxIdToolboxProcessPtySessionIdResizeKey() {
  return ['toolbox', '/toolbox/{sandboxId}/toolbox/process/pty/{sessionId}/resize', 'POST'] as const
}

export function usePostToolboxSandboxIdToolboxProcessPtySessionIdResize<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['pty']>['resize']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolbox>[0],
  params2: Parameters<ReturnType<typeof client.toolbox>['toolbox']['process']['pty']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.toolbox>['toolbox']['process']['pty']
            >['resize']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.toolbox>['toolbox']['process']['pty']
          >['resize']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.toolbox>['toolbox']['process']['pty']
          >['resize']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostToolboxSandboxIdToolboxProcessPtySessionIdResizeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.toolbox>['toolbox']['process']['pty']
            >['resize']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.toolbox>['toolbox']['process']['pty']
          >['resize']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.toolbox>['toolbox']['process']['pty']
          >['resize']['post']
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
                ReturnType<typeof client.toolbox>['toolbox']['process']['pty']
              >['resize']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.toolbox>['toolbox']['process']['pty']
              >['resize']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .toolbox(params)
          .toolbox.process.pty(params2)
          .resize.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostToolboxSandboxIdToolboxLspCompletionsKey() {
  return ['toolbox', '/toolbox/{sandboxId}/toolbox/lsp/completions', 'POST'] as const
}

export function usePostToolboxSandboxIdToolboxLspCompletions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['lsp']['completions']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolbox>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.toolbox>['toolbox']['lsp']['completions']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.toolbox>['toolbox']['lsp']['completions']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.toolbox>['toolbox']['lsp']['completions']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostToolboxSandboxIdToolboxLspCompletionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.toolbox>['toolbox']['lsp']['completions']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.toolbox>['toolbox']['lsp']['completions']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.toolbox>['toolbox']['lsp']['completions']['post']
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
              ReturnType<typeof client.toolbox>['toolbox']['lsp']['completions']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.toolbox>['toolbox']['lsp']['completions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .toolbox(params)
          .toolbox.lsp.completions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostToolboxSandboxIdToolboxLspDidCloseKey() {
  return ['toolbox', '/toolbox/{sandboxId}/toolbox/lsp/did-close', 'POST'] as const
}

export function usePostToolboxSandboxIdToolboxLspDidClose<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['lsp']['did-close']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolbox>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.toolbox>['toolbox']['lsp']['did-close']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.toolbox>['toolbox']['lsp']['did-close']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.toolbox>['toolbox']['lsp']['did-close']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostToolboxSandboxIdToolboxLspDidCloseKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.toolbox>['toolbox']['lsp']['did-close']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.toolbox>['toolbox']['lsp']['did-close']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.toolbox>['toolbox']['lsp']['did-close']['post']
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
              ReturnType<typeof client.toolbox>['toolbox']['lsp']['did-close']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.toolbox>['toolbox']['lsp']['did-close']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .toolbox(params)
          .toolbox.lsp['did-close'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostToolboxSandboxIdToolboxLspDidOpenKey() {
  return ['toolbox', '/toolbox/{sandboxId}/toolbox/lsp/did-open', 'POST'] as const
}

export function usePostToolboxSandboxIdToolboxLspDidOpen<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['lsp']['did-open']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolbox>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.toolbox>['toolbox']['lsp']['did-open']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.toolbox>['toolbox']['lsp']['did-open']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.toolbox>['toolbox']['lsp']['did-open']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostToolboxSandboxIdToolboxLspDidOpenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.toolbox>['toolbox']['lsp']['did-open']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.toolbox>['toolbox']['lsp']['did-open']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.toolbox>['toolbox']['lsp']['did-open']['post']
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
              ReturnType<typeof client.toolbox>['toolbox']['lsp']['did-open']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.toolbox>['toolbox']['lsp']['did-open']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .toolbox(params)
          .toolbox.lsp['did-open'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetToolboxSandboxIdToolboxLspDocumentSymbolsKey(
  params: Parameters<typeof client.toolbox>[0],
  options: Parameters<
    ReturnType<typeof client.toolbox>['toolbox']['lsp']['document-symbols']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['toolbox', '/toolbox/{sandboxId}/toolbox/lsp/document-symbols', params, keyArgs] as const
}

export function useGetToolboxSandboxIdToolboxLspDocumentSymbols<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['lsp']['document-symbols']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolbox>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.toolbox>['toolbox']['lsp']['document-symbols']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.toolbox>['toolbox']['lsp']['document-symbols']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetToolboxSandboxIdToolboxLspDocumentSymbolsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.toolbox>['toolbox']['lsp']['document-symbols']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .toolbox(params)
          .toolbox.lsp['document-symbols'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetToolboxSandboxIdToolboxLspDocumentSymbols<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['lsp']['document-symbols']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolbox>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.toolbox>['toolbox']['lsp']['document-symbols']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.toolbox>['toolbox']['lsp']['document-symbols']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetToolboxSandboxIdToolboxLspDocumentSymbolsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.toolbox>['toolbox']['lsp']['document-symbols']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .toolbox(params)
          .toolbox.lsp['document-symbols'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostToolboxSandboxIdToolboxLspStartKey() {
  return ['toolbox', '/toolbox/{sandboxId}/toolbox/lsp/start', 'POST'] as const
}

export function usePostToolboxSandboxIdToolboxLspStart<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['lsp']['start']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolbox>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['lsp']['start']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.toolbox>['toolbox']['lsp']['start']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.toolbox>['toolbox']['lsp']['start']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostToolboxSandboxIdToolboxLspStartKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['lsp']['start']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.toolbox>['toolbox']['lsp']['start']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.toolbox>['toolbox']['lsp']['start']['post']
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
              ReturnType<typeof client.toolbox>['toolbox']['lsp']['start']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.toolbox>['toolbox']['lsp']['start']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .toolbox(params)
          .toolbox.lsp.start.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostToolboxSandboxIdToolboxLspStopKey() {
  return ['toolbox', '/toolbox/{sandboxId}/toolbox/lsp/stop', 'POST'] as const
}

export function usePostToolboxSandboxIdToolboxLspStop<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['lsp']['stop']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolbox>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['lsp']['stop']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.toolbox>['toolbox']['lsp']['stop']['post']>[0]
        options?: Parameters<ReturnType<typeof client.toolbox>['toolbox']['lsp']['stop']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostToolboxSandboxIdToolboxLspStopKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['lsp']['stop']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.toolbox>['toolbox']['lsp']['stop']['post']>[0]
        options?: Parameters<ReturnType<typeof client.toolbox>['toolbox']['lsp']['stop']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.toolbox>['toolbox']['lsp']['stop']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.toolbox>['toolbox']['lsp']['stop']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .toolbox(params)
          .toolbox.lsp.stop.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetToolboxSandboxIdToolboxLspWorkspaceSymbolsKey(
  params: Parameters<typeof client.toolbox>[0],
  options: Parameters<
    ReturnType<typeof client.toolbox>['toolbox']['lsp']['workspace-symbols']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['toolbox', '/toolbox/{sandboxId}/toolbox/lsp/workspace-symbols', params, keyArgs] as const
}

export function useGetToolboxSandboxIdToolboxLspWorkspaceSymbols<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['lsp']['workspace-symbols']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolbox>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.toolbox>['toolbox']['lsp']['workspace-symbols']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.toolbox>['toolbox']['lsp']['workspace-symbols']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetToolboxSandboxIdToolboxLspWorkspaceSymbolsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.toolbox>['toolbox']['lsp']['workspace-symbols']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .toolbox(params)
          .toolbox.lsp['workspace-symbols'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetToolboxSandboxIdToolboxLspWorkspaceSymbols<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['lsp']['workspace-symbols']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolbox>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.toolbox>['toolbox']['lsp']['workspace-symbols']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.toolbox>['toolbox']['lsp']['workspace-symbols']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetToolboxSandboxIdToolboxLspWorkspaceSymbolsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.toolbox>['toolbox']['lsp']['workspace-symbols']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .toolbox(params)
          .toolbox.lsp['workspace-symbols'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostToolboxSandboxIdToolboxComputeruseStartKey() {
  return ['toolbox', '/toolbox/{sandboxId}/toolbox/computeruse/start', 'POST'] as const
}

export function usePostToolboxSandboxIdToolboxComputeruseStart<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['computeruse']['start']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolbox>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.toolbox>['toolbox']['computeruse']['start']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.toolbox>['toolbox']['computeruse']['start']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.toolbox>['toolbox']['computeruse']['start']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostToolboxSandboxIdToolboxComputeruseStartKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.toolbox>['toolbox']['computeruse']['start']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.toolbox>['toolbox']['computeruse']['start']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.toolbox>['toolbox']['computeruse']['start']['post']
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
              ReturnType<typeof client.toolbox>['toolbox']['computeruse']['start']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.toolbox>['toolbox']['computeruse']['start']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .toolbox(params)
          .toolbox.computeruse.start.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostToolboxSandboxIdToolboxComputeruseStopKey() {
  return ['toolbox', '/toolbox/{sandboxId}/toolbox/computeruse/stop', 'POST'] as const
}

export function usePostToolboxSandboxIdToolboxComputeruseStop<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['computeruse']['stop']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolbox>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.toolbox>['toolbox']['computeruse']['stop']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.toolbox>['toolbox']['computeruse']['stop']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.toolbox>['toolbox']['computeruse']['stop']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostToolboxSandboxIdToolboxComputeruseStopKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.toolbox>['toolbox']['computeruse']['stop']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.toolbox>['toolbox']['computeruse']['stop']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.toolbox>['toolbox']['computeruse']['stop']['post']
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
              ReturnType<typeof client.toolbox>['toolbox']['computeruse']['stop']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.toolbox>['toolbox']['computeruse']['stop']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .toolbox(params)
          .toolbox.computeruse.stop.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetToolboxSandboxIdToolboxComputeruseStatusKey(
  params: Parameters<typeof client.toolbox>[0],
) {
  return ['toolbox', '/toolbox/{sandboxId}/toolbox/computeruse/status', params] as const
}

export function useGetToolboxSandboxIdToolboxComputeruseStatus<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['computeruse']['status']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolbox>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.toolbox>['toolbox']['computeruse']['status']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.toolbox>['toolbox']['computeruse']['status']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetToolboxSandboxIdToolboxComputeruseStatusKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.toolbox>['toolbox']['computeruse']['status']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .toolbox(params)
          .toolbox.computeruse.status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetToolboxSandboxIdToolboxComputeruseStatus<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['computeruse']['status']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolbox>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.toolbox>['toolbox']['computeruse']['status']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.toolbox>['toolbox']['computeruse']['status']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetToolboxSandboxIdToolboxComputeruseStatusKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.toolbox>['toolbox']['computeruse']['status']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .toolbox(params)
          .toolbox.computeruse.status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetToolboxSandboxIdToolboxComputeruseProcessProcessNameStatusKey(
  params: Parameters<typeof client.toolbox>[0],
  params2: Parameters<ReturnType<typeof client.toolbox>['toolbox']['computeruse']['process']>[0],
) {
  return [
    'toolbox',
    '/toolbox/{sandboxId}/toolbox/computeruse/process/{processName}/status',
    params,
    params2,
  ] as const
}

export function useGetToolboxSandboxIdToolboxComputeruseProcessProcessNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.toolbox>['toolbox']['computeruse']['process']
        >['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolbox>[0],
  params2: Parameters<ReturnType<typeof client.toolbox>['toolbox']['computeruse']['process']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.toolbox>['toolbox']['computeruse']['process']
            >['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.toolbox>['toolbox']['computeruse']['process']
      >['status']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetToolboxSandboxIdToolboxComputeruseProcessProcessNameStatusKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.toolbox>['toolbox']['computeruse']['process']
            >['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .toolbox(params)
          .toolbox.computeruse.process(params2)
          .status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetToolboxSandboxIdToolboxComputeruseProcessProcessNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.toolbox>['toolbox']['computeruse']['process']
        >['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolbox>[0],
  params2: Parameters<ReturnType<typeof client.toolbox>['toolbox']['computeruse']['process']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.toolbox>['toolbox']['computeruse']['process']
            >['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.toolbox>['toolbox']['computeruse']['process']
      >['status']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetToolboxSandboxIdToolboxComputeruseProcessProcessNameStatusKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.toolbox>['toolbox']['computeruse']['process']
            >['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .toolbox(params)
          .toolbox.computeruse.process(params2)
          .status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostToolboxSandboxIdToolboxComputeruseProcessProcessNameRestartKey() {
  return [
    'toolbox',
    '/toolbox/{sandboxId}/toolbox/computeruse/process/{processName}/restart',
    'POST',
  ] as const
}

export function usePostToolboxSandboxIdToolboxComputeruseProcessProcessNameRestart<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.toolbox>['toolbox']['computeruse']['process']
        >['restart']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolbox>[0],
  params2: Parameters<ReturnType<typeof client.toolbox>['toolbox']['computeruse']['process']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.toolbox>['toolbox']['computeruse']['process']
            >['restart']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<typeof client.toolbox>['toolbox']['computeruse']['process']
          >['restart']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.toolbox>['toolbox']['computeruse']['process']
          >['restart']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostToolboxSandboxIdToolboxComputeruseProcessProcessNameRestartKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.toolbox>['toolbox']['computeruse']['process']
            >['restart']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<typeof client.toolbox>['toolbox']['computeruse']['process']
          >['restart']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.toolbox>['toolbox']['computeruse']['process']
          >['restart']['post']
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
                ReturnType<typeof client.toolbox>['toolbox']['computeruse']['process']
              >['restart']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.toolbox>['toolbox']['computeruse']['process']
              >['restart']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .toolbox(params)
          .toolbox.computeruse.process(params2)
          .restart.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetToolboxSandboxIdToolboxComputeruseProcessProcessNameLogsKey(
  params: Parameters<typeof client.toolbox>[0],
  params2: Parameters<ReturnType<typeof client.toolbox>['toolbox']['computeruse']['process']>[0],
) {
  return [
    'toolbox',
    '/toolbox/{sandboxId}/toolbox/computeruse/process/{processName}/logs',
    params,
    params2,
  ] as const
}

export function useGetToolboxSandboxIdToolboxComputeruseProcessProcessNameLogs<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.toolbox>['toolbox']['computeruse']['process']
        >['logs']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolbox>[0],
  params2: Parameters<ReturnType<typeof client.toolbox>['toolbox']['computeruse']['process']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.toolbox>['toolbox']['computeruse']['process']
            >['logs']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.toolbox>['toolbox']['computeruse']['process']
      >['logs']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetToolboxSandboxIdToolboxComputeruseProcessProcessNameLogsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.toolbox>['toolbox']['computeruse']['process']
            >['logs']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .toolbox(params)
          .toolbox.computeruse.process(params2)
          .logs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetToolboxSandboxIdToolboxComputeruseProcessProcessNameLogs<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.toolbox>['toolbox']['computeruse']['process']
        >['logs']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolbox>[0],
  params2: Parameters<ReturnType<typeof client.toolbox>['toolbox']['computeruse']['process']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.toolbox>['toolbox']['computeruse']['process']
            >['logs']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.toolbox>['toolbox']['computeruse']['process']
      >['logs']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetToolboxSandboxIdToolboxComputeruseProcessProcessNameLogsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.toolbox>['toolbox']['computeruse']['process']
            >['logs']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .toolbox(params)
          .toolbox.computeruse.process(params2)
          .logs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetToolboxSandboxIdToolboxComputeruseProcessProcessNameErrorsKey(
  params: Parameters<typeof client.toolbox>[0],
  params2: Parameters<ReturnType<typeof client.toolbox>['toolbox']['computeruse']['process']>[0],
) {
  return [
    'toolbox',
    '/toolbox/{sandboxId}/toolbox/computeruse/process/{processName}/errors',
    params,
    params2,
  ] as const
}

export function useGetToolboxSandboxIdToolboxComputeruseProcessProcessNameErrors<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.toolbox>['toolbox']['computeruse']['process']
        >['errors']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolbox>[0],
  params2: Parameters<ReturnType<typeof client.toolbox>['toolbox']['computeruse']['process']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.toolbox>['toolbox']['computeruse']['process']
            >['errors']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.toolbox>['toolbox']['computeruse']['process']
      >['errors']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetToolboxSandboxIdToolboxComputeruseProcessProcessNameErrorsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.toolbox>['toolbox']['computeruse']['process']
            >['errors']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .toolbox(params)
          .toolbox.computeruse.process(params2)
          .errors.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetToolboxSandboxIdToolboxComputeruseProcessProcessNameErrors<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.toolbox>['toolbox']['computeruse']['process']
        >['errors']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolbox>[0],
  params2: Parameters<ReturnType<typeof client.toolbox>['toolbox']['computeruse']['process']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.toolbox>['toolbox']['computeruse']['process']
            >['errors']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.toolbox>['toolbox']['computeruse']['process']
      >['errors']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetToolboxSandboxIdToolboxComputeruseProcessProcessNameErrorsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.toolbox>['toolbox']['computeruse']['process']
            >['errors']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .toolbox(params)
          .toolbox.computeruse.process(params2)
          .errors.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetToolboxSandboxIdToolboxComputeruseMousePositionKey(
  params: Parameters<typeof client.toolbox>[0],
) {
  return ['toolbox', '/toolbox/{sandboxId}/toolbox/computeruse/mouse/position', params] as const
}

export function useGetToolboxSandboxIdToolboxComputeruseMousePosition<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.toolbox>['toolbox']['computeruse']['mouse']['position']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolbox>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.toolbox>['toolbox']['computeruse']['mouse']['position']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.toolbox>['toolbox']['computeruse']['mouse']['position']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetToolboxSandboxIdToolboxComputeruseMousePositionKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.toolbox>['toolbox']['computeruse']['mouse']['position']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .toolbox(params)
          .toolbox.computeruse.mouse.position.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetToolboxSandboxIdToolboxComputeruseMousePosition<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.toolbox>['toolbox']['computeruse']['mouse']['position']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolbox>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.toolbox>['toolbox']['computeruse']['mouse']['position']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.toolbox>['toolbox']['computeruse']['mouse']['position']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetToolboxSandboxIdToolboxComputeruseMousePositionKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.toolbox>['toolbox']['computeruse']['mouse']['position']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .toolbox(params)
          .toolbox.computeruse.mouse.position.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostToolboxSandboxIdToolboxComputeruseMouseMoveKey() {
  return ['toolbox', '/toolbox/{sandboxId}/toolbox/computeruse/mouse/move', 'POST'] as const
}

export function usePostToolboxSandboxIdToolboxComputeruseMouseMove<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.toolbox>['toolbox']['computeruse']['mouse']['move']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolbox>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.toolbox>['toolbox']['computeruse']['mouse']['move']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.toolbox>['toolbox']['computeruse']['mouse']['move']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.toolbox>['toolbox']['computeruse']['mouse']['move']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostToolboxSandboxIdToolboxComputeruseMouseMoveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.toolbox>['toolbox']['computeruse']['mouse']['move']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.toolbox>['toolbox']['computeruse']['mouse']['move']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.toolbox>['toolbox']['computeruse']['mouse']['move']['post']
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
              ReturnType<typeof client.toolbox>['toolbox']['computeruse']['mouse']['move']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.toolbox>['toolbox']['computeruse']['mouse']['move']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .toolbox(params)
          .toolbox.computeruse.mouse.move.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostToolboxSandboxIdToolboxComputeruseMouseClickKey() {
  return ['toolbox', '/toolbox/{sandboxId}/toolbox/computeruse/mouse/click', 'POST'] as const
}

export function usePostToolboxSandboxIdToolboxComputeruseMouseClick<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.toolbox>['toolbox']['computeruse']['mouse']['click']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolbox>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.toolbox>['toolbox']['computeruse']['mouse']['click']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.toolbox>['toolbox']['computeruse']['mouse']['click']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.toolbox>['toolbox']['computeruse']['mouse']['click']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostToolboxSandboxIdToolboxComputeruseMouseClickKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.toolbox>['toolbox']['computeruse']['mouse']['click']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.toolbox>['toolbox']['computeruse']['mouse']['click']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.toolbox>['toolbox']['computeruse']['mouse']['click']['post']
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
              ReturnType<typeof client.toolbox>['toolbox']['computeruse']['mouse']['click']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.toolbox>['toolbox']['computeruse']['mouse']['click']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .toolbox(params)
          .toolbox.computeruse.mouse.click.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostToolboxSandboxIdToolboxComputeruseMouseDragKey() {
  return ['toolbox', '/toolbox/{sandboxId}/toolbox/computeruse/mouse/drag', 'POST'] as const
}

export function usePostToolboxSandboxIdToolboxComputeruseMouseDrag<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.toolbox>['toolbox']['computeruse']['mouse']['drag']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolbox>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.toolbox>['toolbox']['computeruse']['mouse']['drag']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.toolbox>['toolbox']['computeruse']['mouse']['drag']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.toolbox>['toolbox']['computeruse']['mouse']['drag']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostToolboxSandboxIdToolboxComputeruseMouseDragKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.toolbox>['toolbox']['computeruse']['mouse']['drag']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.toolbox>['toolbox']['computeruse']['mouse']['drag']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.toolbox>['toolbox']['computeruse']['mouse']['drag']['post']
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
              ReturnType<typeof client.toolbox>['toolbox']['computeruse']['mouse']['drag']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.toolbox>['toolbox']['computeruse']['mouse']['drag']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .toolbox(params)
          .toolbox.computeruse.mouse.drag.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostToolboxSandboxIdToolboxComputeruseMouseScrollKey() {
  return ['toolbox', '/toolbox/{sandboxId}/toolbox/computeruse/mouse/scroll', 'POST'] as const
}

export function usePostToolboxSandboxIdToolboxComputeruseMouseScroll<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.toolbox>['toolbox']['computeruse']['mouse']['scroll']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolbox>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.toolbox>['toolbox']['computeruse']['mouse']['scroll']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.toolbox>['toolbox']['computeruse']['mouse']['scroll']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.toolbox>['toolbox']['computeruse']['mouse']['scroll']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostToolboxSandboxIdToolboxComputeruseMouseScrollKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.toolbox>['toolbox']['computeruse']['mouse']['scroll']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.toolbox>['toolbox']['computeruse']['mouse']['scroll']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.toolbox>['toolbox']['computeruse']['mouse']['scroll']['post']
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
              ReturnType<typeof client.toolbox>['toolbox']['computeruse']['mouse']['scroll']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.toolbox>['toolbox']['computeruse']['mouse']['scroll']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .toolbox(params)
          .toolbox.computeruse.mouse.scroll.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostToolboxSandboxIdToolboxComputeruseKeyboardTypeKey() {
  return ['toolbox', '/toolbox/{sandboxId}/toolbox/computeruse/keyboard/type', 'POST'] as const
}

export function usePostToolboxSandboxIdToolboxComputeruseKeyboardType<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.toolbox>['toolbox']['computeruse']['keyboard']['type']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolbox>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.toolbox>['toolbox']['computeruse']['keyboard']['type']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.toolbox>['toolbox']['computeruse']['keyboard']['type']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.toolbox>['toolbox']['computeruse']['keyboard']['type']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostToolboxSandboxIdToolboxComputeruseKeyboardTypeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.toolbox>['toolbox']['computeruse']['keyboard']['type']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.toolbox>['toolbox']['computeruse']['keyboard']['type']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.toolbox>['toolbox']['computeruse']['keyboard']['type']['post']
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
                typeof client.toolbox
              >['toolbox']['computeruse']['keyboard']['type']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                typeof client.toolbox
              >['toolbox']['computeruse']['keyboard']['type']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .toolbox(params)
          .toolbox.computeruse.keyboard.type.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostToolboxSandboxIdToolboxComputeruseKeyboardKeyKey() {
  return ['toolbox', '/toolbox/{sandboxId}/toolbox/computeruse/keyboard/key', 'POST'] as const
}

export function usePostToolboxSandboxIdToolboxComputeruseKeyboardKey<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.toolbox>['toolbox']['computeruse']['keyboard']['key']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolbox>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.toolbox>['toolbox']['computeruse']['keyboard']['key']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.toolbox>['toolbox']['computeruse']['keyboard']['key']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.toolbox>['toolbox']['computeruse']['keyboard']['key']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostToolboxSandboxIdToolboxComputeruseKeyboardKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.toolbox>['toolbox']['computeruse']['keyboard']['key']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.toolbox>['toolbox']['computeruse']['keyboard']['key']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.toolbox>['toolbox']['computeruse']['keyboard']['key']['post']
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
              ReturnType<typeof client.toolbox>['toolbox']['computeruse']['keyboard']['key']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.toolbox>['toolbox']['computeruse']['keyboard']['key']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .toolbox(params)
          .toolbox.computeruse.keyboard.key.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostToolboxSandboxIdToolboxComputeruseKeyboardHotkeyKey() {
  return ['toolbox', '/toolbox/{sandboxId}/toolbox/computeruse/keyboard/hotkey', 'POST'] as const
}

export function usePostToolboxSandboxIdToolboxComputeruseKeyboardHotkey<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.toolbox>['toolbox']['computeruse']['keyboard']['hotkey']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolbox>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.toolbox
            >['toolbox']['computeruse']['keyboard']['hotkey']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.toolbox>['toolbox']['computeruse']['keyboard']['hotkey']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.toolbox>['toolbox']['computeruse']['keyboard']['hotkey']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostToolboxSandboxIdToolboxComputeruseKeyboardHotkeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.toolbox
            >['toolbox']['computeruse']['keyboard']['hotkey']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.toolbox>['toolbox']['computeruse']['keyboard']['hotkey']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.toolbox>['toolbox']['computeruse']['keyboard']['hotkey']['post']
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
                typeof client.toolbox
              >['toolbox']['computeruse']['keyboard']['hotkey']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                typeof client.toolbox
              >['toolbox']['computeruse']['keyboard']['hotkey']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .toolbox(params)
          .toolbox.computeruse.keyboard.hotkey.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetToolboxSandboxIdToolboxComputeruseScreenshotKey(
  params: Parameters<typeof client.toolbox>[0],
  options?: Parameters<
    ReturnType<typeof client.toolbox>['toolbox']['computeruse']['screenshot']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'toolbox',
    '/toolbox/{sandboxId}/toolbox/computeruse/screenshot',
    params,
    keyArgs,
  ] as const
}

export function useGetToolboxSandboxIdToolboxComputeruseScreenshot<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['computeruse']['screenshot']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolbox>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.toolbox>['toolbox']['computeruse']['screenshot']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.toolbox>['toolbox']['computeruse']['screenshot']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetToolboxSandboxIdToolboxComputeruseScreenshotKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.toolbox>['toolbox']['computeruse']['screenshot']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .toolbox(params)
          .toolbox.computeruse.screenshot.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetToolboxSandboxIdToolboxComputeruseScreenshot<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['computeruse']['screenshot']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolbox>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.toolbox>['toolbox']['computeruse']['screenshot']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.toolbox>['toolbox']['computeruse']['screenshot']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetToolboxSandboxIdToolboxComputeruseScreenshotKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.toolbox>['toolbox']['computeruse']['screenshot']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .toolbox(params)
          .toolbox.computeruse.screenshot.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetToolboxSandboxIdToolboxComputeruseScreenshotRegionKey(
  params: Parameters<typeof client.toolbox>[0],
  options: Parameters<
    ReturnType<typeof client.toolbox>['toolbox']['computeruse']['screenshot']['region']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'toolbox',
    '/toolbox/{sandboxId}/toolbox/computeruse/screenshot/region',
    params,
    keyArgs,
  ] as const
}

export function useGetToolboxSandboxIdToolboxComputeruseScreenshotRegion<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.toolbox>['toolbox']['computeruse']['screenshot']['region']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolbox>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.toolbox
            >['toolbox']['computeruse']['screenshot']['region']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.toolbox>['toolbox']['computeruse']['screenshot']['region']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetToolboxSandboxIdToolboxComputeruseScreenshotRegionKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.toolbox
            >['toolbox']['computeruse']['screenshot']['region']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .toolbox(params)
          .toolbox.computeruse.screenshot.region.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetToolboxSandboxIdToolboxComputeruseScreenshotRegion<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.toolbox>['toolbox']['computeruse']['screenshot']['region']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolbox>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.toolbox
            >['toolbox']['computeruse']['screenshot']['region']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.toolbox>['toolbox']['computeruse']['screenshot']['region']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetToolboxSandboxIdToolboxComputeruseScreenshotRegionKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.toolbox
            >['toolbox']['computeruse']['screenshot']['region']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .toolbox(params)
          .toolbox.computeruse.screenshot.region.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetToolboxSandboxIdToolboxComputeruseScreenshotCompressedKey(
  params: Parameters<typeof client.toolbox>[0],
  options?: Parameters<
    ReturnType<typeof client.toolbox>['toolbox']['computeruse']['screenshot']['compressed']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'toolbox',
    '/toolbox/{sandboxId}/toolbox/computeruse/screenshot/compressed',
    params,
    keyArgs,
  ] as const
}

export function useGetToolboxSandboxIdToolboxComputeruseScreenshotCompressed<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.toolbox
        >['toolbox']['computeruse']['screenshot']['compressed']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolbox>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.toolbox
            >['toolbox']['computeruse']['screenshot']['compressed']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.toolbox>['toolbox']['computeruse']['screenshot']['compressed']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetToolboxSandboxIdToolboxComputeruseScreenshotCompressedKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.toolbox
            >['toolbox']['computeruse']['screenshot']['compressed']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .toolbox(params)
          .toolbox.computeruse.screenshot.compressed.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetToolboxSandboxIdToolboxComputeruseScreenshotCompressed<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.toolbox
        >['toolbox']['computeruse']['screenshot']['compressed']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolbox>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.toolbox
            >['toolbox']['computeruse']['screenshot']['compressed']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.toolbox>['toolbox']['computeruse']['screenshot']['compressed']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetToolboxSandboxIdToolboxComputeruseScreenshotCompressedKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.toolbox
            >['toolbox']['computeruse']['screenshot']['compressed']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .toolbox(params)
          .toolbox.computeruse.screenshot.compressed.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetToolboxSandboxIdToolboxComputeruseScreenshotRegionCompressedKey(
  params: Parameters<typeof client.toolbox>[0],
  options: Parameters<
    ReturnType<
      typeof client.toolbox
    >['toolbox']['computeruse']['screenshot']['region']['compressed']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'toolbox',
    '/toolbox/{sandboxId}/toolbox/computeruse/screenshot/region/compressed',
    params,
    keyArgs,
  ] as const
}

export function useGetToolboxSandboxIdToolboxComputeruseScreenshotRegionCompressed<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.toolbox
        >['toolbox']['computeruse']['screenshot']['region']['compressed']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolbox>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.toolbox
            >['toolbox']['computeruse']['screenshot']['region']['compressed']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        typeof client.toolbox
      >['toolbox']['computeruse']['screenshot']['region']['compressed']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetToolboxSandboxIdToolboxComputeruseScreenshotRegionCompressedKey(
            params,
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
              typeof client.toolbox
            >['toolbox']['computeruse']['screenshot']['region']['compressed']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .toolbox(params)
          .toolbox.computeruse.screenshot.region.compressed.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetToolboxSandboxIdToolboxComputeruseScreenshotRegionCompressed<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.toolbox
        >['toolbox']['computeruse']['screenshot']['region']['compressed']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolbox>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.toolbox
            >['toolbox']['computeruse']['screenshot']['region']['compressed']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        typeof client.toolbox
      >['toolbox']['computeruse']['screenshot']['region']['compressed']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetToolboxSandboxIdToolboxComputeruseScreenshotRegionCompressedKey(
            params,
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
              typeof client.toolbox
            >['toolbox']['computeruse']['screenshot']['region']['compressed']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .toolbox(params)
          .toolbox.computeruse.screenshot.region.compressed.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetToolboxSandboxIdToolboxComputeruseDisplayInfoKey(
  params: Parameters<typeof client.toolbox>[0],
) {
  return ['toolbox', '/toolbox/{sandboxId}/toolbox/computeruse/display/info', params] as const
}

export function useGetToolboxSandboxIdToolboxComputeruseDisplayInfo<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.toolbox>['toolbox']['computeruse']['display']['info']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolbox>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.toolbox>['toolbox']['computeruse']['display']['info']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.toolbox>['toolbox']['computeruse']['display']['info']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetToolboxSandboxIdToolboxComputeruseDisplayInfoKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.toolbox>['toolbox']['computeruse']['display']['info']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .toolbox(params)
          .toolbox.computeruse.display.info.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetToolboxSandboxIdToolboxComputeruseDisplayInfo<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.toolbox>['toolbox']['computeruse']['display']['info']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolbox>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.toolbox>['toolbox']['computeruse']['display']['info']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.toolbox>['toolbox']['computeruse']['display']['info']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetToolboxSandboxIdToolboxComputeruseDisplayInfoKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.toolbox>['toolbox']['computeruse']['display']['info']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .toolbox(params)
          .toolbox.computeruse.display.info.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetToolboxSandboxIdToolboxComputeruseDisplayWindowsKey(
  params: Parameters<typeof client.toolbox>[0],
) {
  return ['toolbox', '/toolbox/{sandboxId}/toolbox/computeruse/display/windows', params] as const
}

export function useGetToolboxSandboxIdToolboxComputeruseDisplayWindows<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.toolbox>['toolbox']['computeruse']['display']['windows']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolbox>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.toolbox>['toolbox']['computeruse']['display']['windows']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.toolbox>['toolbox']['computeruse']['display']['windows']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetToolboxSandboxIdToolboxComputeruseDisplayWindowsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.toolbox>['toolbox']['computeruse']['display']['windows']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .toolbox(params)
          .toolbox.computeruse.display.windows.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetToolboxSandboxIdToolboxComputeruseDisplayWindows<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.toolbox>['toolbox']['computeruse']['display']['windows']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolbox>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.toolbox>['toolbox']['computeruse']['display']['windows']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.toolbox>['toolbox']['computeruse']['display']['windows']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetToolboxSandboxIdToolboxComputeruseDisplayWindowsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.toolbox>['toolbox']['computeruse']['display']['windows']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .toolbox(params)
          .toolbox.computeruse.display.windows.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSnapshotsKey(options?: Parameters<typeof client.snapshots.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['snapshots', '/snapshots', keyArgs] as const
}

export function useGetSnapshots<
  TError = Exclude<Awaited<ReturnType<typeof client.snapshots.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.snapshots.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.snapshots.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSnapshotsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.snapshots.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.snapshots.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSnapshots<
  TError = Exclude<Awaited<ReturnType<typeof client.snapshots.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.snapshots.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.snapshots.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSnapshotsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.snapshots.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.snapshots.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSnapshotsKey() {
  return ['snapshots', '/snapshots', 'POST'] as const
}

export function usePostSnapshots<
  TError = Exclude<Awaited<ReturnType<typeof client.snapshots.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.snapshots.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.snapshots.post>[0]
      options?: Parameters<typeof client.snapshots.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSnapshotsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.snapshots.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.snapshots.post>[0]
        options?: Parameters<typeof client.snapshots.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.snapshots.post>[0]
            options?: Parameters<typeof client.snapshots.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.snapshots.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSnapshotsIdKey(params: Parameters<typeof client.snapshots>[0]) {
  return ['snapshots', '/snapshots/{id}', params] as const
}

export function useGetSnapshotsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.snapshots>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.snapshots>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.snapshots>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.snapshots>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSnapshotsIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.snapshots>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.snapshots(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSnapshotsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.snapshots>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.snapshots>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.snapshots>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.snapshots>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSnapshotsIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.snapshots>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.snapshots(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteSnapshotsIdKey() {
  return ['snapshots', '/snapshots/{id}', 'DELETE'] as const
}

export function useDeleteSnapshotsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.snapshots>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.snapshots>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.snapshots>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.snapshots>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.snapshots>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSnapshotsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.snapshots>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.snapshots>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.snapshots>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.snapshots>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.snapshots>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.snapshots(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSnapshotsIdBuildLogsKey(
  params: Parameters<typeof client.snapshots>[0],
  options?: Parameters<ReturnType<typeof client.snapshots>['build-logs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['snapshots', '/snapshots/{id}/build-logs', params, keyArgs] as const
}

export function useGetSnapshotsIdBuildLogs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.snapshots>['build-logs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.snapshots>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.snapshots>['build-logs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.snapshots>['build-logs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSnapshotsIdBuildLogsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.snapshots>['build-logs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.snapshots(params)['build-logs'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSnapshotsIdBuildLogs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.snapshots>['build-logs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.snapshots>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.snapshots>['build-logs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.snapshots>['build-logs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSnapshotsIdBuildLogsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.snapshots>['build-logs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.snapshots(params)['build-logs'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSnapshotsIdBuildLogsUrlKey(params: Parameters<typeof client.snapshots>[0]) {
  return ['snapshots', '/snapshots/{id}/build-logs-url', params] as const
}

export function useGetSnapshotsIdBuildLogsUrl<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.snapshots>['build-logs-url']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.snapshots>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.snapshots>['build-logs-url']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.snapshots>['build-logs-url']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSnapshotsIdBuildLogsUrlKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.snapshots>['build-logs-url']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.snapshots(params)['build-logs-url'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSnapshotsIdBuildLogsUrl<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.snapshots>['build-logs-url']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.snapshots>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.snapshots>['build-logs-url']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.snapshots>['build-logs-url']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSnapshotsIdBuildLogsUrlKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.snapshots>['build-logs-url']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.snapshots(params)['build-logs-url'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSnapshotsIdActivateKey() {
  return ['snapshots', '/snapshots/{id}/activate', 'POST'] as const
}

export function usePostSnapshotsIdActivate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.snapshots>['activate']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.snapshots>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.snapshots>['activate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.snapshots>['activate']['post']>[0]
        options?: Parameters<ReturnType<typeof client.snapshots>['activate']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSnapshotsIdActivateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.snapshots>['activate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.snapshots>['activate']['post']>[0]
        options?: Parameters<ReturnType<typeof client.snapshots>['activate']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.snapshots>['activate']['post']>[0]
            options?: Parameters<ReturnType<typeof client.snapshots>['activate']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.snapshots(params).activate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSnapshotsIdDeactivateKey() {
  return ['snapshots', '/snapshots/{id}/deactivate', 'POST'] as const
}

export function usePostSnapshotsIdDeactivate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.snapshots>['deactivate']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.snapshots>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.snapshots>['deactivate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.snapshots>['deactivate']['post']>[0]
        options?: Parameters<ReturnType<typeof client.snapshots>['deactivate']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSnapshotsIdDeactivateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.snapshots>['deactivate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.snapshots>['deactivate']['post']>[0]
        options?: Parameters<ReturnType<typeof client.snapshots>['deactivate']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.snapshots>['deactivate']['post']>[0]
            options?: Parameters<ReturnType<typeof client.snapshots>['deactivate']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .snapshots(params)
          .deactivate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPreviewSandboxIdPublicKey(params: Parameters<typeof client.preview>[0]) {
  return ['preview', '/preview/{sandboxId}/public', params] as const
}

export function useGetPreviewSandboxIdPublic<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.preview>['public']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.preview>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.preview>['public']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.preview>['public']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPreviewSandboxIdPublicKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.preview>['public']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.preview(params).public.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPreviewSandboxIdPublic<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.preview>['public']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.preview>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.preview>['public']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.preview>['public']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPreviewSandboxIdPublicKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.preview>['public']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.preview(params).public.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPreviewSandboxIdValidateAuthTokenKey(
  params: Parameters<typeof client.preview>[0],
  params2: Parameters<ReturnType<typeof client.preview>['validate']>[0],
) {
  return ['preview', '/preview/{sandboxId}/validate/{authToken}', params, params2] as const
}

export function useGetPreviewSandboxIdValidateAuthToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.preview>['validate']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.preview>[0],
  params2: Parameters<ReturnType<typeof client.preview>['validate']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.preview>['validate']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.preview>['validate']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPreviewSandboxIdValidateAuthTokenKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.preview>['validate']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.preview(params).validate(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPreviewSandboxIdValidateAuthToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.preview>['validate']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.preview>[0],
  params2: Parameters<ReturnType<typeof client.preview>['validate']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.preview>['validate']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.preview>['validate']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPreviewSandboxIdValidateAuthTokenKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.preview>['validate']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.preview(params).validate(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPreviewSandboxIdAccessKey(params: Parameters<typeof client.preview>[0]) {
  return ['preview', '/preview/{sandboxId}/access', params] as const
}

export function useGetPreviewSandboxIdAccess<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.preview>['access']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.preview>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.preview>['access']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.preview>['access']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPreviewSandboxIdAccessKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.preview>['access']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.preview(params).access.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPreviewSandboxIdAccess<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.preview>['access']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.preview>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.preview>['access']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.preview>['access']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPreviewSandboxIdAccessKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.preview>['access']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.preview(params).access.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPreviewSignedPreviewTokenPortSandboxIdKey(
  params: Parameters<typeof client.preview>[0],
  params2: Parameters<ReturnType<typeof client.preview>>[0],
) {
  return ['preview', '/preview/{signedPreviewToken}/{port}/sandbox-id', params, params2] as const
}

export function useGetPreviewSignedPreviewTokenPortSandboxId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.preview>>['sandbox-id']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.preview>[0],
  params2: Parameters<ReturnType<typeof client.preview>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.preview>>['sandbox-id']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.preview>>['sandbox-id']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPreviewSignedPreviewTokenPortSandboxIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.preview>>['sandbox-id']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .preview(params)(params2)
          ['sandbox-id'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPreviewSignedPreviewTokenPortSandboxId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.preview>>['sandbox-id']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.preview>[0],
  params2: Parameters<ReturnType<typeof client.preview>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.preview>>['sandbox-id']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.preview>>['sandbox-id']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPreviewSignedPreviewTokenPortSandboxIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.preview>>['sandbox-id']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .preview(params)(params2)
          ['sandbox-id'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetVolumesKey(options?: Parameters<typeof client.volumes.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['volumes', '/volumes', keyArgs] as const
}

export function useGetVolumes<
  TError = Exclude<Awaited<ReturnType<typeof client.volumes.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.volumes.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.volumes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVolumesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.volumes.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.volumes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetVolumes<
  TError = Exclude<Awaited<ReturnType<typeof client.volumes.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.volumes.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.volumes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVolumesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.volumes.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.volumes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostVolumesKey() {
  return ['volumes', '/volumes', 'POST'] as const
}

export function usePostVolumes<
  TError = Exclude<Awaited<ReturnType<typeof client.volumes.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.volumes.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.volumes.post>[0]
      options?: Parameters<typeof client.volumes.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostVolumesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.volumes.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.volumes.post>[0]
        options?: Parameters<typeof client.volumes.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.volumes.post>[0]
            options?: Parameters<typeof client.volumes.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.volumes.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetVolumesVolumeIdKey(params: Parameters<typeof client.volumes>[0]) {
  return ['volumes', '/volumes/{volumeId}', params] as const
}

export function useGetVolumesVolumeId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.volumes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.volumes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.volumes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.volumes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVolumesVolumeIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.volumes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.volumes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetVolumesVolumeId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.volumes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.volumes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.volumes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.volumes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVolumesVolumeIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.volumes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.volumes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteVolumesVolumeIdKey() {
  return ['volumes', '/volumes/{volumeId}', 'DELETE'] as const
}

export function useDeleteVolumesVolumeId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.volumes>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.volumes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.volumes>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.volumes>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.volumes>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteVolumesVolumeIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.volumes>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.volumes>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.volumes>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.volumes>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.volumes>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.volumes(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetVolumesByNameNameKey(
  params: Parameters<(typeof client.volumes)['by-name']>[0],
) {
  return ['volumes', '/volumes/by-name/{name}', params] as const
}

export function useGetVolumesByNameName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.volumes)['by-name']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.volumes)['by-name']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.volumes)['by-name']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.volumes)['by-name']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVolumesByNameNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.volumes)['by-name']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.volumes['by-name'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetVolumesByNameName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.volumes)['by-name']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.volumes)['by-name']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.volumes)['by-name']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.volumes)['by-name']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVolumesByNameNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.volumes)['by-name']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.volumes['by-name'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetJobsKey(options?: Parameters<typeof client.jobs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['jobs', '/jobs', keyArgs] as const
}

export function useGetJobs<
  TError = Exclude<Awaited<ReturnType<typeof client.jobs.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.jobs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.jobs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetJobsKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.jobs.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.jobs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetJobs<
  TError = Exclude<Awaited<ReturnType<typeof client.jobs.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.jobs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.jobs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetJobsKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.jobs.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.jobs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetJobsPollKey(options?: Parameters<typeof client.jobs.poll.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['jobs', '/jobs/poll', keyArgs] as const
}

export function useGetJobsPoll<
  TError = Exclude<Awaited<ReturnType<typeof client.jobs.poll.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.jobs.poll.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.jobs.poll.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetJobsPollKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.jobs.poll.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.jobs.poll.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetJobsPoll<
  TError = Exclude<Awaited<ReturnType<typeof client.jobs.poll.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.jobs.poll.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.jobs.poll.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetJobsPollKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.jobs.poll.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.jobs.poll.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetJobsJobIdKey(params: Parameters<typeof client.jobs>[0]) {
  return ['jobs', '/jobs/{jobId}', params] as const
}

export function useGetJobsJobId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.jobs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.jobs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.jobs>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.jobs>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetJobsJobIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.jobs>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.jobs(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetJobsJobId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.jobs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.jobs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.jobs>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.jobs>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetJobsJobIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.jobs>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.jobs(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostJobsJobIdStatusKey() {
  return ['jobs', '/jobs/{jobId}/status', 'POST'] as const
}

export function usePostJobsJobIdStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.jobs>['status']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.jobs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.jobs>['status']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.jobs>['status']['post']>[0]
        options?: Parameters<ReturnType<typeof client.jobs>['status']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostJobsJobIdStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.jobs>['status']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.jobs>['status']['post']>[0]
        options?: Parameters<ReturnType<typeof client.jobs>['status']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.jobs>['status']['post']>[0]
            options?: Parameters<ReturnType<typeof client.jobs>['status']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.jobs(params).status.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDockerRegistryKey() {
  return ['docker-registry', '/docker-registry'] as const
}

export function useGetDockerRegistry<
  TError = Exclude<Awaited<ReturnType<(typeof client)['docker-registry']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['docker-registry']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['docker-registry']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetDockerRegistryKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['docker-registry']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['docker-registry'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDockerRegistry<
  TError = Exclude<Awaited<ReturnType<(typeof client)['docker-registry']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['docker-registry']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['docker-registry']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetDockerRegistryKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['docker-registry']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['docker-registry'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDockerRegistryKey() {
  return ['docker-registry', '/docker-registry', 'POST'] as const
}

export function usePostDockerRegistry<
  TError = Exclude<Awaited<ReturnType<(typeof client)['docker-registry']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['docker-registry']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['docker-registry']['post']>[0]
      options?: Parameters<(typeof client)['docker-registry']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDockerRegistryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['docker-registry']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['docker-registry']['post']>[0]
        options?: Parameters<(typeof client)['docker-registry']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['docker-registry']['post']>[0]
            options?: Parameters<(typeof client)['docker-registry']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['docker-registry'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDockerRegistryRegistryPushAccessKey(
  options?: Parameters<(typeof client)['docker-registry']['registry-push-access']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['docker-registry', '/docker-registry/registry-push-access', keyArgs] as const
}

export function useGetDockerRegistryRegistryPushAccess<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['docker-registry']['registry-push-access']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['docker-registry']['registry-push-access']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['docker-registry']['registry-push-access']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDockerRegistryRegistryPushAccessKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['docker-registry']['registry-push-access']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['docker-registry']['registry-push-access'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDockerRegistryRegistryPushAccess<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['docker-registry']['registry-push-access']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['docker-registry']['registry-push-access']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['docker-registry']['registry-push-access']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDockerRegistryRegistryPushAccessKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['docker-registry']['registry-push-access']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['docker-registry']['registry-push-access'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDockerRegistryIdKey(
  params: Parameters<(typeof client)['docker-registry']>[0],
) {
  return ['docker-registry', '/docker-registry/{id}', params] as const
}

export function useGetDockerRegistryId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['docker-registry']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['docker-registry']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['docker-registry']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['docker-registry']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDockerRegistryIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['docker-registry']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['docker-registry'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDockerRegistryId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['docker-registry']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['docker-registry']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['docker-registry']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['docker-registry']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDockerRegistryIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['docker-registry']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['docker-registry'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteDockerRegistryIdKey() {
  return ['docker-registry', '/docker-registry/{id}', 'DELETE'] as const
}

export function useDeleteDockerRegistryId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['docker-registry']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['docker-registry']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['docker-registry']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['docker-registry']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['docker-registry']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteDockerRegistryIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['docker-registry']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['docker-registry']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['docker-registry']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client)['docker-registry']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['docker-registry']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client['docker-registry'](params).delete(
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

export function getPatchDockerRegistryIdKey() {
  return ['docker-registry', '/docker-registry/{id}', 'PATCH'] as const
}

export function usePatchDockerRegistryId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['docker-registry']>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['docker-registry']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['docker-registry']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['docker-registry']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client)['docker-registry']>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchDockerRegistryIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['docker-registry']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['docker-registry']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client)['docker-registry']>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['docker-registry']>['patch']>[0]
            options?: Parameters<ReturnType<(typeof client)['docker-registry']>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client['docker-registry'](params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdminRunnersKey(options?: Parameters<typeof client.admin.runners.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/runners', keyArgs] as const
}

export function useGetAdminRunners<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.runners.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.admin.runners.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.admin.runners.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminRunnersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.admin.runners.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.runners.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdminRunners<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.runners.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.admin.runners.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.admin.runners.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminRunnersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.admin.runners.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.runners.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAdminRunnersKey() {
  return ['admin', '/admin/runners', 'POST'] as const
}

export function usePostAdminRunners<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.runners.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.admin.runners.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.admin.runners.post>[0]
      options?: Parameters<typeof client.admin.runners.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminRunnersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.admin.runners.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.admin.runners.post>[0]
        options?: Parameters<typeof client.admin.runners.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.admin.runners.post>[0]
            options?: Parameters<typeof client.admin.runners.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.runners.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdminRunnersIdKey(params: Parameters<typeof client.admin.runners>[0]) {
  return ['admin', '/admin/runners/{id}', params] as const
}

export function useGetAdminRunnersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.runners>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.runners>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.runners>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.admin.runners>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminRunnersIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.runners>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.runners(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdminRunnersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.runners>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.runners>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.runners>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.admin.runners>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminRunnersIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.runners>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.runners(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteAdminRunnersIdKey() {
  return ['admin', '/admin/runners/{id}', 'DELETE'] as const
}

export function useDeleteAdminRunnersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.runners>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.runners>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.runners>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.admin.runners>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.admin.runners>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAdminRunnersIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.runners>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.admin.runners>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.admin.runners>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.admin.runners>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.admin.runners>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.runners(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchAdminRunnersIdSchedulingKey() {
  return ['admin', '/admin/runners/{id}/scheduling', 'PATCH'] as const
}

export function usePatchAdminRunnersIdScheduling<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.runners>['scheduling']['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.runners>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.runners>['scheduling']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.admin.runners>['scheduling']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.admin.runners>['scheduling']['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchAdminRunnersIdSchedulingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.runners>['scheduling']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.admin.runners>['scheduling']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.admin.runners>['scheduling']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.admin.runners>['scheduling']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.admin.runners>['scheduling']['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.admin
          .runners(params)
          .scheduling.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdminSandboxSandboxIdRecoverKey() {
  return ['admin', '/admin/sandbox/{sandboxId}/recover', 'POST'] as const
}

export function usePostAdminSandboxSandboxIdRecover<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.sandbox>['recover']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.sandbox>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.sandbox>['recover']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.admin.sandbox>['recover']['post']>[0]
        options?: Parameters<ReturnType<typeof client.admin.sandbox>['recover']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminSandboxSandboxIdRecoverKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.sandbox>['recover']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.admin.sandbox>['recover']['post']>[0]
        options?: Parameters<ReturnType<typeof client.admin.sandbox>['recover']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.admin.sandbox>['recover']['post']>[0]
            options?: Parameters<ReturnType<typeof client.admin.sandbox>['recover']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.admin
          .sandbox(params)
          .recover.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdminUsersKey() {
  return ['admin', '/admin/users'] as const
}

export function useGetAdminUsers<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.users.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.admin.users.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.admin.users.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAdminUsersKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.admin.users.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdminUsers<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.users.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.admin.users.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.admin.users.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAdminUsersKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.admin.users.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAdminUsersKey() {
  return ['admin', '/admin/users', 'POST'] as const
}

export function usePostAdminUsers<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.users.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.admin.users.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.admin.users.post>[0]
      options?: Parameters<typeof client.admin.users.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminUsersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.admin.users.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.admin.users.post>[0]
        options?: Parameters<typeof client.admin.users.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.admin.users.post>[0]
            options?: Parameters<typeof client.admin.users.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.users.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdminUsersIdRegenerateKeyPairKey() {
  return ['admin', '/admin/users/{id}/regenerate-key-pair', 'POST'] as const
}

export function usePostAdminUsersIdRegenerateKeyPair<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.users>['regenerate-key-pair']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.users>['regenerate-key-pair']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.admin.users>['regenerate-key-pair']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.admin.users>['regenerate-key-pair']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminUsersIdRegenerateKeyPairKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.users>['regenerate-key-pair']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.admin.users>['regenerate-key-pair']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.admin.users>['regenerate-key-pair']['post']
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
              ReturnType<typeof client.admin.users>['regenerate-key-pair']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.admin.users>['regenerate-key-pair']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.admin
          .users(params)
          ['regenerate-key-pair'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdminUsersIdKey(params: Parameters<typeof client.admin.users>[0]) {
  return ['admin', '/admin/users/{id}', params] as const
}

export function useGetAdminUsersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.users>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.users>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.admin.users>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAdminUsersIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.users>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.users(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdminUsersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.users>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.users>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.admin.users>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAdminUsersIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.users>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.users(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAdminWebhooksOrganizationsOrganizationIdSendKey() {
  return ['admin', '/admin/webhooks/organizations/{organizationId}/send', 'POST'] as const
}

export function usePostAdminWebhooksOrganizationsOrganizationIdSend<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.webhooks.organizations>['send']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.webhooks.organizations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.webhooks.organizations>['send']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.admin.webhooks.organizations>['send']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.admin.webhooks.organizations>['send']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminWebhooksOrganizationsOrganizationIdSendKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.webhooks.organizations>['send']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.admin.webhooks.organizations>['send']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.admin.webhooks.organizations>['send']['post']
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
              ReturnType<typeof client.admin.webhooks.organizations>['send']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.admin.webhooks.organizations>['send']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.webhooks
          .organizations(params)
          .send.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdminWebhooksOrganizationsOrganizationIdMessagesMessageIdAttemptsKey(
  params: Parameters<typeof client.admin.webhooks.organizations>[0],
  params2: Parameters<ReturnType<typeof client.admin.webhooks.organizations>['messages']>[0],
) {
  return [
    'admin',
    '/admin/webhooks/organizations/{organizationId}/messages/{messageId}/attempts',
    params,
    params2,
  ] as const
}

export function useGetAdminWebhooksOrganizationsOrganizationIdMessagesMessageIdAttempts<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.admin.webhooks.organizations>['messages']
        >['attempts']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.webhooks.organizations>[0],
  params2: Parameters<ReturnType<typeof client.admin.webhooks.organizations>['messages']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.admin.webhooks.organizations>['messages']
            >['attempts']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.admin.webhooks.organizations>['messages']
      >['attempts']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminWebhooksOrganizationsOrganizationIdMessagesMessageIdAttemptsKey(
            params,
            params2,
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
              ReturnType<typeof client.admin.webhooks.organizations>['messages']
            >['attempts']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.webhooks
          .organizations(params)
          .messages(params2)
          .attempts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdminWebhooksOrganizationsOrganizationIdMessagesMessageIdAttempts<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.admin.webhooks.organizations>['messages']
        >['attempts']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.webhooks.organizations>[0],
  params2: Parameters<ReturnType<typeof client.admin.webhooks.organizations>['messages']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.admin.webhooks.organizations>['messages']
            >['attempts']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.admin.webhooks.organizations>['messages']
      >['attempts']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminWebhooksOrganizationsOrganizationIdMessagesMessageIdAttemptsKey(
            params,
            params2,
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
              ReturnType<typeof client.admin.webhooks.organizations>['messages']
            >['attempts']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.webhooks
          .organizations(params)
          .messages(params2)
          .attempts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAdminWebhooksStatusKey() {
  return ['admin', '/admin/webhooks/status'] as const
}

export function useGetAdminWebhooksStatus<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.webhooks.status.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.admin.webhooks.status.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.admin.webhooks.status.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminWebhooksStatusKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.admin.webhooks.status.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.webhooks.status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdminWebhooksStatus<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.webhooks.status.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.admin.webhooks.status.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.admin.webhooks.status.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminWebhooksStatusKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.admin.webhooks.status.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.webhooks.status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAdminWebhooksOrganizationsOrganizationIdInitializeKey() {
  return ['admin', '/admin/webhooks/organizations/{organizationId}/initialize', 'POST'] as const
}

export function usePostAdminWebhooksOrganizationsOrganizationIdInitialize<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.webhooks.organizations>['initialize']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.webhooks.organizations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.admin.webhooks.organizations>['initialize']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.admin.webhooks.organizations>['initialize']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.admin.webhooks.organizations>['initialize']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminWebhooksOrganizationsOrganizationIdInitializeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.admin.webhooks.organizations>['initialize']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.admin.webhooks.organizations>['initialize']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.admin.webhooks.organizations>['initialize']['post']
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
              ReturnType<typeof client.admin.webhooks.organizations>['initialize']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.admin.webhooks.organizations>['initialize']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.webhooks
          .organizations(params)
          .initialize.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdminDockerRegistryIdSetDefaultKey() {
  return ['admin', '/admin/docker-registry/{id}/set-default', 'POST'] as const
}

export function usePostAdminDockerRegistryIdSetDefault<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.admin)['docker-registry']>['set-default']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.admin)['docker-registry']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.admin)['docker-registry']>['set-default']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.admin)['docker-registry']>['set-default']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.admin)['docker-registry']>['set-default']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminDockerRegistryIdSetDefaultKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.admin)['docker-registry']>['set-default']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.admin)['docker-registry']>['set-default']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.admin)['docker-registry']>['set-default']['post']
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
              ReturnType<(typeof client.admin)['docker-registry']>['set-default']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.admin)['docker-registry']>['set-default']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.admin['docker-registry'](params)['set-default'].post(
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

export function getGetAdminSnapshotsCanCleanupImageKey(
  options: Parameters<(typeof client.admin.snapshots)['can-cleanup-image']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/snapshots/can-cleanup-image', keyArgs] as const
}

export function useGetAdminSnapshotsCanCleanupImage<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin.snapshots)['can-cleanup-image']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.admin.snapshots)['can-cleanup-image']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.admin.snapshots)['can-cleanup-image']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminSnapshotsCanCleanupImageKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.admin.snapshots)['can-cleanup-image']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.snapshots['can-cleanup-image'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdminSnapshotsCanCleanupImage<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin.snapshots)['can-cleanup-image']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.admin.snapshots)['can-cleanup-image']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.admin.snapshots)['can-cleanup-image']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminSnapshotsCanCleanupImageKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.admin.snapshots)['can-cleanup-image']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.snapshots['can-cleanup-image'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchAdminSnapshotsIdGeneralKey() {
  return ['admin', '/admin/snapshots/{id}/general', 'PATCH'] as const
}

export function usePatchAdminSnapshotsIdGeneral<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.snapshots>['general']['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.snapshots>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.snapshots>['general']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.admin.snapshots>['general']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.admin.snapshots>['general']['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchAdminSnapshotsIdGeneralKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.snapshots>['general']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.admin.snapshots>['general']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.admin.snapshots>['general']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.admin.snapshots>['general']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.admin.snapshots>['general']['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.admin
          .snapshots(params)
          .general.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdminAuditKey(options?: Parameters<typeof client.admin.audit.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/audit', keyArgs] as const
}

export function useGetAdminAudit<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.audit.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.admin.audit.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.admin.audit.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminAuditKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.admin.audit.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.audit.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdminAudit<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.audit.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.admin.audit.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.admin.audit.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminAuditKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.admin.audit.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.audit.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAdminOrganizationsOrganizationIdQuotaRegionIdKey() {
  return ['admin', '/admin/organizations/{organizationId}/quota/{regionId}', 'POST'] as const
}

export function usePostAdminOrganizationsOrganizationIdQuotaRegionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.admin.organizations>['quota']>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.organizations>[0],
  params2: Parameters<ReturnType<typeof client.admin.organizations>['quota']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.admin.organizations>['quota']>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.admin.organizations>['quota']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.admin.organizations>['quota']>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminOrganizationsOrganizationIdQuotaRegionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.admin.organizations>['quota']>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.admin.organizations>['quota']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.admin.organizations>['quota']>['post']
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
              ReturnType<ReturnType<typeof client.admin.organizations>['quota']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.admin.organizations>['quota']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.admin
          .organizations(params)
          .quota(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchAdminOrganizationsOrganizationIdQuotaRegionIdKey() {
  return ['admin', '/admin/organizations/{organizationId}/quota/{regionId}', 'PATCH'] as const
}

export function usePatchAdminOrganizationsOrganizationIdQuotaRegionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.admin.organizations>['quota']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.organizations>[0],
  params2: Parameters<ReturnType<typeof client.admin.organizations>['quota']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.admin.organizations>['quota']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.admin.organizations>['quota']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.admin.organizations>['quota']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchAdminOrganizationsOrganizationIdQuotaRegionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.admin.organizations>['quota']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.admin.organizations>['quota']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.admin.organizations>['quota']>['patch']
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
              ReturnType<ReturnType<typeof client.admin.organizations>['quota']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.admin.organizations>['quota']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.admin
          .organizations(params)
          .quota(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdminOrganizationsOrganizationIdQuotaRegionIdSandboxClassKey(
  params: Parameters<typeof client.admin.organizations>[0],
  params2: Parameters<ReturnType<typeof client.admin.organizations>['quota']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.admin.organizations>['quota']>>[0],
) {
  return [
    'admin',
    '/admin/organizations/{organizationId}/quota/{regionId}/{sandboxClass}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetAdminOrganizationsOrganizationIdQuotaRegionIdSandboxClass<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.admin.organizations>['quota']>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.organizations>[0],
  params2: Parameters<ReturnType<typeof client.admin.organizations>['quota']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.admin.organizations>['quota']>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.admin.organizations>['quota']>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.admin.organizations>['quota']>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminOrganizationsOrganizationIdQuotaRegionIdSandboxClassKey(
            params,
            params2,
            params3,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.admin.organizations>['quota']>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin
          .organizations(params)
          .quota(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdminOrganizationsOrganizationIdQuotaRegionIdSandboxClass<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.admin.organizations>['quota']>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.organizations>[0],
  params2: Parameters<ReturnType<typeof client.admin.organizations>['quota']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.admin.organizations>['quota']>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.admin.organizations>['quota']>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.admin.organizations>['quota']>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminOrganizationsOrganizationIdQuotaRegionIdSandboxClassKey(
            params,
            params2,
            params3,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.admin.organizations>['quota']>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin
          .organizations(params)
          .quota(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteAdminOrganizationsOrganizationIdQuotaRegionIdSandboxClassKey() {
  return [
    'admin',
    '/admin/organizations/{organizationId}/quota/{regionId}/{sandboxClass}',
    'DELETE',
  ] as const
}

export function useDeleteAdminOrganizationsOrganizationIdQuotaRegionIdSandboxClass<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.admin.organizations>['quota']>>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.organizations>[0],
  params2: Parameters<ReturnType<typeof client.admin.organizations>['quota']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.admin.organizations>['quota']>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.admin.organizations>['quota']>>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.admin.organizations>['quota']>>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.admin.organizations>['quota']>>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteAdminOrganizationsOrganizationIdQuotaRegionIdSandboxClassKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.admin.organizations>['quota']>>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.admin.organizations>['quota']>>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.admin.organizations>['quota']>>['delete']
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
                ReturnType<ReturnType<typeof client.admin.organizations>['quota']>
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.admin.organizations>['quota']>
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.admin
          .organizations(params)
          .quota(params2)(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostWebhooksOrganizationsOrganizationIdAppPortalAccessKey() {
  return ['webhooks', '/webhooks/organizations/{organizationId}/app-portal-access', 'POST'] as const
}

export function usePostWebhooksOrganizationsOrganizationIdAppPortalAccess<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.webhooks.organizations>['app-portal-access']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.webhooks.organizations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.webhooks.organizations>['app-portal-access']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.webhooks.organizations>['app-portal-access']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.webhooks.organizations>['app-portal-access']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWebhooksOrganizationsOrganizationIdAppPortalAccessKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.webhooks.organizations>['app-portal-access']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.webhooks.organizations>['app-portal-access']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.webhooks.organizations>['app-portal-access']['post']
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
              ReturnType<typeof client.webhooks.organizations>['app-portal-access']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.webhooks.organizations>['app-portal-access']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.webhooks
          .organizations(params)
          ['app-portal-access'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWebhooksOrganizationsOrganizationIdInitializationStatusKey(
  params: Parameters<typeof client.webhooks.organizations>[0],
) {
  return [
    'webhooks',
    '/webhooks/organizations/{organizationId}/initialization-status',
    params,
  ] as const
}

export function useGetWebhooksOrganizationsOrganizationIdInitializationStatus<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.webhooks.organizations>['initialization-status']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.webhooks.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.webhooks.organizations>['initialization-status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.webhooks.organizations>['initialization-status']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWebhooksOrganizationsOrganizationIdInitializationStatusKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.webhooks.organizations>['initialization-status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.webhooks
          .organizations(params)
          ['initialization-status'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWebhooksOrganizationsOrganizationIdInitializationStatus<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.webhooks.organizations>['initialization-status']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.webhooks.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.webhooks.organizations>['initialization-status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.webhooks.organizations>['initialization-status']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWebhooksOrganizationsOrganizationIdInitializationStatusKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.webhooks.organizations>['initialization-status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.webhooks
          .organizations(params)
          ['initialization-status'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostWebhooksOrganizationsOrganizationIdInitializeKey() {
  return ['webhooks', '/webhooks/organizations/{organizationId}/initialize', 'POST'] as const
}

export function usePostWebhooksOrganizationsOrganizationIdInitialize<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.webhooks.organizations>['initialize']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.webhooks.organizations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webhooks.organizations>['initialize']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.webhooks.organizations>['initialize']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.webhooks.organizations>['initialize']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWebhooksOrganizationsOrganizationIdInitializeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webhooks.organizations>['initialize']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.webhooks.organizations>['initialize']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.webhooks.organizations>['initialize']['post']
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
              ReturnType<typeof client.webhooks.organizations>['initialize']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.webhooks.organizations>['initialize']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.webhooks
          .organizations(params)
          .initialize.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostWebhooksOrganizationsOrganizationIdRefreshEndpointsKey() {
  return ['webhooks', '/webhooks/organizations/{organizationId}/refresh-endpoints', 'POST'] as const
}

export function usePostWebhooksOrganizationsOrganizationIdRefreshEndpoints<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.webhooks.organizations>['refresh-endpoints']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.webhooks.organizations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.webhooks.organizations>['refresh-endpoints']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.webhooks.organizations>['refresh-endpoints']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.webhooks.organizations>['refresh-endpoints']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWebhooksOrganizationsOrganizationIdRefreshEndpointsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.webhooks.organizations>['refresh-endpoints']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.webhooks.organizations>['refresh-endpoints']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.webhooks.organizations>['refresh-endpoints']['post']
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
              ReturnType<typeof client.webhooks.organizations>['refresh-endpoints']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.webhooks.organizations>['refresh-endpoints']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.webhooks
          .organizations(params)
          ['refresh-endpoints'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAuditOrganizationsOrganizationIdKey(
  params: Parameters<typeof client.audit.organizations>[0],
  options?: Parameters<ReturnType<typeof client.audit.organizations>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['audit', '/audit/organizations/{organizationId}', params, keyArgs] as const
}

export function useGetAuditOrganizationsOrganizationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.audit.organizations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.audit.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.audit.organizations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.audit.organizations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAuditOrganizationsOrganizationIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.audit.organizations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.audit.organizations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAuditOrganizationsOrganizationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.audit.organizations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.audit.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.audit.organizations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.audit.organizations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAuditOrganizationsOrganizationIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.audit.organizations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.audit.organizations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetObjectStoragePushAccessKey() {
  return ['object-storage', '/object-storage/push-access'] as const
}

export function useGetObjectStoragePushAccess<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['object-storage']['push-access']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['object-storage']['push-access']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['object-storage']['push-access']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetObjectStoragePushAccessKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['object-storage']['push-access']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['object-storage']['push-access'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetObjectStoragePushAccess<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['object-storage']['push-access']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['object-storage']['push-access']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['object-storage']['push-access']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetObjectStoragePushAccessKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['object-storage']['push-access']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['object-storage']['push-access'].get(clientOptions)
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

export function getGetHealthReadyKey() {
  return ['health', '/health/ready'] as const
}

export function useGetHealthReady<
  TError = Exclude<Awaited<ReturnType<typeof client.health.ready.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.health.ready.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.health.ready.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetHealthReadyKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.health.ready.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.health.ready.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetHealthReady<
  TError = Exclude<Awaited<ReturnType<typeof client.health.ready.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.health.ready.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.health.ready.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetHealthReadyKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.health.ready.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.health.ready.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSandboxSandboxIdTelemetryLogsKey(
  params: Parameters<typeof client.sandbox>[0],
  options: Parameters<ReturnType<typeof client.sandbox>['telemetry']['logs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sandbox', '/sandbox/{sandboxId}/telemetry/logs', params, keyArgs] as const
}

export function useGetSandboxSandboxIdTelemetryLogs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandbox>['telemetry']['logs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sandbox>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sandbox>['telemetry']['logs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.sandbox>['telemetry']['logs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSandboxSandboxIdTelemetryLogsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sandbox>['telemetry']['logs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sandbox(params).telemetry.logs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSandboxSandboxIdTelemetryLogs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandbox>['telemetry']['logs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sandbox>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sandbox>['telemetry']['logs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.sandbox>['telemetry']['logs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSandboxSandboxIdTelemetryLogsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sandbox>['telemetry']['logs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sandbox(params).telemetry.logs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSandboxSandboxIdTelemetryTracesKey(
  params: Parameters<typeof client.sandbox>[0],
  options: Parameters<ReturnType<typeof client.sandbox>['telemetry']['traces']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sandbox', '/sandbox/{sandboxId}/telemetry/traces', params, keyArgs] as const
}

export function useGetSandboxSandboxIdTelemetryTraces<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandbox>['telemetry']['traces']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sandbox>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sandbox>['telemetry']['traces']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.sandbox>['telemetry']['traces']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSandboxSandboxIdTelemetryTracesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sandbox>['telemetry']['traces']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sandbox(params).telemetry.traces.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSandboxSandboxIdTelemetryTraces<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandbox>['telemetry']['traces']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sandbox>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sandbox>['telemetry']['traces']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.sandbox>['telemetry']['traces']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSandboxSandboxIdTelemetryTracesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sandbox>['telemetry']['traces']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sandbox(params).telemetry.traces.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSandboxSandboxIdTelemetryTracesTraceIdKey(
  params: Parameters<typeof client.sandbox>[0],
  params2: Parameters<ReturnType<typeof client.sandbox>['telemetry']['traces']>[0],
) {
  return ['sandbox', '/sandbox/{sandboxId}/telemetry/traces/{traceId}', params, params2] as const
}

export function useGetSandboxSandboxIdTelemetryTracesTraceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sandbox>['telemetry']['traces']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sandbox>[0],
  params2: Parameters<ReturnType<typeof client.sandbox>['telemetry']['traces']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.sandbox>['telemetry']['traces']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.sandbox>['telemetry']['traces']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSandboxSandboxIdTelemetryTracesTraceIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.sandbox>['telemetry']['traces']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .sandbox(params)
          .telemetry.traces(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSandboxSandboxIdTelemetryTracesTraceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sandbox>['telemetry']['traces']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sandbox>[0],
  params2: Parameters<ReturnType<typeof client.sandbox>['telemetry']['traces']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.sandbox>['telemetry']['traces']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.sandbox>['telemetry']['traces']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSandboxSandboxIdTelemetryTracesTraceIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.sandbox>['telemetry']['traces']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .sandbox(params)
          .telemetry.traces(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSandboxSandboxIdTelemetryMetricsKey(
  params: Parameters<typeof client.sandbox>[0],
  options: Parameters<ReturnType<typeof client.sandbox>['telemetry']['metrics']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sandbox', '/sandbox/{sandboxId}/telemetry/metrics', params, keyArgs] as const
}

export function useGetSandboxSandboxIdTelemetryMetrics<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandbox>['telemetry']['metrics']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sandbox>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sandbox>['telemetry']['metrics']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.sandbox>['telemetry']['metrics']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSandboxSandboxIdTelemetryMetricsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sandbox>['telemetry']['metrics']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sandbox(params).telemetry.metrics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSandboxSandboxIdTelemetryMetrics<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandbox>['telemetry']['metrics']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sandbox>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sandbox>['telemetry']['metrics']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.sandbox>['telemetry']['metrics']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSandboxSandboxIdTelemetryMetricsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sandbox>['telemetry']['metrics']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sandbox(params).telemetry.metrics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
