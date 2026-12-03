import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getAccountKey() {
  return ['account'] as const
}

export function getActorsKey() {
  return ['actors'] as const
}

export function getClientsKey() {
  return ['clients'] as const
}

export function getDefenderDevicesKey() {
  return ['defender_devices'] as const
}

export function getDefenderPostureProvidersKey() {
  return ['defender_posture_providers'] as const
}

export function getEmailOtpAuthProvidersKey() {
  return ['email_otp_auth_providers'] as const
}

export function getEntraAuthProvidersKey() {
  return ['entra_auth_providers'] as const
}

export function getEntraDirectoriesKey() {
  return ['entra_directories'] as const
}

export function getGithubAuthProvidersKey() {
  return ['github_auth_providers'] as const
}

export function getGoogleAuthProvidersKey() {
  return ['google_auth_providers'] as const
}

export function getGoogleDirectoriesKey() {
  return ['google_directories'] as const
}

export function getGroupsKey() {
  return ['groups'] as const
}

export function getIntuneDevicesKey() {
  return ['intune_devices'] as const
}

export function getIntunePostureProvidersKey() {
  return ['intune_posture_providers'] as const
}

export function getIruDevicesKey() {
  return ['iru_devices'] as const
}

export function getIruPostureProvidersKey() {
  return ['iru_posture_providers'] as const
}

export function getLogsKey() {
  return ['logs'] as const
}

export function getOidcAuthProvidersKey() {
  return ['oidc_auth_providers'] as const
}

export function getOktaAuthProvidersKey() {
  return ['okta_auth_providers'] as const
}

export function getOktaDirectoriesKey() {
  return ['okta_directories'] as const
}

export function getPoliciesKey() {
  return ['policies'] as const
}

export function getPostureFieldsKey() {
  return ['posture_fields'] as const
}

export function getResourcesKey() {
  return ['resources'] as const
}

export function getSantaDevicesKey() {
  return ['santa_devices'] as const
}

export function getSantaPostureProvidersKey() {
  return ['santa_posture_providers'] as const
}

export function getSentineloneDevicesKey() {
  return ['sentinelone_devices'] as const
}

export function getSentinelonePostureProvidersKey() {
  return ['sentinelone_posture_providers'] as const
}

export function getSitesKey() {
  return ['sites'] as const
}

export function getSophosDevicesKey() {
  return ['sophos_devices'] as const
}

export function getSophosPostureProvidersKey() {
  return ['sophos_posture_providers'] as const
}

export function getX509AuthProviderKey() {
  return ['x509_auth_provider'] as const
}

export function getGetGroupsKey(options?: Parameters<typeof client.groups.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['groups', '/groups', keyArgs] as const
}

export function useGetGroups<
  TError = Exclude<Awaited<ReturnType<typeof client.groups.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.groups.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.groups.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGroupsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.groups.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.groups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGroups<
  TError = Exclude<Awaited<ReturnType<typeof client.groups.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.groups.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.groups.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGroupsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.groups.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.groups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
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

export function getGetActorsActorIdExternalIdentitiesKey(
  params: Parameters<typeof client.actors>[0],
  options?: Parameters<ReturnType<typeof client.actors>['external_identities']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['actors', '/actors/{actor_id}/external_identities', params, keyArgs] as const
}

export function useGetActorsActorIdExternalIdentities<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.actors>['external_identities']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.actors>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.actors>['external_identities']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.actors>['external_identities']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActorsActorIdExternalIdentitiesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.actors>['external_identities']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.actors(params).external_identities.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActorsActorIdExternalIdentities<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.actors>['external_identities']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.actors>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.actors>['external_identities']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.actors>['external_identities']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActorsActorIdExternalIdentitiesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.actors>['external_identities']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.actors(params).external_identities.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetClientsIdKey(params: Parameters<typeof client.clients>[0]) {
  return ['clients', '/clients/{id}', params] as const
}

export function useGetClientsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.clients>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.clients>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.clients>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.clients>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetClientsIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.clients>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.clients(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetClientsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.clients>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.clients>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.clients>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.clients>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetClientsIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.clients>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.clients(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutClientsIdKey() {
  return ['clients', '/clients/{id}', 'PUT'] as const
}

export function usePutClientsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.clients>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.clients>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.clients>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.clients>['put']>[0]
        options?: Parameters<ReturnType<typeof client.clients>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutClientsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.clients>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.clients>['put']>[0]
        options?: Parameters<ReturnType<typeof client.clients>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.clients>['put']>[0]
            options?: Parameters<ReturnType<typeof client.clients>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.clients(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteClientsIdKey() {
  return ['clients', '/clients/{id}', 'DELETE'] as const
}

export function useDeleteClientsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.clients>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.clients>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.clients>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.clients>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.clients>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteClientsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.clients>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.clients>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.clients>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.clients>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.clients>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.clients(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchClientsIdKey() {
  return ['clients', '/clients/{id}', 'PATCH'] as const
}

export function usePatchClientsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.clients>['patch']>>['error'], null>,
>(
  params: Parameters<typeof client.clients>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.clients>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.clients>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.clients>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchClientsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.clients>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.clients>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.clients>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.clients>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.clients>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.clients(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSitesSiteIdGatewaysIdKey(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['gateways']>[0],
) {
  return ['sites', '/sites/{site_id}/gateways/{id}', params, params2] as const
}

export function useGetSitesSiteIdGatewaysId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['gateways']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['gateways']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['gateways']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.sites>['gateways']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSitesSiteIdGatewaysIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['gateways']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sites(params).gateways(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSitesSiteIdGatewaysId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['gateways']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['gateways']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['gateways']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.sites>['gateways']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSitesSiteIdGatewaysIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['gateways']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sites(params).gateways(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutSitesSiteIdGatewaysIdKey() {
  return ['sites', '/sites/{site_id}/gateways/{id}', 'PUT'] as const
}

export function usePutSitesSiteIdGatewaysId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['gateways']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['gateways']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['gateways']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.sites>['gateways']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.sites>['gateways']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSitesSiteIdGatewaysIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['gateways']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.sites>['gateways']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.sites>['gateways']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.sites>['gateways']>['put']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.sites>['gateways']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .sites(params)
          .gateways(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteSitesSiteIdGatewaysIdKey() {
  return ['sites', '/sites/{site_id}/gateways/{id}', 'DELETE'] as const
}

export function useDeleteSitesSiteIdGatewaysId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['gateways']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['gateways']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['gateways']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.sites>['gateways']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.sites>['gateways']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSitesSiteIdGatewaysIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['gateways']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.sites>['gateways']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.sites>['gateways']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.sites>['gateways']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.sites>['gateways']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .sites(params)
          .gateways(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchSitesSiteIdGatewaysIdKey() {
  return ['sites', '/sites/{site_id}/gateways/{id}', 'PATCH'] as const
}

export function usePatchSitesSiteIdGatewaysId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['gateways']>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['gateways']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['gateways']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.sites>['gateways']>['patch']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.sites>['gateways']>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchSitesSiteIdGatewaysIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['gateways']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.sites>['gateways']>['patch']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.sites>['gateways']>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.sites>['gateways']>['patch']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.sites>['gateways']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .sites(params)
          .gateways(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSantaPostureProvidersKey(
  options?: Parameters<typeof client.santa_posture_providers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['santa_posture_providers', '/santa_posture_providers', keyArgs] as const
}

export function useGetSantaPostureProviders<
  TError = Exclude<Awaited<ReturnType<typeof client.santa_posture_providers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.santa_posture_providers.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.santa_posture_providers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSantaPostureProvidersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.santa_posture_providers.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.santa_posture_providers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSantaPostureProviders<
  TError = Exclude<Awaited<ReturnType<typeof client.santa_posture_providers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.santa_posture_providers.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.santa_posture_providers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSantaPostureProvidersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.santa_posture_providers.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.santa_posture_providers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGithubAuthProvidersIdKey(
  params: Parameters<typeof client.github_auth_providers>[0],
) {
  return ['github_auth_providers', '/github_auth_providers/{id}', params] as const
}

export function useGetGithubAuthProvidersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.github_auth_providers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.github_auth_providers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.github_auth_providers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.github_auth_providers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGithubAuthProvidersIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.github_auth_providers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.github_auth_providers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGithubAuthProvidersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.github_auth_providers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.github_auth_providers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.github_auth_providers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.github_auth_providers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGithubAuthProvidersIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.github_auth_providers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.github_auth_providers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPostureFieldsKey(options?: Parameters<typeof client.posture_fields.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['posture_fields', '/posture_fields', keyArgs] as const
}

export function useGetPostureFields<
  TError = Exclude<Awaited<ReturnType<typeof client.posture_fields.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.posture_fields.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.posture_fields.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPostureFieldsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.posture_fields.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.posture_fields.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPostureFields<
  TError = Exclude<Awaited<ReturnType<typeof client.posture_fields.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.posture_fields.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.posture_fields.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPostureFieldsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.posture_fields.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.posture_fields.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOidcAuthProvidersKey(
  options?: Parameters<typeof client.oidc_auth_providers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['oidc_auth_providers', '/oidc_auth_providers', keyArgs] as const
}

export function useGetOidcAuthProviders<
  TError = Exclude<Awaited<ReturnType<typeof client.oidc_auth_providers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.oidc_auth_providers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.oidc_auth_providers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOidcAuthProvidersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.oidc_auth_providers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.oidc_auth_providers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOidcAuthProviders<
  TError = Exclude<Awaited<ReturnType<typeof client.oidc_auth_providers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.oidc_auth_providers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.oidc_auth_providers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOidcAuthProvidersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.oidc_auth_providers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.oidc_auth_providers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteSitesSiteIdGatewayTokensIdKey() {
  return ['sites', '/sites/{site_id}/gateway_tokens/{id}', 'DELETE'] as const
}

export function useDeleteSitesSiteIdGatewayTokensId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sites>['gateway_tokens']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['gateway_tokens']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.sites>['gateway_tokens']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.sites>['gateway_tokens']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.sites>['gateway_tokens']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSitesSiteIdGatewayTokensIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.sites>['gateway_tokens']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.sites>['gateway_tokens']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.sites>['gateway_tokens']>['delete']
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
              ReturnType<ReturnType<typeof client.sites>['gateway_tokens']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.sites>['gateway_tokens']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .sites(params)
          .gateway_tokens(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSentinelonePostureProvidersKey(
  options?: Parameters<typeof client.sentinelone_posture_providers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sentinelone_posture_providers', '/sentinelone_posture_providers', keyArgs] as const
}

export function useGetSentinelonePostureProviders<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sentinelone_posture_providers.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sentinelone_posture_providers.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.sentinelone_posture_providers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSentinelonePostureProvidersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.sentinelone_posture_providers.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sentinelone_posture_providers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSentinelonePostureProviders<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sentinelone_posture_providers.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sentinelone_posture_providers.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.sentinelone_posture_providers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSentinelonePostureProvidersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.sentinelone_posture_providers.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sentinelone_posture_providers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetActorsIdKey(params: Parameters<typeof client.actors>[0]) {
  return ['actors', '/actors/{id}', params] as const
}

export function useGetActorsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.actors>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.actors>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.actors>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.actors>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetActorsIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.actors>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.actors(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActorsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.actors>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.actors>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.actors>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.actors>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetActorsIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.actors>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.actors(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutActorsIdKey() {
  return ['actors', '/actors/{id}', 'PUT'] as const
}

export function usePutActorsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.actors>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.actors>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.actors>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.actors>['put']>[0]
        options?: Parameters<ReturnType<typeof client.actors>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutActorsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.actors>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.actors>['put']>[0]
        options?: Parameters<ReturnType<typeof client.actors>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.actors>['put']>[0]
            options?: Parameters<ReturnType<typeof client.actors>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.actors(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteActorsIdKey() {
  return ['actors', '/actors/{id}', 'DELETE'] as const
}

export function useDeleteActorsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.actors>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.actors>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.actors>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.actors>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.actors>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteActorsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.actors>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.actors>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.actors>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.actors>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.actors>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.actors(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchActorsIdKey() {
  return ['actors', '/actors/{id}', 'PATCH'] as const
}

export function usePatchActorsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.actors>['patch']>>['error'], null>,
>(
  params: Parameters<typeof client.actors>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.actors>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.actors>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.actors>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchActorsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.actors>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.actors>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.actors>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.actors>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.actors>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.actors(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutClientsIdVerifyKey() {
  return ['clients', '/clients/{id}/verify', 'PUT'] as const
}

export function usePutClientsIdVerify<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.clients>['verify']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.clients>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.clients>['verify']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.clients>['verify']['put']>[0]
        options?: Parameters<ReturnType<typeof client.clients>['verify']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutClientsIdVerifyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.clients>['verify']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.clients>['verify']['put']>[0]
        options?: Parameters<ReturnType<typeof client.clients>['verify']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.clients>['verify']['put']>[0]
            options?: Parameters<ReturnType<typeof client.clients>['verify']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.clients(params).verify.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetActorsActorIdClientTokensKey(
  params: Parameters<typeof client.actors>[0],
  options?: Parameters<ReturnType<typeof client.actors>['client_tokens']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['actors', '/actors/{actor_id}/client_tokens', params, keyArgs] as const
}

export function useGetActorsActorIdClientTokens<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.actors>['client_tokens']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.actors>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.actors>['client_tokens']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.actors>['client_tokens']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActorsActorIdClientTokensKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.actors>['client_tokens']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.actors(params).client_tokens.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActorsActorIdClientTokens<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.actors>['client_tokens']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.actors>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.actors>['client_tokens']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.actors>['client_tokens']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActorsActorIdClientTokensKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.actors>['client_tokens']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.actors(params).client_tokens.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActorsActorIdClientTokensKey() {
  return ['actors', '/actors/{actor_id}/client_tokens', 'POST'] as const
}

export function usePostActorsActorIdClientTokens<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.actors>['client_tokens']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.actors>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.actors>['client_tokens']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.actors>['client_tokens']['post']>[0]
        options?: Parameters<ReturnType<typeof client.actors>['client_tokens']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActorsActorIdClientTokensKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.actors>['client_tokens']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.actors>['client_tokens']['post']>[0]
        options?: Parameters<ReturnType<typeof client.actors>['client_tokens']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.actors>['client_tokens']['post']>[0]
            options?: Parameters<ReturnType<typeof client.actors>['client_tokens']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .actors(params)
          .client_tokens.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteActorsActorIdClientTokensKey() {
  return ['actors', '/actors/{actor_id}/client_tokens', 'DELETE'] as const
}

export function useDeleteActorsActorIdClientTokens<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.actors>['client_tokens']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.actors>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.actors>['client_tokens']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.actors>['client_tokens']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.actors>['client_tokens']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteActorsActorIdClientTokensKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.actors>['client_tokens']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.actors>['client_tokens']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.actors>['client_tokens']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.actors>['client_tokens']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.actors>['client_tokens']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .actors(params)
          .client_tokens.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetActorsActorIdClientTokensIdKey(
  params: Parameters<typeof client.actors>[0],
  params2: Parameters<ReturnType<typeof client.actors>['client_tokens']>[0],
) {
  return ['actors', '/actors/{actor_id}/client_tokens/{id}', params, params2] as const
}

export function useGetActorsActorIdClientTokensId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.actors>['client_tokens']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.actors>[0],
  params2: Parameters<ReturnType<typeof client.actors>['client_tokens']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.actors>['client_tokens']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.actors>['client_tokens']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActorsActorIdClientTokensIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.actors>['client_tokens']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .actors(params)
          .client_tokens(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActorsActorIdClientTokensId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.actors>['client_tokens']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.actors>[0],
  params2: Parameters<ReturnType<typeof client.actors>['client_tokens']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.actors>['client_tokens']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.actors>['client_tokens']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActorsActorIdClientTokensIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.actors>['client_tokens']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .actors(params)
          .client_tokens(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteActorsActorIdClientTokensIdKey() {
  return ['actors', '/actors/{actor_id}/client_tokens/{id}', 'DELETE'] as const
}

export function useDeleteActorsActorIdClientTokensId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.actors>['client_tokens']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.actors>[0],
  params2: Parameters<ReturnType<typeof client.actors>['client_tokens']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.actors>['client_tokens']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.actors>['client_tokens']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.actors>['client_tokens']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteActorsActorIdClientTokensIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.actors>['client_tokens']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.actors>['client_tokens']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.actors>['client_tokens']>['delete']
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
              ReturnType<ReturnType<typeof client.actors>['client_tokens']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.actors>['client_tokens']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .actors(params)
          .client_tokens(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetEmailOtpAuthProvidersKey(
  options?: Parameters<typeof client.email_otp_auth_providers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['email_otp_auth_providers', '/email_otp_auth_providers', keyArgs] as const
}

export function useGetEmailOtpAuthProviders<
  TError = Exclude<Awaited<ReturnType<typeof client.email_otp_auth_providers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.email_otp_auth_providers.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.email_otp_auth_providers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEmailOtpAuthProvidersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.email_otp_auth_providers.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.email_otp_auth_providers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEmailOtpAuthProviders<
  TError = Exclude<Awaited<ReturnType<typeof client.email_otp_auth_providers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.email_otp_auth_providers.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.email_otp_auth_providers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEmailOtpAuthProvidersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.email_otp_auth_providers.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.email_otp_auth_providers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEntraAuthProvidersKey(
  options?: Parameters<typeof client.entra_auth_providers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entra_auth_providers', '/entra_auth_providers', keyArgs] as const
}

export function useGetEntraAuthProviders<
  TError = Exclude<Awaited<ReturnType<typeof client.entra_auth_providers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.entra_auth_providers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.entra_auth_providers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEntraAuthProvidersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.entra_auth_providers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.entra_auth_providers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEntraAuthProviders<
  TError = Exclude<Awaited<ReturnType<typeof client.entra_auth_providers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.entra_auth_providers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.entra_auth_providers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEntraAuthProvidersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.entra_auth_providers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.entra_auth_providers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetIruPostureProvidersIdKey(
  params: Parameters<typeof client.iru_posture_providers>[0],
) {
  return ['iru_posture_providers', '/iru_posture_providers/{id}', params] as const
}

export function useGetIruPostureProvidersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.iru_posture_providers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.iru_posture_providers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.iru_posture_providers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.iru_posture_providers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIruPostureProvidersIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.iru_posture_providers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.iru_posture_providers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIruPostureProvidersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.iru_posture_providers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.iru_posture_providers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.iru_posture_providers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.iru_posture_providers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIruPostureProvidersIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.iru_posture_providers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.iru_posture_providers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutIruPostureProvidersIdKey() {
  return ['iru_posture_providers', '/iru_posture_providers/{id}', 'PUT'] as const
}

export function usePutIruPostureProvidersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.iru_posture_providers>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.iru_posture_providers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.iru_posture_providers>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.iru_posture_providers>['put']>[0]
        options?: Parameters<ReturnType<typeof client.iru_posture_providers>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutIruPostureProvidersIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.iru_posture_providers>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.iru_posture_providers>['put']>[0]
        options?: Parameters<ReturnType<typeof client.iru_posture_providers>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.iru_posture_providers>['put']>[0]
            options?: Parameters<ReturnType<typeof client.iru_posture_providers>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .iru_posture_providers(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteIruPostureProvidersIdKey() {
  return ['iru_posture_providers', '/iru_posture_providers/{id}', 'DELETE'] as const
}

export function useDeleteIruPostureProvidersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.iru_posture_providers>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.iru_posture_providers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.iru_posture_providers>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.iru_posture_providers>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.iru_posture_providers>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteIruPostureProvidersIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.iru_posture_providers>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.iru_posture_providers>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.iru_posture_providers>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.iru_posture_providers>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.iru_posture_providers>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .iru_posture_providers(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchIruPostureProvidersIdKey() {
  return ['iru_posture_providers', '/iru_posture_providers/{id}', 'PATCH'] as const
}

export function usePatchIruPostureProvidersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.iru_posture_providers>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.iru_posture_providers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.iru_posture_providers>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.iru_posture_providers>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.iru_posture_providers>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchIruPostureProvidersIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.iru_posture_providers>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.iru_posture_providers>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.iru_posture_providers>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.iru_posture_providers>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.iru_posture_providers>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .iru_posture_providers(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSitesKey(options?: Parameters<typeof client.sites.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sites', '/sites', keyArgs] as const
}

export function useGetSites<
  TError = Exclude<Awaited<ReturnType<typeof client.sites.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.sites.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.sites.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSitesKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.sites.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sites.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSites<
  TError = Exclude<Awaited<ReturnType<typeof client.sites.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.sites.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.sites.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSitesKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.sites.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sites.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSitesKey() {
  return ['sites', '/sites', 'POST'] as const
}

export function usePostSites<
  TError = Exclude<Awaited<ReturnType<typeof client.sites.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.sites.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.sites.post>[0]
      options?: Parameters<typeof client.sites.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSitesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.sites.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.sites.post>[0]
        options?: Parameters<typeof client.sites.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.sites.post>[0]
            options?: Parameters<typeof client.sites.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sites.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSitesIdKey(params: Parameters<typeof client.sites>[0]) {
  return ['sites', '/sites/{id}', params] as const
}

export function useGetSitesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sites>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.sites>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.sites>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.sites>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSitesIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.sites>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sites(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSitesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sites>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.sites>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.sites>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.sites>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSitesIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.sites>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sites(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutSitesIdKey() {
  return ['sites', '/sites/{id}', 'PUT'] as const
}

export function usePutSitesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sites>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.sites>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.sites>['put']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.sites>['put']>[0]
        options?: Parameters<ReturnType<typeof client.sites>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSitesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<ReturnType<typeof client.sites>['put']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.sites>['put']>[0]
        options?: Parameters<ReturnType<typeof client.sites>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.sites>['put']>[0]
            options?: Parameters<ReturnType<typeof client.sites>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.sites(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteSitesIdKey() {
  return ['sites', '/sites/{id}', 'DELETE'] as const
}

export function useDeleteSitesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sites>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.sites>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sites>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.sites>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.sites>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSitesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sites>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.sites>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.sites>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.sites>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.sites>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.sites(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchSitesIdKey() {
  return ['sites', '/sites/{id}', 'PATCH'] as const
}

export function usePatchSitesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sites>['patch']>>['error'], null>,
>(
  params: Parameters<typeof client.sites>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sites>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.sites>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.sites>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchSitesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sites>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.sites>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.sites>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.sites>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.sites>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.sites(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGoogleAuthProvidersKey(
  options?: Parameters<typeof client.google_auth_providers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['google_auth_providers', '/google_auth_providers', keyArgs] as const
}

export function useGetGoogleAuthProviders<
  TError = Exclude<Awaited<ReturnType<typeof client.google_auth_providers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.google_auth_providers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.google_auth_providers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGoogleAuthProvidersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.google_auth_providers.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.google_auth_providers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGoogleAuthProviders<
  TError = Exclude<Awaited<ReturnType<typeof client.google_auth_providers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.google_auth_providers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.google_auth_providers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGoogleAuthProvidersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.google_auth_providers.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.google_auth_providers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPoliciesIdKey(params: Parameters<typeof client.policies>[0]) {
  return ['policies', '/policies/{id}', params] as const
}

export function useGetPoliciesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.policies>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.policies>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.policies>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.policies>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetPoliciesIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.policies>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.policies(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPoliciesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.policies>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.policies>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.policies>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.policies>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetPoliciesIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.policies>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.policies(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutPoliciesIdKey() {
  return ['policies', '/policies/{id}', 'PUT'] as const
}

export function usePutPoliciesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.policies>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.policies>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.policies>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.policies>['put']>[0]
        options?: Parameters<ReturnType<typeof client.policies>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutPoliciesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.policies>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.policies>['put']>[0]
        options?: Parameters<ReturnType<typeof client.policies>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.policies>['put']>[0]
            options?: Parameters<ReturnType<typeof client.policies>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.policies(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeletePoliciesIdKey() {
  return ['policies', '/policies/{id}', 'DELETE'] as const
}

export function useDeletePoliciesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.policies>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.policies>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.policies>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.policies>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.policies>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeletePoliciesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.policies>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.policies>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.policies>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.policies>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.policies>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.policies(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchPoliciesIdKey() {
  return ['policies', '/policies/{id}', 'PATCH'] as const
}

export function usePatchPoliciesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.policies>['patch']>>['error'], null>,
>(
  params: Parameters<typeof client.policies>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.policies>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.policies>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.policies>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchPoliciesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.policies>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.policies>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.policies>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.policies>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.policies>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.policies(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetIntunePostureProvidersIdKey(
  params: Parameters<typeof client.intune_posture_providers>[0],
) {
  return ['intune_posture_providers', '/intune_posture_providers/{id}', params] as const
}

export function useGetIntunePostureProvidersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.intune_posture_providers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.intune_posture_providers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.intune_posture_providers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.intune_posture_providers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIntunePostureProvidersIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.intune_posture_providers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.intune_posture_providers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIntunePostureProvidersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.intune_posture_providers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.intune_posture_providers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.intune_posture_providers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.intune_posture_providers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIntunePostureProvidersIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.intune_posture_providers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.intune_posture_providers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutIntunePostureProvidersIdKey() {
  return ['intune_posture_providers', '/intune_posture_providers/{id}', 'PUT'] as const
}

export function usePutIntunePostureProvidersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.intune_posture_providers>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.intune_posture_providers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.intune_posture_providers>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.intune_posture_providers>['put']>[0]
        options?: Parameters<ReturnType<typeof client.intune_posture_providers>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutIntunePostureProvidersIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.intune_posture_providers>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.intune_posture_providers>['put']>[0]
        options?: Parameters<ReturnType<typeof client.intune_posture_providers>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.intune_posture_providers>['put']>[0]
            options?: Parameters<ReturnType<typeof client.intune_posture_providers>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .intune_posture_providers(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteIntunePostureProvidersIdKey() {
  return ['intune_posture_providers', '/intune_posture_providers/{id}', 'DELETE'] as const
}

export function useDeleteIntunePostureProvidersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.intune_posture_providers>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.intune_posture_providers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.intune_posture_providers>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.intune_posture_providers>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.intune_posture_providers>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteIntunePostureProvidersIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.intune_posture_providers>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.intune_posture_providers>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.intune_posture_providers>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.intune_posture_providers>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.intune_posture_providers>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .intune_posture_providers(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchIntunePostureProvidersIdKey() {
  return ['intune_posture_providers', '/intune_posture_providers/{id}', 'PATCH'] as const
}

export function usePatchIntunePostureProvidersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.intune_posture_providers>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.intune_posture_providers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.intune_posture_providers>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.intune_posture_providers>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.intune_posture_providers>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchIntunePostureProvidersIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.intune_posture_providers>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.intune_posture_providers>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.intune_posture_providers>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.intune_posture_providers>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.intune_posture_providers>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .intune_posture_providers(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetX509AuthProviderKey() {
  return ['x509_auth_provider', '/x509_auth_provider'] as const
}

export function useGetX509AuthProvider<
  TError = Exclude<Awaited<ReturnType<typeof client.x509_auth_provider.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.x509_auth_provider.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.x509_auth_provider.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetX509AuthProviderKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.x509_auth_provider.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.x509_auth_provider.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetX509AuthProvider<
  TError = Exclude<Awaited<ReturnType<typeof client.x509_auth_provider.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.x509_auth_provider.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.x509_auth_provider.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetX509AuthProviderKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.x509_auth_provider.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.x509_auth_provider.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetResourcesKey(options?: Parameters<typeof client.resources.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['resources', '/resources', keyArgs] as const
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
    enabled !== false
      ? customKey === undefined
        ? getGetResourcesKey(clientOptions)
        : customKey
      : null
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
    enabled !== false
      ? customKey === undefined
        ? getGetResourcesKey(clientOptions)
        : customKey
      : null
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

export function getPostResourcesKey() {
  return ['resources', '/resources', 'POST'] as const
}

export function usePostResources<
  TError = Exclude<Awaited<ReturnType<typeof client.resources.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.resources.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.resources.post>[0]
      options?: Parameters<typeof client.resources.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostResourcesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.resources.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.resources.post>[0]
        options?: Parameters<typeof client.resources.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.resources.post>[0]
            options?: Parameters<typeof client.resources.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.resources.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetActorsActorIdExternalIdentitiesIdKey(
  params: Parameters<typeof client.actors>[0],
  params2: Parameters<ReturnType<typeof client.actors>['external_identities']>[0],
) {
  return ['actors', '/actors/{actor_id}/external_identities/{id}', params, params2] as const
}

export function useGetActorsActorIdExternalIdentitiesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.actors>['external_identities']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.actors>[0],
  params2: Parameters<ReturnType<typeof client.actors>['external_identities']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.actors>['external_identities']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.actors>['external_identities']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActorsActorIdExternalIdentitiesIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.actors>['external_identities']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .actors(params)
          .external_identities(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActorsActorIdExternalIdentitiesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.actors>['external_identities']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.actors>[0],
  params2: Parameters<ReturnType<typeof client.actors>['external_identities']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.actors>['external_identities']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.actors>['external_identities']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActorsActorIdExternalIdentitiesIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.actors>['external_identities']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .actors(params)
          .external_identities(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteActorsActorIdExternalIdentitiesIdKey() {
  return ['actors', '/actors/{actor_id}/external_identities/{id}', 'DELETE'] as const
}

export function useDeleteActorsActorIdExternalIdentitiesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.actors>['external_identities']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.actors>[0],
  params2: Parameters<ReturnType<typeof client.actors>['external_identities']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.actors>['external_identities']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.actors>['external_identities']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.actors>['external_identities']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteActorsActorIdExternalIdentitiesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.actors>['external_identities']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.actors>['external_identities']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.actors>['external_identities']>['delete']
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
              ReturnType<ReturnType<typeof client.actors>['external_identities']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.actors>['external_identities']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .actors(params)
          .external_identities(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSentineloneDevicesKey(
  options?: Parameters<typeof client.sentinelone_devices.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sentinelone_devices', '/sentinelone_devices', keyArgs] as const
}

export function useGetSentineloneDevices<
  TError = Exclude<Awaited<ReturnType<typeof client.sentinelone_devices.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.sentinelone_devices.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.sentinelone_devices.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSentineloneDevicesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.sentinelone_devices.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sentinelone_devices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSentineloneDevices<
  TError = Exclude<Awaited<ReturnType<typeof client.sentinelone_devices.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.sentinelone_devices.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.sentinelone_devices.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSentineloneDevicesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.sentinelone_devices.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sentinelone_devices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOktaAuthProvidersKey(
  options?: Parameters<typeof client.okta_auth_providers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['okta_auth_providers', '/okta_auth_providers', keyArgs] as const
}

export function useGetOktaAuthProviders<
  TError = Exclude<Awaited<ReturnType<typeof client.okta_auth_providers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.okta_auth_providers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.okta_auth_providers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOktaAuthProvidersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.okta_auth_providers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.okta_auth_providers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOktaAuthProviders<
  TError = Exclude<Awaited<ReturnType<typeof client.okta_auth_providers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.okta_auth_providers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.okta_auth_providers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOktaAuthProvidersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.okta_auth_providers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.okta_auth_providers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetIntuneDevicesIdKey(params: Parameters<typeof client.intune_devices>[0]) {
  return ['intune_devices', '/intune_devices/{id}', params] as const
}

export function useGetIntuneDevicesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.intune_devices>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.intune_devices>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.intune_devices>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.intune_devices>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIntuneDevicesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.intune_devices>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.intune_devices(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIntuneDevicesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.intune_devices>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.intune_devices>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.intune_devices>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.intune_devices>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIntuneDevicesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.intune_devices>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.intune_devices(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSophosPostureProvidersKey(
  options?: Parameters<typeof client.sophos_posture_providers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sophos_posture_providers', '/sophos_posture_providers', keyArgs] as const
}

export function useGetSophosPostureProviders<
  TError = Exclude<Awaited<ReturnType<typeof client.sophos_posture_providers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sophos_posture_providers.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.sophos_posture_providers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSophosPostureProvidersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.sophos_posture_providers.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sophos_posture_providers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSophosPostureProviders<
  TError = Exclude<Awaited<ReturnType<typeof client.sophos_posture_providers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sophos_posture_providers.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.sophos_posture_providers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSophosPostureProvidersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.sophos_posture_providers.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sophos_posture_providers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDefenderPostureProvidersIdKey(
  params: Parameters<typeof client.defender_posture_providers>[0],
) {
  return ['defender_posture_providers', '/defender_posture_providers/{id}', params] as const
}

export function useGetDefenderPostureProvidersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.defender_posture_providers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.defender_posture_providers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.defender_posture_providers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.defender_posture_providers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDefenderPostureProvidersIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.defender_posture_providers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.defender_posture_providers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDefenderPostureProvidersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.defender_posture_providers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.defender_posture_providers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.defender_posture_providers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.defender_posture_providers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDefenderPostureProvidersIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.defender_posture_providers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.defender_posture_providers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutDefenderPostureProvidersIdKey() {
  return ['defender_posture_providers', '/defender_posture_providers/{id}', 'PUT'] as const
}

export function usePutDefenderPostureProvidersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.defender_posture_providers>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.defender_posture_providers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.defender_posture_providers>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.defender_posture_providers>['put']>[0]
        options?: Parameters<ReturnType<typeof client.defender_posture_providers>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutDefenderPostureProvidersIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.defender_posture_providers>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.defender_posture_providers>['put']>[0]
        options?: Parameters<ReturnType<typeof client.defender_posture_providers>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.defender_posture_providers>['put']>[0]
            options?: Parameters<ReturnType<typeof client.defender_posture_providers>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .defender_posture_providers(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteDefenderPostureProvidersIdKey() {
  return ['defender_posture_providers', '/defender_posture_providers/{id}', 'DELETE'] as const
}

export function useDeleteDefenderPostureProvidersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.defender_posture_providers>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.defender_posture_providers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.defender_posture_providers>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.defender_posture_providers>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.defender_posture_providers>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteDefenderPostureProvidersIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.defender_posture_providers>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.defender_posture_providers>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.defender_posture_providers>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.defender_posture_providers>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.defender_posture_providers>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .defender_posture_providers(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchDefenderPostureProvidersIdKey() {
  return ['defender_posture_providers', '/defender_posture_providers/{id}', 'PATCH'] as const
}

export function usePatchDefenderPostureProvidersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.defender_posture_providers>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.defender_posture_providers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.defender_posture_providers>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.defender_posture_providers>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.defender_posture_providers>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchDefenderPostureProvidersIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.defender_posture_providers>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.defender_posture_providers>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.defender_posture_providers>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.defender_posture_providers>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.defender_posture_providers>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .defender_posture_providers(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetIntunePostureProvidersKey(
  options?: Parameters<typeof client.intune_posture_providers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['intune_posture_providers', '/intune_posture_providers', keyArgs] as const
}

export function useGetIntunePostureProviders<
  TError = Exclude<Awaited<ReturnType<typeof client.intune_posture_providers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.intune_posture_providers.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.intune_posture_providers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIntunePostureProvidersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.intune_posture_providers.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.intune_posture_providers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIntunePostureProviders<
  TError = Exclude<Awaited<ReturnType<typeof client.intune_posture_providers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.intune_posture_providers.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.intune_posture_providers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIntunePostureProvidersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.intune_posture_providers.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.intune_posture_providers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGroupsGroupIdMembershipsKey(
  params: Parameters<typeof client.groups>[0],
  options?: Parameters<ReturnType<typeof client.groups>['memberships']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['groups', '/groups/{group_id}/memberships', params, keyArgs] as const
}

export function useGetGroupsGroupIdMemberships<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['memberships']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.groups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.groups>['memberships']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.groups>['memberships']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGroupsGroupIdMembershipsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.groups>['memberships']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.groups(params).memberships.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGroupsGroupIdMemberships<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['memberships']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.groups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.groups>['memberships']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.groups>['memberships']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGroupsGroupIdMembershipsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.groups>['memberships']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.groups(params).memberships.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutGroupsGroupIdMembershipsKey() {
  return ['groups', '/groups/{group_id}/memberships', 'PUT'] as const
}

export function usePutGroupsGroupIdMemberships<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['memberships']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.groups>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.groups>['memberships']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.groups>['memberships']['put']>[0]
        options?: Parameters<ReturnType<typeof client.groups>['memberships']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutGroupsGroupIdMembershipsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.groups>['memberships']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.groups>['memberships']['put']>[0]
        options?: Parameters<ReturnType<typeof client.groups>['memberships']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.groups>['memberships']['put']>[0]
            options?: Parameters<ReturnType<typeof client.groups>['memberships']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.groups(params).memberships.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchGroupsGroupIdMembershipsKey() {
  return ['groups', '/groups/{group_id}/memberships', 'PATCH'] as const
}

export function usePatchGroupsGroupIdMemberships<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['memberships']['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.groups>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.groups>['memberships']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.groups>['memberships']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.groups>['memberships']['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchGroupsGroupIdMembershipsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.groups>['memberships']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.groups>['memberships']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.groups>['memberships']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.groups>['memberships']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.groups>['memberships']['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.groups(params).memberships.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGoogleDirectoriesKey(
  options?: Parameters<typeof client.google_directories.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['google_directories', '/google_directories', keyArgs] as const
}

export function useGetGoogleDirectories<
  TError = Exclude<Awaited<ReturnType<typeof client.google_directories.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.google_directories.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.google_directories.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGoogleDirectoriesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.google_directories.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.google_directories.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGoogleDirectories<
  TError = Exclude<Awaited<ReturnType<typeof client.google_directories.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.google_directories.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.google_directories.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGoogleDirectoriesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.google_directories.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.google_directories.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSentineloneDevicesSentineloneAgentKey(
  params: Parameters<typeof client.sentinelone_devices>[0],
) {
  return ['sentinelone_devices', '/sentinelone_devices/{sentinelone_agent}', params] as const
}

export function useGetSentineloneDevicesSentineloneAgent<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sentinelone_devices>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sentinelone_devices>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sentinelone_devices>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.sentinelone_devices>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSentineloneDevicesSentineloneAgentKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sentinelone_devices>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sentinelone_devices(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSentineloneDevicesSentineloneAgent<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sentinelone_devices>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sentinelone_devices>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sentinelone_devices>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.sentinelone_devices>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSentineloneDevicesSentineloneAgentKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sentinelone_devices>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sentinelone_devices(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSantaPostureProvidersIdKey(
  params: Parameters<typeof client.santa_posture_providers>[0],
) {
  return ['santa_posture_providers', '/santa_posture_providers/{id}', params] as const
}

export function useGetSantaPostureProvidersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.santa_posture_providers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.santa_posture_providers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.santa_posture_providers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.santa_posture_providers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSantaPostureProvidersIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.santa_posture_providers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.santa_posture_providers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSantaPostureProvidersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.santa_posture_providers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.santa_posture_providers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.santa_posture_providers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.santa_posture_providers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSantaPostureProvidersIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.santa_posture_providers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.santa_posture_providers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutSantaPostureProvidersIdKey() {
  return ['santa_posture_providers', '/santa_posture_providers/{id}', 'PUT'] as const
}

export function usePutSantaPostureProvidersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.santa_posture_providers>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.santa_posture_providers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.santa_posture_providers>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.santa_posture_providers>['put']>[0]
        options?: Parameters<ReturnType<typeof client.santa_posture_providers>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSantaPostureProvidersIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.santa_posture_providers>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.santa_posture_providers>['put']>[0]
        options?: Parameters<ReturnType<typeof client.santa_posture_providers>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.santa_posture_providers>['put']>[0]
            options?: Parameters<ReturnType<typeof client.santa_posture_providers>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .santa_posture_providers(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteSantaPostureProvidersIdKey() {
  return ['santa_posture_providers', '/santa_posture_providers/{id}', 'DELETE'] as const
}

export function useDeleteSantaPostureProvidersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.santa_posture_providers>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.santa_posture_providers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.santa_posture_providers>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.santa_posture_providers>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.santa_posture_providers>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSantaPostureProvidersIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.santa_posture_providers>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.santa_posture_providers>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.santa_posture_providers>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.santa_posture_providers>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.santa_posture_providers>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .santa_posture_providers(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchSantaPostureProvidersIdKey() {
  return ['santa_posture_providers', '/santa_posture_providers/{id}', 'PATCH'] as const
}

export function usePatchSantaPostureProvidersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.santa_posture_providers>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.santa_posture_providers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.santa_posture_providers>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.santa_posture_providers>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.santa_posture_providers>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchSantaPostureProvidersIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.santa_posture_providers>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.santa_posture_providers>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.santa_posture_providers>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.santa_posture_providers>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.santa_posture_providers>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .santa_posture_providers(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGoogleDirectoriesIdKey(
  params: Parameters<typeof client.google_directories>[0],
) {
  return ['google_directories', '/google_directories/{id}', params] as const
}

export function useGetGoogleDirectoriesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.google_directories>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.google_directories>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.google_directories>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.google_directories>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGoogleDirectoriesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.google_directories>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.google_directories(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGoogleDirectoriesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.google_directories>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.google_directories>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.google_directories>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.google_directories>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGoogleDirectoriesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.google_directories>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.google_directories(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSantaDevicesKey(options?: Parameters<typeof client.santa_devices.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['santa_devices', '/santa_devices', keyArgs] as const
}

export function useGetSantaDevices<
  TError = Exclude<Awaited<ReturnType<typeof client.santa_devices.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.santa_devices.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.santa_devices.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSantaDevicesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.santa_devices.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.santa_devices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSantaDevices<
  TError = Exclude<Awaited<ReturnType<typeof client.santa_devices.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.santa_devices.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.santa_devices.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSantaDevicesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.santa_devices.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.santa_devices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutClientsIdUnverifyKey() {
  return ['clients', '/clients/{id}/unverify', 'PUT'] as const
}

export function usePutClientsIdUnverify<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.clients>['unverify']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.clients>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.clients>['unverify']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.clients>['unverify']['put']>[0]
        options?: Parameters<ReturnType<typeof client.clients>['unverify']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutClientsIdUnverifyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.clients>['unverify']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.clients>['unverify']['put']>[0]
        options?: Parameters<ReturnType<typeof client.clients>['unverify']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.clients>['unverify']['put']>[0]
            options?: Parameters<ReturnType<typeof client.clients>['unverify']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.clients(params).unverify.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetResourcesIdKey(params: Parameters<typeof client.resources>[0]) {
  return ['resources', '/resources/{id}', params] as const
}

export function useGetResourcesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.resources>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.resources>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.resources>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.resources>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetResourcesIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.resources>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.resources(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetResourcesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.resources>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.resources>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.resources>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.resources>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetResourcesIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.resources>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.resources(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutResourcesIdKey() {
  return ['resources', '/resources/{id}', 'PUT'] as const
}

export function usePutResourcesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.resources>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.resources>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.resources>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.resources>['put']>[0]
        options?: Parameters<ReturnType<typeof client.resources>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutResourcesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.resources>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.resources>['put']>[0]
        options?: Parameters<ReturnType<typeof client.resources>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.resources>['put']>[0]
            options?: Parameters<ReturnType<typeof client.resources>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.resources(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteResourcesIdKey() {
  return ['resources', '/resources/{id}', 'DELETE'] as const
}

export function useDeleteResourcesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.resources>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.resources>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.resources>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.resources>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.resources>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteResourcesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.resources>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.resources>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.resources>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.resources>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.resources>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.resources(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchResourcesIdKey() {
  return ['resources', '/resources/{id}', 'PATCH'] as const
}

export function usePatchResourcesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.resources>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.resources>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.resources>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.resources>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.resources>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchResourcesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.resources>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.resources>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.resources>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.resources>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.resources>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.resources(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetEntraDirectoriesKey(
  options?: Parameters<typeof client.entra_directories.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entra_directories', '/entra_directories', keyArgs] as const
}

export function useGetEntraDirectories<
  TError = Exclude<Awaited<ReturnType<typeof client.entra_directories.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.entra_directories.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.entra_directories.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEntraDirectoriesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.entra_directories.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.entra_directories.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEntraDirectories<
  TError = Exclude<Awaited<ReturnType<typeof client.entra_directories.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.entra_directories.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.entra_directories.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEntraDirectoriesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.entra_directories.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.entra_directories.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEntraAuthProvidersIdKey(
  params: Parameters<typeof client.entra_auth_providers>[0],
) {
  return ['entra_auth_providers', '/entra_auth_providers/{id}', params] as const
}

export function useGetEntraAuthProvidersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.entra_auth_providers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.entra_auth_providers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.entra_auth_providers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.entra_auth_providers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEntraAuthProvidersIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.entra_auth_providers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.entra_auth_providers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEntraAuthProvidersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.entra_auth_providers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.entra_auth_providers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.entra_auth_providers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.entra_auth_providers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEntraAuthProvidersIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.entra_auth_providers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.entra_auth_providers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetClientsKey(options?: Parameters<typeof client.clients.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['clients', '/clients', keyArgs] as const
}

export function useGetClients<
  TError = Exclude<Awaited<ReturnType<typeof client.clients.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.clients.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.clients.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetClientsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.clients.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.clients.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetClients<
  TError = Exclude<Awaited<ReturnType<typeof client.clients.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.clients.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.clients.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetClientsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.clients.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.clients.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAccountKey() {
  return ['account', '/account'] as const
}

export function useGetAccount<
  TError = Exclude<Awaited<ReturnType<typeof client.account.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.account.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.account.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAccountKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.account.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.account.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccount<
  TError = Exclude<Awaited<ReturnType<typeof client.account.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.account.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.account.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAccountKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.account.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.account.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSophosDevicesIdKey(params: Parameters<typeof client.sophos_devices>[0]) {
  return ['sophos_devices', '/sophos_devices/{id}', params] as const
}

export function useGetSophosDevicesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sophos_devices>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sophos_devices>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sophos_devices>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.sophos_devices>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSophosDevicesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sophos_devices>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sophos_devices(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSophosDevicesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sophos_devices>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sophos_devices>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sophos_devices>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.sophos_devices>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSophosDevicesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sophos_devices>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sophos_devices(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSitesSiteIdGatewayTokensKey() {
  return ['sites', '/sites/{site_id}/gateway_tokens', 'POST'] as const
}

export function usePostSitesSiteIdGatewayTokens<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['gateway_tokens']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sites>['gateway_tokens']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.sites>['gateway_tokens']['post']>[0]
        options?: Parameters<ReturnType<typeof client.sites>['gateway_tokens']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSitesSiteIdGatewayTokensKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sites>['gateway_tokens']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.sites>['gateway_tokens']['post']>[0]
        options?: Parameters<ReturnType<typeof client.sites>['gateway_tokens']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.sites>['gateway_tokens']['post']>[0]
            options?: Parameters<ReturnType<typeof client.sites>['gateway_tokens']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .sites(params)
          .gateway_tokens.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteSitesSiteIdGatewayTokensKey() {
  return ['sites', '/sites/{site_id}/gateway_tokens', 'DELETE'] as const
}

export function useDeleteSitesSiteIdGatewayTokens<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['gateway_tokens']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sites>['gateway_tokens']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.sites>['gateway_tokens']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.sites>['gateway_tokens']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSitesSiteIdGatewayTokensKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sites>['gateway_tokens']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.sites>['gateway_tokens']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.sites>['gateway_tokens']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.sites>['gateway_tokens']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.sites>['gateway_tokens']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .sites(params)
          .gateway_tokens.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetIruDevicesIdKey(params: Parameters<typeof client.iru_devices>[0]) {
  return ['iru_devices', '/iru_devices/{id}', params] as const
}

export function useGetIruDevicesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.iru_devices>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.iru_devices>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.iru_devices>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.iru_devices>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetIruDevicesIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.iru_devices>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.iru_devices(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIruDevicesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.iru_devices>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.iru_devices>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.iru_devices>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.iru_devices>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetIruDevicesIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.iru_devices>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.iru_devices(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetIntuneDevicesKey(options?: Parameters<typeof client.intune_devices.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['intune_devices', '/intune_devices', keyArgs] as const
}

export function useGetIntuneDevices<
  TError = Exclude<Awaited<ReturnType<typeof client.intune_devices.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.intune_devices.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.intune_devices.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIntuneDevicesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.intune_devices.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.intune_devices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIntuneDevices<
  TError = Exclude<Awaited<ReturnType<typeof client.intune_devices.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.intune_devices.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.intune_devices.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIntuneDevicesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.intune_devices.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.intune_devices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetResourcesResourceIdPoolMembersKey(
  params: Parameters<typeof client.resources>[0],
  options?: Parameters<ReturnType<typeof client.resources>['pool_members']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['resources', '/resources/{resource_id}/pool_members', params, keyArgs] as const
}

export function useGetResourcesResourceIdPoolMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.resources>['pool_members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.resources>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.resources>['pool_members']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.resources>['pool_members']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetResourcesResourceIdPoolMembersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.resources>['pool_members']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.resources(params).pool_members.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetResourcesResourceIdPoolMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.resources>['pool_members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.resources>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.resources>['pool_members']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.resources>['pool_members']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetResourcesResourceIdPoolMembersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.resources>['pool_members']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.resources(params).pool_members.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutResourcesResourceIdPoolMembersKey() {
  return ['resources', '/resources/{resource_id}/pool_members', 'PUT'] as const
}

export function usePutResourcesResourceIdPoolMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.resources>['pool_members']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.resources>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.resources>['pool_members']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.resources>['pool_members']['put']>[0]
        options?: Parameters<ReturnType<typeof client.resources>['pool_members']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutResourcesResourceIdPoolMembersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.resources>['pool_members']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.resources>['pool_members']['put']>[0]
        options?: Parameters<ReturnType<typeof client.resources>['pool_members']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.resources>['pool_members']['put']>[0]
            options?: Parameters<ReturnType<typeof client.resources>['pool_members']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .resources(params)
          .pool_members.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchResourcesResourceIdPoolMembersKey() {
  return ['resources', '/resources/{resource_id}/pool_members', 'PATCH'] as const
}

export function usePatchResourcesResourceIdPoolMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.resources>['pool_members']['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.resources>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.resources>['pool_members']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.resources>['pool_members']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.resources>['pool_members']['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchResourcesResourceIdPoolMembersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.resources>['pool_members']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.resources>['pool_members']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.resources>['pool_members']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.resources>['pool_members']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.resources>['pool_members']['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .resources(params)
          .pool_members.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGithubAuthProvidersKey(
  options?: Parameters<typeof client.github_auth_providers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['github_auth_providers', '/github_auth_providers', keyArgs] as const
}

export function useGetGithubAuthProviders<
  TError = Exclude<Awaited<ReturnType<typeof client.github_auth_providers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.github_auth_providers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.github_auth_providers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGithubAuthProvidersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.github_auth_providers.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.github_auth_providers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGithubAuthProviders<
  TError = Exclude<Awaited<ReturnType<typeof client.github_auth_providers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.github_auth_providers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.github_auth_providers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGithubAuthProvidersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.github_auth_providers.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.github_auth_providers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEntraDirectoriesIdKey(
  params: Parameters<typeof client.entra_directories>[0],
) {
  return ['entra_directories', '/entra_directories/{id}', params] as const
}

export function useGetEntraDirectoriesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.entra_directories>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.entra_directories>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.entra_directories>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.entra_directories>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEntraDirectoriesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.entra_directories>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.entra_directories(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEntraDirectoriesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.entra_directories>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.entra_directories>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.entra_directories>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.entra_directories>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEntraDirectoriesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.entra_directories>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.entra_directories(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSentinelonePostureProvidersIdKey(
  params: Parameters<typeof client.sentinelone_posture_providers>[0],
) {
  return ['sentinelone_posture_providers', '/sentinelone_posture_providers/{id}', params] as const
}

export function useGetSentinelonePostureProvidersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sentinelone_posture_providers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sentinelone_posture_providers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sentinelone_posture_providers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.sentinelone_posture_providers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSentinelonePostureProvidersIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sentinelone_posture_providers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .sentinelone_posture_providers(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSentinelonePostureProvidersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sentinelone_posture_providers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sentinelone_posture_providers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sentinelone_posture_providers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.sentinelone_posture_providers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSentinelonePostureProvidersIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sentinelone_posture_providers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .sentinelone_posture_providers(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutSentinelonePostureProvidersIdKey() {
  return ['sentinelone_posture_providers', '/sentinelone_posture_providers/{id}', 'PUT'] as const
}

export function usePutSentinelonePostureProvidersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sentinelone_posture_providers>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sentinelone_posture_providers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sentinelone_posture_providers>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.sentinelone_posture_providers>['put']>[0]
        options?: Parameters<ReturnType<typeof client.sentinelone_posture_providers>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSentinelonePostureProvidersIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sentinelone_posture_providers>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.sentinelone_posture_providers>['put']>[0]
        options?: Parameters<ReturnType<typeof client.sentinelone_posture_providers>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.sentinelone_posture_providers>['put']>[0]
            options?: Parameters<ReturnType<typeof client.sentinelone_posture_providers>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .sentinelone_posture_providers(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteSentinelonePostureProvidersIdKey() {
  return ['sentinelone_posture_providers', '/sentinelone_posture_providers/{id}', 'DELETE'] as const
}

export function useDeleteSentinelonePostureProvidersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sentinelone_posture_providers>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sentinelone_posture_providers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sentinelone_posture_providers>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.sentinelone_posture_providers>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.sentinelone_posture_providers>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSentinelonePostureProvidersIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sentinelone_posture_providers>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.sentinelone_posture_providers>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.sentinelone_posture_providers>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.sentinelone_posture_providers>['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.sentinelone_posture_providers>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .sentinelone_posture_providers(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchSentinelonePostureProvidersIdKey() {
  return ['sentinelone_posture_providers', '/sentinelone_posture_providers/{id}', 'PATCH'] as const
}

export function usePatchSentinelonePostureProvidersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sentinelone_posture_providers>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sentinelone_posture_providers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sentinelone_posture_providers>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.sentinelone_posture_providers>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.sentinelone_posture_providers>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchSentinelonePostureProvidersIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sentinelone_posture_providers>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.sentinelone_posture_providers>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.sentinelone_posture_providers>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.sentinelone_posture_providers>['patch']>[0]
            options?: Parameters<
              ReturnType<typeof client.sentinelone_posture_providers>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .sentinelone_posture_providers(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetEmailOtpAuthProvidersIdKey(
  params: Parameters<typeof client.email_otp_auth_providers>[0],
) {
  return ['email_otp_auth_providers', '/email_otp_auth_providers/{id}', params] as const
}

export function useGetEmailOtpAuthProvidersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.email_otp_auth_providers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.email_otp_auth_providers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.email_otp_auth_providers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.email_otp_auth_providers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEmailOtpAuthProvidersIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.email_otp_auth_providers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.email_otp_auth_providers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEmailOtpAuthProvidersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.email_otp_auth_providers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.email_otp_auth_providers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.email_otp_auth_providers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.email_otp_auth_providers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEmailOtpAuthProvidersIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.email_otp_auth_providers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.email_otp_auth_providers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOktaDirectoriesIdKey(params: Parameters<typeof client.okta_directories>[0]) {
  return ['okta_directories', '/okta_directories/{id}', params] as const
}

export function useGetOktaDirectoriesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.okta_directories>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.okta_directories>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.okta_directories>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.okta_directories>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOktaDirectoriesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.okta_directories>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.okta_directories(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOktaDirectoriesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.okta_directories>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.okta_directories>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.okta_directories>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.okta_directories>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOktaDirectoriesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.okta_directories>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.okta_directories(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetIruDevicesKey(options?: Parameters<typeof client.iru_devices.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['iru_devices', '/iru_devices', keyArgs] as const
}

export function useGetIruDevices<
  TError = Exclude<Awaited<ReturnType<typeof client.iru_devices.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.iru_devices.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.iru_devices.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIruDevicesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.iru_devices.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.iru_devices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIruDevices<
  TError = Exclude<Awaited<ReturnType<typeof client.iru_devices.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.iru_devices.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.iru_devices.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIruDevicesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.iru_devices.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.iru_devices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGroupsIdKey(params: Parameters<typeof client.groups>[0]) {
  return ['groups', '/groups/{id}', params] as const
}

export function useGetGroupsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.groups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.groups>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetGroupsIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.groups(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGroupsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.groups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.groups>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetGroupsIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.groups(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutGroupsIdKey() {
  return ['groups', '/groups/{id}', 'PUT'] as const
}

export function usePutGroupsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.groups>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.groups>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.groups>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.groups>['put']>[0]
        options?: Parameters<ReturnType<typeof client.groups>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutGroupsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.groups>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.groups>['put']>[0]
        options?: Parameters<ReturnType<typeof client.groups>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.groups>['put']>[0]
            options?: Parameters<ReturnType<typeof client.groups>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.groups(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteGroupsIdKey() {
  return ['groups', '/groups/{id}', 'DELETE'] as const
}

export function useDeleteGroupsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.groups>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.groups>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.groups>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.groups>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.groups>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteGroupsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.groups>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.groups>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.groups>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.groups>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.groups>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.groups(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchGroupsIdKey() {
  return ['groups', '/groups/{id}', 'PATCH'] as const
}

export function usePatchGroupsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.groups>['patch']>>['error'], null>,
>(
  params: Parameters<typeof client.groups>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.groups>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.groups>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.groups>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchGroupsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.groups>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.groups>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.groups>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.groups>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.groups>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.groups(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetLogsLogIdKey(params: Parameters<typeof client.logs>[0]) {
  return ['logs', '/logs/{log_id}', params] as const
}

export function useGetLogsLogId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.logs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.logs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.logs>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.logs>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetLogsLogIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.logs>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.logs(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLogsLogId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.logs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.logs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.logs>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.logs>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetLogsLogIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.logs>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.logs(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOidcAuthProvidersIdKey(
  params: Parameters<typeof client.oidc_auth_providers>[0],
) {
  return ['oidc_auth_providers', '/oidc_auth_providers/{id}', params] as const
}

export function useGetOidcAuthProvidersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.oidc_auth_providers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.oidc_auth_providers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.oidc_auth_providers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.oidc_auth_providers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOidcAuthProvidersIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.oidc_auth_providers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.oidc_auth_providers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOidcAuthProvidersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.oidc_auth_providers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.oidc_auth_providers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.oidc_auth_providers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.oidc_auth_providers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOidcAuthProvidersIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.oidc_auth_providers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.oidc_auth_providers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSitesSiteIdGatewaysKey(
  params: Parameters<typeof client.sites>[0],
  options?: Parameters<ReturnType<typeof client.sites>['gateways']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sites', '/sites/{site_id}/gateways', params, keyArgs] as const
}

export function useGetSitesSiteIdGateways<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['gateways']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sites>['gateways']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.sites>['gateways']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSitesSiteIdGatewaysKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sites>['gateways']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sites(params).gateways.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSitesSiteIdGateways<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['gateways']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sites>['gateways']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.sites>['gateways']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSitesSiteIdGatewaysKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sites>['gateways']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sites(params).gateways.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSitesSiteIdGatewaysKey() {
  return ['sites', '/sites/{site_id}/gateways', 'POST'] as const
}

export function usePostSitesSiteIdGateways<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['gateways']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sites>['gateways']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.sites>['gateways']['post']>[0]
        options?: Parameters<ReturnType<typeof client.sites>['gateways']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSitesSiteIdGatewaysKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sites>['gateways']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.sites>['gateways']['post']>[0]
        options?: Parameters<ReturnType<typeof client.sites>['gateways']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.sites>['gateways']['post']>[0]
            options?: Parameters<ReturnType<typeof client.sites>['gateways']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.sites(params).gateways.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDefenderDevicesKey(
  options?: Parameters<typeof client.defender_devices.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['defender_devices', '/defender_devices', keyArgs] as const
}

export function useGetDefenderDevices<
  TError = Exclude<Awaited<ReturnType<typeof client.defender_devices.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.defender_devices.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.defender_devices.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDefenderDevicesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.defender_devices.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.defender_devices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDefenderDevices<
  TError = Exclude<Awaited<ReturnType<typeof client.defender_devices.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.defender_devices.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.defender_devices.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDefenderDevicesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.defender_devices.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.defender_devices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPoliciesKey(options?: Parameters<typeof client.policies.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['policies', '/policies', keyArgs] as const
}

export function useGetPolicies<
  TError = Exclude<Awaited<ReturnType<typeof client.policies.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.policies.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.policies.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPoliciesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.policies.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.policies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPolicies<
  TError = Exclude<Awaited<ReturnType<typeof client.policies.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.policies.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.policies.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPoliciesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.policies.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.policies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostPoliciesKey() {
  return ['policies', '/policies', 'POST'] as const
}

export function usePostPolicies<
  TError = Exclude<Awaited<ReturnType<typeof client.policies.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.policies.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.policies.post>[0]
      options?: Parameters<typeof client.policies.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPoliciesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.policies.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.policies.post>[0]
        options?: Parameters<typeof client.policies.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.policies.post>[0]
            options?: Parameters<typeof client.policies.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.policies.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetLogsKey(options: Parameters<typeof client.logs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['logs', '/logs', keyArgs] as const
}

export function useGetLogs<
  TError = Exclude<Awaited<ReturnType<typeof client.logs.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.logs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.logs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetLogsKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.logs.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.logs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLogs<
  TError = Exclude<Awaited<ReturnType<typeof client.logs.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.logs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.logs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetLogsKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.logs.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.logs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSophosDevicesKey(options?: Parameters<typeof client.sophos_devices.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sophos_devices', '/sophos_devices', keyArgs] as const
}

export function useGetSophosDevices<
  TError = Exclude<Awaited<ReturnType<typeof client.sophos_devices.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.sophos_devices.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.sophos_devices.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSophosDevicesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.sophos_devices.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sophos_devices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSophosDevices<
  TError = Exclude<Awaited<ReturnType<typeof client.sophos_devices.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.sophos_devices.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.sophos_devices.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSophosDevicesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.sophos_devices.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sophos_devices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetActorsKey(options?: Parameters<typeof client.actors.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['actors', '/actors', keyArgs] as const
}

export function useGetActors<
  TError = Exclude<Awaited<ReturnType<typeof client.actors.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.actors.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.actors.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActorsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.actors.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.actors.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActors<
  TError = Exclude<Awaited<ReturnType<typeof client.actors.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.actors.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.actors.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActorsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.actors.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.actors.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActorsKey() {
  return ['actors', '/actors', 'POST'] as const
}

export function usePostActors<
  TError = Exclude<Awaited<ReturnType<typeof client.actors.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.actors.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.actors.post>[0]
      options?: Parameters<typeof client.actors.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActorsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.actors.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.actors.post>[0]
        options?: Parameters<typeof client.actors.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.actors.post>[0]
            options?: Parameters<typeof client.actors.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.actors.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOktaDirectoriesKey(
  options?: Parameters<typeof client.okta_directories.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['okta_directories', '/okta_directories', keyArgs] as const
}

export function useGetOktaDirectories<
  TError = Exclude<Awaited<ReturnType<typeof client.okta_directories.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.okta_directories.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.okta_directories.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOktaDirectoriesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.okta_directories.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.okta_directories.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOktaDirectories<
  TError = Exclude<Awaited<ReturnType<typeof client.okta_directories.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.okta_directories.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.okta_directories.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOktaDirectoriesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.okta_directories.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.okta_directories.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSantaDevicesIdKey(params: Parameters<typeof client.santa_devices>[0]) {
  return ['santa_devices', '/santa_devices/{id}', params] as const
}

export function useGetSantaDevicesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.santa_devices>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.santa_devices>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.santa_devices>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.santa_devices>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSantaDevicesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.santa_devices>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.santa_devices(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSantaDevicesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.santa_devices>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.santa_devices>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.santa_devices>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.santa_devices>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSantaDevicesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.santa_devices>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.santa_devices(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetIruPostureProvidersKey(
  options?: Parameters<typeof client.iru_posture_providers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['iru_posture_providers', '/iru_posture_providers', keyArgs] as const
}

export function useGetIruPostureProviders<
  TError = Exclude<Awaited<ReturnType<typeof client.iru_posture_providers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.iru_posture_providers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.iru_posture_providers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIruPostureProvidersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.iru_posture_providers.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.iru_posture_providers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIruPostureProviders<
  TError = Exclude<Awaited<ReturnType<typeof client.iru_posture_providers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.iru_posture_providers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.iru_posture_providers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIruPostureProvidersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.iru_posture_providers.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.iru_posture_providers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOktaAuthProvidersIdKey(
  params: Parameters<typeof client.okta_auth_providers>[0],
) {
  return ['okta_auth_providers', '/okta_auth_providers/{id}', params] as const
}

export function useGetOktaAuthProvidersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.okta_auth_providers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.okta_auth_providers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.okta_auth_providers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.okta_auth_providers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOktaAuthProvidersIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.okta_auth_providers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.okta_auth_providers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOktaAuthProvidersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.okta_auth_providers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.okta_auth_providers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.okta_auth_providers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.okta_auth_providers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOktaAuthProvidersIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.okta_auth_providers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.okta_auth_providers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDefenderDevicesDefenderDeviceKey(
  params: Parameters<typeof client.defender_devices>[0],
) {
  return ['defender_devices', '/defender_devices/{defender_device}', params] as const
}

export function useGetDefenderDevicesDefenderDevice<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.defender_devices>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.defender_devices>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.defender_devices>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.defender_devices>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDefenderDevicesDefenderDeviceKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.defender_devices>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.defender_devices(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDefenderDevicesDefenderDevice<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.defender_devices>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.defender_devices>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.defender_devices>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.defender_devices>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDefenderDevicesDefenderDeviceKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.defender_devices>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.defender_devices(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSophosPostureProvidersIdKey(
  params: Parameters<typeof client.sophos_posture_providers>[0],
) {
  return ['sophos_posture_providers', '/sophos_posture_providers/{id}', params] as const
}

export function useGetSophosPostureProvidersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sophos_posture_providers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sophos_posture_providers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sophos_posture_providers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.sophos_posture_providers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSophosPostureProvidersIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sophos_posture_providers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sophos_posture_providers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSophosPostureProvidersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sophos_posture_providers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sophos_posture_providers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sophos_posture_providers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.sophos_posture_providers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSophosPostureProvidersIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sophos_posture_providers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sophos_posture_providers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutSophosPostureProvidersIdKey() {
  return ['sophos_posture_providers', '/sophos_posture_providers/{id}', 'PUT'] as const
}

export function usePutSophosPostureProvidersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sophos_posture_providers>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sophos_posture_providers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sophos_posture_providers>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.sophos_posture_providers>['put']>[0]
        options?: Parameters<ReturnType<typeof client.sophos_posture_providers>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSophosPostureProvidersIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sophos_posture_providers>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.sophos_posture_providers>['put']>[0]
        options?: Parameters<ReturnType<typeof client.sophos_posture_providers>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.sophos_posture_providers>['put']>[0]
            options?: Parameters<ReturnType<typeof client.sophos_posture_providers>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .sophos_posture_providers(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteSophosPostureProvidersIdKey() {
  return ['sophos_posture_providers', '/sophos_posture_providers/{id}', 'DELETE'] as const
}

export function useDeleteSophosPostureProvidersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sophos_posture_providers>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sophos_posture_providers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sophos_posture_providers>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.sophos_posture_providers>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.sophos_posture_providers>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSophosPostureProvidersIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sophos_posture_providers>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.sophos_posture_providers>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.sophos_posture_providers>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.sophos_posture_providers>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.sophos_posture_providers>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .sophos_posture_providers(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchSophosPostureProvidersIdKey() {
  return ['sophos_posture_providers', '/sophos_posture_providers/{id}', 'PATCH'] as const
}

export function usePatchSophosPostureProvidersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sophos_posture_providers>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sophos_posture_providers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sophos_posture_providers>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.sophos_posture_providers>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.sophos_posture_providers>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchSophosPostureProvidersIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sophos_posture_providers>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.sophos_posture_providers>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.sophos_posture_providers>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.sophos_posture_providers>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.sophos_posture_providers>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .sophos_posture_providers(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSitesSiteIdGatewaysGatewayIdTokenRotateKey() {
  return ['sites', '/sites/{site_id}/gateways/{gateway_id}/token/rotate', 'POST'] as const
}

export function usePostSitesSiteIdGatewaysGatewayIdTokenRotate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sites>['gateways']>['token']['rotate']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['gateways']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.sites>['gateways']>['token']['rotate']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.sites>['gateways']>['token']['rotate']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.sites>['gateways']>['token']['rotate']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSitesSiteIdGatewaysGatewayIdTokenRotateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.sites>['gateways']>['token']['rotate']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.sites>['gateways']>['token']['rotate']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.sites>['gateways']>['token']['rotate']['post']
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
              ReturnType<ReturnType<typeof client.sites>['gateways']>['token']['rotate']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.sites>['gateways']>['token']['rotate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .sites(params)
          .gateways(params2)
          .token.rotate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSitesSiteIdGatewaysGatewayIdTokenKey() {
  return ['sites', '/sites/{site_id}/gateways/{gateway_id}/token', 'POST'] as const
}

export function usePostSitesSiteIdGatewaysGatewayIdToken<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sites>['gateways']>['token']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['gateways']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.sites>['gateways']>['token']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.sites>['gateways']>['token']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.sites>['gateways']>['token']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSitesSiteIdGatewaysGatewayIdTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.sites>['gateways']>['token']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.sites>['gateways']>['token']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.sites>['gateways']>['token']['post']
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
              ReturnType<ReturnType<typeof client.sites>['gateways']>['token']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.sites>['gateways']>['token']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .sites(params)
          .gateways(params2)
          .token.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDefenderPostureProvidersKey(
  options?: Parameters<typeof client.defender_posture_providers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['defender_posture_providers', '/defender_posture_providers', keyArgs] as const
}

export function useGetDefenderPostureProviders<
  TError = Exclude<
    Awaited<ReturnType<typeof client.defender_posture_providers.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.defender_posture_providers.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.defender_posture_providers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDefenderPostureProvidersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.defender_posture_providers.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.defender_posture_providers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDefenderPostureProviders<
  TError = Exclude<
    Awaited<ReturnType<typeof client.defender_posture_providers.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.defender_posture_providers.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.defender_posture_providers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDefenderPostureProvidersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.defender_posture_providers.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.defender_posture_providers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGoogleAuthProvidersIdKey(
  params: Parameters<typeof client.google_auth_providers>[0],
) {
  return ['google_auth_providers', '/google_auth_providers/{id}', params] as const
}

export function useGetGoogleAuthProvidersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.google_auth_providers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.google_auth_providers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.google_auth_providers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.google_auth_providers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGoogleAuthProvidersIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.google_auth_providers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.google_auth_providers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGoogleAuthProvidersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.google_auth_providers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.google_auth_providers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.google_auth_providers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.google_auth_providers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGoogleAuthProvidersIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.google_auth_providers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.google_auth_providers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
