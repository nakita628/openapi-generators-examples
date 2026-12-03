import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getV1Key() {
  return ['v1'] as const
}

export function getGetV1WhoamiKey() {
  return ['v1', '/v1/whoami'] as const
}

export function useGetV1Whoami<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.whoami.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.whoami.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.whoami.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1WhoamiKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.whoami.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.whoami.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1Whoami<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.whoami.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.whoami.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.whoami.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1WhoamiKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.whoami.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.whoami.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1OrganizationsKey(
  options?: Parameters<typeof client.v1.organizations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/organizations', keyArgs] as const
}

export function useGetV1Organizations<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.organizations.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.organizations.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.organizations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.organizations.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.organizations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1Organizations<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.organizations.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.organizations.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.organizations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.organizations.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.organizations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1OrganizationsOrganizationIdKey(
  params: Parameters<typeof client.v1.organizations>[0],
) {
  return ['v1', '/v1/organizations/{organizationId}', params] as const
}

export function useGetV1OrganizationsOrganizationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.organizations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.organizations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1OrganizationsOrganizationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.organizations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.organizations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchV1OrganizationsOrganizationIdKey() {
  return ['v1', '/v1/organizations/{organizationId}', 'PATCH'] as const
}

export function usePatchV1OrganizationsOrganizationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.organizations>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.organizations>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1OrganizationsOrganizationIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.organizations>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.organizations>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.organizations>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.organizations>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.organizations(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1OrganizationsOrganizationIdPrometheusKey(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: Parameters<ReturnType<typeof client.v1.organizations>['prometheus']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/organizations/{organizationId}/prometheus', params, keyArgs] as const
}

export function useGetV1OrganizationsOrganizationIdPrometheus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['prometheus']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['prometheus']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.organizations>['prometheus']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdPrometheusKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['prometheus']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.organizations(params).prometheus.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1OrganizationsOrganizationIdPrometheus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['prometheus']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['prometheus']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.organizations>['prometheus']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdPrometheusKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['prometheus']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.organizations(params).prometheus.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1OrganizationsOrganizationIdPrometheusDiscoveryKey(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: Parameters<
    ReturnType<typeof client.v1.organizations>['prometheus']['discovery']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/organizations/{organizationId}/prometheus/discovery', params, keyArgs] as const
}

export function useGetV1OrganizationsOrganizationIdPrometheusDiscovery<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.organizations>['prometheus']['discovery']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.organizations>['prometheus']['discovery']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.organizations>['prometheus']['discovery']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdPrometheusDiscoveryKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.organizations>['prometheus']['discovery']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .prometheus.discovery.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1OrganizationsOrganizationIdPrometheusDiscovery<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.organizations>['prometheus']['discovery']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.organizations>['prometheus']['discovery']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.organizations>['prometheus']['discovery']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdPrometheusDiscoveryKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.organizations>['prometheus']['discovery']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .prometheus.discovery.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1OrganizationsOrganizationIdRolesKey(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: Parameters<ReturnType<typeof client.v1.organizations>['roles']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/organizations/{organizationId}/roles', params, keyArgs] as const
}

export function useGetV1OrganizationsOrganizationIdRoles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['roles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['roles']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.organizations>['roles']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdRolesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['roles']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.organizations(params).roles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1OrganizationsOrganizationIdRoles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['roles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['roles']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.organizations>['roles']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdRolesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['roles']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.organizations(params).roles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1OrganizationsOrganizationIdRolesKey() {
  return ['v1', '/v1/organizations/{organizationId}/roles', 'POST'] as const
}

export function usePostV1OrganizationsOrganizationIdRoles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['roles']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['roles']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.organizations>['roles']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.organizations>['roles']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1OrganizationsOrganizationIdRolesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['roles']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.organizations>['roles']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.organizations>['roles']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.organizations>['roles']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.organizations>['roles']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .organizations(params)
          .roles.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1OrganizationsOrganizationIdRolesRoleIdKey(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['roles']>[0],
) {
  return ['v1', '/v1/organizations/{organizationId}/roles/{roleId}', params, params2] as const
}

export function useGetV1OrganizationsOrganizationIdRolesRoleId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['roles']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['roles']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['roles']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.organizations>['roles']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdRolesRoleIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['roles']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .roles(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1OrganizationsOrganizationIdRolesRoleId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['roles']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['roles']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['roles']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.organizations>['roles']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdRolesRoleIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['roles']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .roles(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1OrganizationsOrganizationIdRolesRoleIdKey() {
  return ['v1', '/v1/organizations/{organizationId}/roles/{roleId}', 'DELETE'] as const
}

export function useDeleteV1OrganizationsOrganizationIdRolesRoleId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['roles']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['roles']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['roles']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v1.organizations>['roles']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.organizations>['roles']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1OrganizationsOrganizationIdRolesRoleIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['roles']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v1.organizations>['roles']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.organizations>['roles']>['delete']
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
              ReturnType<ReturnType<typeof client.v1.organizations>['roles']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.organizations>['roles']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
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

export function getPatchV1OrganizationsOrganizationIdRolesRoleIdKey() {
  return ['v1', '/v1/organizations/{organizationId}/roles/{roleId}', 'PATCH'] as const
}

export function usePatchV1OrganizationsOrganizationIdRolesRoleId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['roles']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['roles']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['roles']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.organizations>['roles']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.organizations>['roles']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1OrganizationsOrganizationIdRolesRoleIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['roles']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.organizations>['roles']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.organizations>['roles']>['patch']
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
              ReturnType<ReturnType<typeof client.v1.organizations>['roles']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.organizations>['roles']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .organizations(params)
          .roles(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1OrganizationsOrganizationIdQuotasKey(
  params: Parameters<typeof client.v1.organizations>[0],
) {
  return ['v1', '/v1/organizations/{organizationId}/quotas', params] as const
}

export function useGetV1OrganizationsOrganizationIdQuotas<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['quotas']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['quotas']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.organizations>['quotas']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdQuotasKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['quotas']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.organizations(params).quotas.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1OrganizationsOrganizationIdQuotas<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['quotas']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['quotas']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.organizations>['quotas']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdQuotasKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['quotas']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.organizations(params).quotas.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1OrganizationsOrganizationIdQuotasQuotaCodeKey(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['quotas']>[0],
) {
  return ['v1', '/v1/organizations/{organizationId}/quotas/{quotaCode}', params, params2] as const
}

export function useGetV1OrganizationsOrganizationIdQuotasQuotaCode<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['quotas']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['quotas']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['quotas']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.organizations>['quotas']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdQuotasQuotaCodeKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['quotas']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .quotas(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1OrganizationsOrganizationIdQuotasQuotaCode<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['quotas']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['quotas']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['quotas']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.organizations>['quotas']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdQuotasQuotaCodeKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['quotas']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .quotas(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1OrganizationsOrganizationIdServiceProfilesKey(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: Parameters<ReturnType<typeof client.v1.organizations>['serviceProfiles']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/organizations/{organizationId}/serviceProfiles', params, keyArgs] as const
}

export function useGetV1OrganizationsOrganizationIdServiceProfiles<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.organizations>['serviceProfiles']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['serviceProfiles']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.organizations>['serviceProfiles']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdServiceProfilesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['serviceProfiles']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .serviceProfiles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1OrganizationsOrganizationIdServiceProfiles<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.organizations>['serviceProfiles']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['serviceProfiles']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.organizations>['serviceProfiles']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdServiceProfilesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['serviceProfiles']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .serviceProfiles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1OrganizationsOrganizationIdPreviewsKey(
  params: Parameters<typeof client.v1.organizations>[0],
) {
  return ['v1', '/v1/organizations/{organizationId}/previews', params] as const
}

export function useGetV1OrganizationsOrganizationIdPreviews<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['previews']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['previews']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.organizations>['previews']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdPreviewsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['previews']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.organizations(params).previews.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1OrganizationsOrganizationIdPreviews<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['previews']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['previews']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.organizations>['previews']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdPreviewsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['previews']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.organizations(params).previews.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchV1OrganizationsOrganizationIdPreviewsPreviewIdKey() {
  return ['v1', '/v1/organizations/{organizationId}/previews/{previewId}', 'PATCH'] as const
}

export function usePatchV1OrganizationsOrganizationIdPreviewsPreviewId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['previews']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['previews']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['previews']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.organizations>['previews']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.organizations>['previews']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1OrganizationsOrganizationIdPreviewsPreviewIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['previews']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.organizations>['previews']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.organizations>['previews']>['patch']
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
              ReturnType<ReturnType<typeof client.v1.organizations>['previews']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.organizations>['previews']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .organizations(params)
          .previews(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1OrganizationsOrganizationIdServicesKey(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: Parameters<ReturnType<typeof client.v1.organizations>['services']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/organizations/{organizationId}/services', params, keyArgs] as const
}

export function useGetV1OrganizationsOrganizationIdServices<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['services']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['services']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.organizations>['services']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdServicesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['services']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.organizations(params).services.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1OrganizationsOrganizationIdServices<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['services']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['services']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.organizations>['services']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdServicesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['services']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.organizations(params).services.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1OrganizationsOrganizationIdServicesKey() {
  return ['v1', '/v1/organizations/{organizationId}/services', 'POST'] as const
}

export function usePostV1OrganizationsOrganizationIdServices<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['services']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['services']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.organizations>['services']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.organizations>['services']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1OrganizationsOrganizationIdServicesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['services']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.organizations>['services']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.organizations>['services']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.organizations>['services']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.organizations>['services']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .organizations(params)
          .services.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1OrganizationsOrganizationIdServicesServiceIdKey(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
) {
  return ['v1', '/v1/organizations/{organizationId}/services/{serviceId}', params, params2] as const
}

export function useGetV1OrganizationsOrganizationIdServicesServiceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['services']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['services']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['services']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdServicesServiceIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['services']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1OrganizationsOrganizationIdServicesServiceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['services']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['services']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['services']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdServicesServiceIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['services']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1OrganizationsOrganizationIdServicesServiceIdKey() {
  return ['v1', '/v1/organizations/{organizationId}/services/{serviceId}', 'DELETE'] as const
}

export function useDeleteV1OrganizationsOrganizationIdServicesServiceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['services']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['services']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1OrganizationsOrganizationIdServicesServiceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['services']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['delete']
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
              ReturnType<ReturnType<typeof client.v1.organizations>['services']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.organizations>['services']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV1OrganizationsOrganizationIdServicesServiceIdKey() {
  return ['v1', '/v1/organizations/{organizationId}/services/{serviceId}', 'PATCH'] as const
}

export function usePatchV1OrganizationsOrganizationIdServicesServiceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['services']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['services']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1OrganizationsOrganizationIdServicesServiceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['services']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['patch']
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
              ReturnType<ReturnType<typeof client.v1.organizations>['services']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.organizations>['services']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1OrganizationsOrganizationIdServicesServiceIdPrivateEndpointConfigKey(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/privateEndpointConfig',
    params,
    params2,
  ] as const
}

export function useGetV1OrganizationsOrganizationIdServicesServiceIdPrivateEndpointConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['privateEndpointConfig']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['privateEndpointConfig']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v1.organizations>['services']
      >['privateEndpointConfig']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdServicesServiceIdPrivateEndpointConfigKey(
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
              ReturnType<typeof client.v1.organizations>['services']
            >['privateEndpointConfig']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          .privateEndpointConfig.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1OrganizationsOrganizationIdServicesServiceIdPrivateEndpointConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['privateEndpointConfig']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['privateEndpointConfig']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v1.organizations>['services']
      >['privateEndpointConfig']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdServicesServiceIdPrivateEndpointConfigKey(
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
              ReturnType<typeof client.v1.organizations>['services']
            >['privateEndpointConfig']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          .privateEndpointConfig.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1OrganizationsOrganizationIdServicesServiceIdServiceQueryEndpointKey(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/serviceQueryEndpoint',
    params,
    params2,
  ] as const
}

export function useGetV1OrganizationsOrganizationIdServicesServiceIdServiceQueryEndpoint<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['serviceQueryEndpoint']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['serviceQueryEndpoint']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v1.organizations>['services']
      >['serviceQueryEndpoint']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdServicesServiceIdServiceQueryEndpointKey(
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
              ReturnType<typeof client.v1.organizations>['services']
            >['serviceQueryEndpoint']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          .serviceQueryEndpoint.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1OrganizationsOrganizationIdServicesServiceIdServiceQueryEndpoint<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['serviceQueryEndpoint']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['serviceQueryEndpoint']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v1.organizations>['services']
      >['serviceQueryEndpoint']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdServicesServiceIdServiceQueryEndpointKey(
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
              ReturnType<typeof client.v1.organizations>['services']
            >['serviceQueryEndpoint']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          .serviceQueryEndpoint.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1OrganizationsOrganizationIdServicesServiceIdServiceQueryEndpointKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/serviceQueryEndpoint',
    'POST',
  ] as const
}

export function usePostV1OrganizationsOrganizationIdServicesServiceIdServiceQueryEndpoint<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['serviceQueryEndpoint']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['serviceQueryEndpoint']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['serviceQueryEndpoint']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['serviceQueryEndpoint']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostV1OrganizationsOrganizationIdServicesServiceIdServiceQueryEndpointKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['serviceQueryEndpoint']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['serviceQueryEndpoint']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['serviceQueryEndpoint']['post']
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
                ReturnType<typeof client.v1.organizations>['services']
              >['serviceQueryEndpoint']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['serviceQueryEndpoint']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          .serviceQueryEndpoint.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1OrganizationsOrganizationIdServicesServiceIdServiceQueryEndpointKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/serviceQueryEndpoint',
    'DELETE',
  ] as const
}

export function useDeleteV1OrganizationsOrganizationIdServicesServiceIdServiceQueryEndpoint<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['serviceQueryEndpoint']['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['serviceQueryEndpoint']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['serviceQueryEndpoint']['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['serviceQueryEndpoint']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteV1OrganizationsOrganizationIdServicesServiceIdServiceQueryEndpointKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['serviceQueryEndpoint']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['serviceQueryEndpoint']['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['serviceQueryEndpoint']['delete']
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
                ReturnType<typeof client.v1.organizations>['services']
              >['serviceQueryEndpoint']['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['serviceQueryEndpoint']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          .serviceQueryEndpoint.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV1OrganizationsOrganizationIdServicesServiceIdStateKey() {
  return ['v1', '/v1/organizations/{organizationId}/services/{serviceId}/state', 'PATCH'] as const
}

export function usePatchV1OrganizationsOrganizationIdServicesServiceIdState<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['state']['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.organizations>['services']>['state']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['state']['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['state']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1OrganizationsOrganizationIdServicesServiceIdStateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.organizations>['services']>['state']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['state']['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['state']['patch']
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
              ReturnType<ReturnType<typeof client.v1.organizations>['services']>['state']['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.organizations>['services']>['state']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          .state.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV1OrganizationsOrganizationIdServicesServiceIdScalingKey() {
  return ['v1', '/v1/organizations/{organizationId}/services/{serviceId}/scaling', 'PATCH'] as const
}

export function usePatchV1OrganizationsOrganizationIdServicesServiceIdScaling<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['scaling']['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.organizations>['services']>['scaling']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['scaling']['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['scaling']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1OrganizationsOrganizationIdServicesServiceIdScalingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.organizations>['services']>['scaling']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['scaling']['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['scaling']['patch']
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
              ReturnType<ReturnType<typeof client.v1.organizations>['services']>['scaling']['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.organizations>['services']>['scaling']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          .scaling.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV1OrganizationsOrganizationIdServicesServiceIdReplicaScalingKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/replicaScaling',
    'PATCH',
  ] as const
}

export function usePatchV1OrganizationsOrganizationIdServicesServiceIdReplicaScaling<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['replicaScaling']['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['replicaScaling']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['replicaScaling']['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['replicaScaling']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPatchV1OrganizationsOrganizationIdServicesServiceIdReplicaScalingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['replicaScaling']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['replicaScaling']['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['replicaScaling']['patch']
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
                ReturnType<typeof client.v1.organizations>['services']
              >['replicaScaling']['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['replicaScaling']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          .replicaScaling.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV1OrganizationsOrganizationIdServicesServiceIdPasswordKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/password',
    'PATCH',
  ] as const
}

export function usePatchV1OrganizationsOrganizationIdServicesServiceIdPassword<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['password']['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.organizations>['services']>['password']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['password']['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['password']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1OrganizationsOrganizationIdServicesServiceIdPasswordKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.organizations>['services']>['password']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['password']['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['password']['patch']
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
                ReturnType<typeof client.v1.organizations>['services']
              >['password']['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['password']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          .password.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1OrganizationsOrganizationIdServicesServiceIdPrivateEndpointKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/privateEndpoint',
    'POST',
  ] as const
}

export function usePostV1OrganizationsOrganizationIdServicesServiceIdPrivateEndpoint<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['privateEndpoint']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['privateEndpoint']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['privateEndpoint']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['privateEndpoint']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostV1OrganizationsOrganizationIdServicesServiceIdPrivateEndpointKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['privateEndpoint']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['privateEndpoint']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['privateEndpoint']['post']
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
                ReturnType<typeof client.v1.organizations>['services']
              >['privateEndpoint']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['privateEndpoint']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          .privateEndpoint.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1OrganizationsOrganizationIdServicesServiceIdPrometheusKey(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['prometheus']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/prometheus',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetV1OrganizationsOrganizationIdServicesServiceIdPrometheus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['prometheus']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.organizations>['services']>['prometheus']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['services']>['prometheus']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdServicesServiceIdPrometheusKey(
            params,
            params2,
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
            ReturnType<ReturnType<typeof client.v1.organizations>['services']>['prometheus']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          .prometheus.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1OrganizationsOrganizationIdServicesServiceIdPrometheus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['prometheus']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.organizations>['services']>['prometheus']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['services']>['prometheus']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdServicesServiceIdPrometheusKey(
            params,
            params2,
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
            ReturnType<ReturnType<typeof client.v1.organizations>['services']>['prometheus']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          .prometheus.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1OrganizationsOrganizationIdServicesServiceIdScalingScheduleKey(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/scalingSchedule',
    params,
    params2,
  ] as const
}

export function useGetV1OrganizationsOrganizationIdServicesServiceIdScalingSchedule<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['scalingSchedule']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['scalingSchedule']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['services']>['scalingSchedule']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdServicesServiceIdScalingScheduleKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['scalingSchedule']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          .scalingSchedule.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1OrganizationsOrganizationIdServicesServiceIdScalingSchedule<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['scalingSchedule']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['scalingSchedule']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['services']>['scalingSchedule']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdServicesServiceIdScalingScheduleKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['scalingSchedule']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          .scalingSchedule.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1OrganizationsOrganizationIdServicesServiceIdScalingScheduleKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/scalingSchedule',
    'POST',
  ] as const
}

export function usePostV1OrganizationsOrganizationIdServicesServiceIdScalingSchedule<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['scalingSchedule']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['scalingSchedule']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['scalingSchedule']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['scalingSchedule']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostV1OrganizationsOrganizationIdServicesServiceIdScalingScheduleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['scalingSchedule']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['scalingSchedule']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['scalingSchedule']['post']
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
                ReturnType<typeof client.v1.organizations>['services']
              >['scalingSchedule']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['scalingSchedule']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          .scalingSchedule.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1OrganizationsOrganizationIdServicesServiceIdScalingScheduleKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/scalingSchedule',
    'DELETE',
  ] as const
}

export function useDeleteV1OrganizationsOrganizationIdServicesServiceIdScalingSchedule<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['scalingSchedule']['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['scalingSchedule']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['scalingSchedule']['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['scalingSchedule']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteV1OrganizationsOrganizationIdServicesServiceIdScalingScheduleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['scalingSchedule']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['scalingSchedule']['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['scalingSchedule']['delete']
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
                ReturnType<typeof client.v1.organizations>['services']
              >['scalingSchedule']['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['scalingSchedule']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          .scalingSchedule.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1OrganizationsOrganizationIdServicesServiceIdUpgradeWindowKey(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/upgradeWindow',
    params,
    params2,
  ] as const
}

export function useGetV1OrganizationsOrganizationIdServicesServiceIdUpgradeWindow<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['upgradeWindow']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['upgradeWindow']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['services']>['upgradeWindow']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdServicesServiceIdUpgradeWindowKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['upgradeWindow']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          .upgradeWindow.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1OrganizationsOrganizationIdServicesServiceIdUpgradeWindow<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['upgradeWindow']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['upgradeWindow']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['services']>['upgradeWindow']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdServicesServiceIdUpgradeWindowKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['upgradeWindow']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          .upgradeWindow.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1OrganizationsOrganizationIdServicesServiceIdUpgradeWindowKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/upgradeWindow',
    'PUT',
  ] as const
}

export function usePutV1OrganizationsOrganizationIdServicesServiceIdUpgradeWindow<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['upgradeWindow']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['upgradeWindow']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['upgradeWindow']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['upgradeWindow']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1OrganizationsOrganizationIdServicesServiceIdUpgradeWindowKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['upgradeWindow']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['upgradeWindow']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['upgradeWindow']['put']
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
                ReturnType<typeof client.v1.organizations>['services']
              >['upgradeWindow']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['upgradeWindow']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          .upgradeWindow.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1OrganizationsOrganizationIdServicesServiceIdUpgradeWindowKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/upgradeWindow',
    'DELETE',
  ] as const
}

export function useDeleteV1OrganizationsOrganizationIdServicesServiceIdUpgradeWindow<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['upgradeWindow']['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['upgradeWindow']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['upgradeWindow']['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['upgradeWindow']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteV1OrganizationsOrganizationIdServicesServiceIdUpgradeWindowKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['upgradeWindow']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['upgradeWindow']['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['upgradeWindow']['delete']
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
                ReturnType<typeof client.v1.organizations>['services']
              >['upgradeWindow']['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['upgradeWindow']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          .upgradeWindow.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1OrganizationsOrganizationIdServicesServiceIdJwtProvidersKey(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/jwtProviders',
    params,
    params2,
  ] as const
}

export function useGetV1OrganizationsOrganizationIdServicesServiceIdJwtProviders<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['jwtProviders']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['jwtProviders']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['services']>['jwtProviders']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdServicesServiceIdJwtProvidersKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['jwtProviders']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          .jwtProviders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1OrganizationsOrganizationIdServicesServiceIdJwtProviders<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['jwtProviders']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['jwtProviders']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['services']>['jwtProviders']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdServicesServiceIdJwtProvidersKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['jwtProviders']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          .jwtProviders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1OrganizationsOrganizationIdServicesServiceIdJwtProvidersKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/jwtProviders',
    'POST',
  ] as const
}

export function usePostV1OrganizationsOrganizationIdServicesServiceIdJwtProviders<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['jwtProviders']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['jwtProviders']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['jwtProviders']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['jwtProviders']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1OrganizationsOrganizationIdServicesServiceIdJwtProvidersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['jwtProviders']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['jwtProviders']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['jwtProviders']['post']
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
                ReturnType<typeof client.v1.organizations>['services']
              >['jwtProviders']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['jwtProviders']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          .jwtProviders.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1OrganizationsOrganizationIdServicesServiceIdJwtProvidersJwtProviderNameKey(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['jwtProviders']
  >[0],
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/jwtProviders/{jwtProviderName}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetV1OrganizationsOrganizationIdServicesServiceIdJwtProvidersJwtProviderName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['jwtProviders']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['jwtProviders']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.organizations>['services']>['jwtProviders']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['jwtProviders']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdServicesServiceIdJwtProvidersJwtProviderNameKey(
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
              ReturnType<ReturnType<typeof client.v1.organizations>['services']>['jwtProviders']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          .jwtProviders(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1OrganizationsOrganizationIdServicesServiceIdJwtProvidersJwtProviderName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['jwtProviders']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['jwtProviders']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.organizations>['services']>['jwtProviders']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['jwtProviders']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdServicesServiceIdJwtProvidersJwtProviderNameKey(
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
              ReturnType<ReturnType<typeof client.v1.organizations>['services']>['jwtProviders']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          .jwtProviders(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1OrganizationsOrganizationIdServicesServiceIdJwtProvidersJwtProviderNameKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/jwtProviders/{jwtProviderName}',
    'PUT',
  ] as const
}

export function usePutV1OrganizationsOrganizationIdServicesServiceIdJwtProvidersJwtProviderName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['jwtProviders']
        >['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['jwtProviders']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.organizations>['services']>['jwtProviders']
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
            ReturnType<ReturnType<typeof client.v1.organizations>['services']>['jwtProviders']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.organizations>['services']>['jwtProviders']
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPutV1OrganizationsOrganizationIdServicesServiceIdJwtProvidersJwtProviderNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.organizations>['services']>['jwtProviders']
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
            ReturnType<ReturnType<typeof client.v1.organizations>['services']>['jwtProviders']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.organizations>['services']>['jwtProviders']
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
                ReturnType<ReturnType<typeof client.v1.organizations>['services']>['jwtProviders']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.organizations>['services']>['jwtProviders']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          .jwtProviders(params3)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1OrganizationsOrganizationIdServicesServiceIdJwtProvidersJwtProviderNameKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/jwtProviders/{jwtProviderName}',
    'DELETE',
  ] as const
}

export function useDeleteV1OrganizationsOrganizationIdServicesServiceIdJwtProvidersJwtProviderName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['jwtProviders']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['jwtProviders']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.organizations>['services']>['jwtProviders']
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
            ReturnType<ReturnType<typeof client.v1.organizations>['services']>['jwtProviders']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.organizations>['services']>['jwtProviders']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getDeleteV1OrganizationsOrganizationIdServicesServiceIdJwtProvidersJwtProviderNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.organizations>['services']>['jwtProviders']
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
            ReturnType<ReturnType<typeof client.v1.organizations>['services']>['jwtProviders']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.organizations>['services']>['jwtProviders']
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
                ReturnType<ReturnType<typeof client.v1.organizations>['services']>['jwtProviders']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.organizations>['services']>['jwtProviders']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          .jwtProviders(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettingsKey(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/clickhouseSettings',
    params,
    params2,
  ] as const
}

export function useGetV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettings<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickhouseSettings']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickhouseSettings']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v1.organizations>['services']
      >['clickhouseSettings']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettingsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickhouseSettings']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          .clickhouseSettings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettings<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickhouseSettings']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickhouseSettings']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v1.organizations>['services']
      >['clickhouseSettings']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettingsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickhouseSettings']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          .clickhouseSettings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettingsKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/clickhouseSettings',
    'PATCH',
  ] as const
}

export function usePatchV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettings<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickhouseSettings']['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickhouseSettings']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickhouseSettings']['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickhouseSettings']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPatchV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickhouseSettings']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickhouseSettings']['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickhouseSettings']['patch']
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
                ReturnType<typeof client.v1.organizations>['services']
              >['clickhouseSettings']['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['clickhouseSettings']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          .clickhouseSettings.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettingsSchemaKey(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/clickhouseSettings/schema',
    params,
    params2,
  ] as const
}

export function useGetV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettingsSchema<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickhouseSettings']['schema']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickhouseSettings']['schema']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v1.organizations>['services']
      >['clickhouseSettings']['schema']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettingsSchemaKey(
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
              ReturnType<typeof client.v1.organizations>['services']
            >['clickhouseSettings']['schema']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          .clickhouseSettings.schema.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettingsSchema<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickhouseSettings']['schema']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickhouseSettings']['schema']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v1.organizations>['services']
      >['clickhouseSettings']['schema']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettingsSchemaKey(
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
              ReturnType<typeof client.v1.organizations>['services']
            >['clickhouseSettings']['schema']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          .clickhouseSettings.schema.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettingsSettingNameKey(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickhouseSettings']
  >[0],
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/clickhouseSettings/{settingName}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettingsSettingName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickhouseSettings']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickhouseSettings']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['clickhouseSettings']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickhouseSettings']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettingsSettingNameKey(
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
                ReturnType<typeof client.v1.organizations>['services']
              >['clickhouseSettings']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          .clickhouseSettings(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettingsSettingName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickhouseSettings']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickhouseSettings']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['clickhouseSettings']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickhouseSettings']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettingsSettingNameKey(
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
                ReturnType<typeof client.v1.organizations>['services']
              >['clickhouseSettings']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          .clickhouseSettings(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettingsSettingNameKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/clickhouseSettings/{settingName}',
    'DELETE',
  ] as const
}

export function useDeleteV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettingsSettingName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickhouseSettings']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickhouseSettings']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['clickhouseSettings']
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
            ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickhouseSettings']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickhouseSettings']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getDeleteV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettingsSettingNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['clickhouseSettings']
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
            ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickhouseSettings']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickhouseSettings']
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
                ReturnType<
                  ReturnType<typeof client.v1.organizations>['services']
                >['clickhouseSettings']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.organizations>['services']
                >['clickhouseSettings']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          .clickhouseSettings(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1OrganizationsOrganizationIdServicesServiceIdBackupsKey(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/backups',
    params,
    params2,
  ] as const
}

export function useGetV1OrganizationsOrganizationIdServicesServiceIdBackups<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['backups']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.organizations>['services']>['backups']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['services']>['backups']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdServicesServiceIdBackupsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.organizations>['services']>['backups']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          .backups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1OrganizationsOrganizationIdServicesServiceIdBackups<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['backups']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.organizations>['services']>['backups']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['services']>['backups']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdServicesServiceIdBackupsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.organizations>['services']>['backups']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          .backups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1OrganizationsOrganizationIdServicesServiceIdBackupsBackupIdKey(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['backups']
  >[0],
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/backups/{backupId}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetV1OrganizationsOrganizationIdServicesServiceIdBackupsBackupId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['backups']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['backups']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.organizations>['services']>['backups']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['backups']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdServicesServiceIdBackupsBackupIdKey(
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
              ReturnType<ReturnType<typeof client.v1.organizations>['services']>['backups']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          .backups(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1OrganizationsOrganizationIdServicesServiceIdBackupsBackupId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['backups']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['backups']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.organizations>['services']>['backups']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['backups']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdServicesServiceIdBackupsBackupIdKey(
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
              ReturnType<ReturnType<typeof client.v1.organizations>['services']>['backups']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          .backups(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1OrganizationsOrganizationIdServicesServiceIdSnapshotsKey(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['snapshots']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/snapshots',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetV1OrganizationsOrganizationIdServicesServiceIdSnapshots<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['snapshots']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.organizations>['services']>['snapshots']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['services']>['snapshots']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdServicesServiceIdSnapshotsKey(
            params,
            params2,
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
            ReturnType<ReturnType<typeof client.v1.organizations>['services']>['snapshots']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          .snapshots.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1OrganizationsOrganizationIdServicesServiceIdSnapshots<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['snapshots']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.organizations>['services']>['snapshots']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['services']>['snapshots']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdServicesServiceIdSnapshotsKey(
            params,
            params2,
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
            ReturnType<ReturnType<typeof client.v1.organizations>['services']>['snapshots']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          .snapshots.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1OrganizationsOrganizationIdServicesServiceIdSnapshotsSnapshotIdKey(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['snapshots']
  >[0],
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/snapshots/{snapshotId}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetV1OrganizationsOrganizationIdServicesServiceIdSnapshotsSnapshotId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['snapshots']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['snapshots']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.organizations>['services']>['snapshots']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['snapshots']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdServicesServiceIdSnapshotsSnapshotIdKey(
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
              ReturnType<ReturnType<typeof client.v1.organizations>['services']>['snapshots']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          .snapshots(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1OrganizationsOrganizationIdServicesServiceIdSnapshotsSnapshotId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['snapshots']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['snapshots']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.organizations>['services']>['snapshots']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['snapshots']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdServicesServiceIdSnapshotsSnapshotIdKey(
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
              ReturnType<ReturnType<typeof client.v1.organizations>['services']>['snapshots']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          .snapshots(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1OrganizationsOrganizationIdServicesServiceIdBackupConfigurationKey(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/backupConfiguration',
    params,
    params2,
  ] as const
}

export function useGetV1OrganizationsOrganizationIdServicesServiceIdBackupConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['backupConfiguration']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['backupConfiguration']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v1.organizations>['services']
      >['backupConfiguration']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdServicesServiceIdBackupConfigurationKey(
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
              ReturnType<typeof client.v1.organizations>['services']
            >['backupConfiguration']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          .backupConfiguration.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1OrganizationsOrganizationIdServicesServiceIdBackupConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['backupConfiguration']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['backupConfiguration']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v1.organizations>['services']
      >['backupConfiguration']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdServicesServiceIdBackupConfigurationKey(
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
              ReturnType<typeof client.v1.organizations>['services']
            >['backupConfiguration']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          .backupConfiguration.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchV1OrganizationsOrganizationIdServicesServiceIdBackupConfigurationKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/backupConfiguration',
    'PATCH',
  ] as const
}

export function usePatchV1OrganizationsOrganizationIdServicesServiceIdBackupConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['backupConfiguration']['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['backupConfiguration']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['backupConfiguration']['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['backupConfiguration']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPatchV1OrganizationsOrganizationIdServicesServiceIdBackupConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['backupConfiguration']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['backupConfiguration']['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['backupConfiguration']['patch']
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
                ReturnType<typeof client.v1.organizations>['services']
              >['backupConfiguration']['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['backupConfiguration']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          .backupConfiguration.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1OrganizationsOrganizationIdServicesServiceIdSnapshotConfigurationKey(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/snapshotConfiguration',
    params,
    params2,
  ] as const
}

export function useGetV1OrganizationsOrganizationIdServicesServiceIdSnapshotConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['snapshotConfiguration']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['snapshotConfiguration']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v1.organizations>['services']
      >['snapshotConfiguration']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdServicesServiceIdSnapshotConfigurationKey(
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
              ReturnType<typeof client.v1.organizations>['services']
            >['snapshotConfiguration']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          .snapshotConfiguration.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1OrganizationsOrganizationIdServicesServiceIdSnapshotConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['snapshotConfiguration']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['snapshotConfiguration']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v1.organizations>['services']
      >['snapshotConfiguration']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdServicesServiceIdSnapshotConfigurationKey(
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
              ReturnType<typeof client.v1.organizations>['services']
            >['snapshotConfiguration']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          .snapshotConfiguration.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchV1OrganizationsOrganizationIdServicesServiceIdSnapshotConfigurationKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/snapshotConfiguration',
    'PATCH',
  ] as const
}

export function usePatchV1OrganizationsOrganizationIdServicesServiceIdSnapshotConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['snapshotConfiguration']['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['snapshotConfiguration']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['snapshotConfiguration']['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['snapshotConfiguration']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPatchV1OrganizationsOrganizationIdServicesServiceIdSnapshotConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['snapshotConfiguration']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['snapshotConfiguration']['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['snapshotConfiguration']['patch']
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
                ReturnType<typeof client.v1.organizations>['services']
              >['snapshotConfiguration']['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['snapshotConfiguration']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          .snapshotConfiguration.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1OrganizationsOrganizationIdServicesServiceIdReplicaAwareRoutingKey(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/replicaAwareRouting',
    params,
    params2,
  ] as const
}

export function useGetV1OrganizationsOrganizationIdServicesServiceIdReplicaAwareRouting<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['replicaAwareRouting']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['replicaAwareRouting']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v1.organizations>['services']
      >['replicaAwareRouting']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdServicesServiceIdReplicaAwareRoutingKey(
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
              ReturnType<typeof client.v1.organizations>['services']
            >['replicaAwareRouting']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          .replicaAwareRouting.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1OrganizationsOrganizationIdServicesServiceIdReplicaAwareRouting<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['replicaAwareRouting']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['replicaAwareRouting']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v1.organizations>['services']
      >['replicaAwareRouting']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdServicesServiceIdReplicaAwareRoutingKey(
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
              ReturnType<typeof client.v1.organizations>['services']
            >['replicaAwareRouting']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          .replicaAwareRouting.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchV1OrganizationsOrganizationIdServicesServiceIdReplicaAwareRoutingKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/replicaAwareRouting',
    'PATCH',
  ] as const
}

export function usePatchV1OrganizationsOrganizationIdServicesServiceIdReplicaAwareRouting<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['replicaAwareRouting']['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['replicaAwareRouting']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['replicaAwareRouting']['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['replicaAwareRouting']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPatchV1OrganizationsOrganizationIdServicesServiceIdReplicaAwareRoutingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['replicaAwareRouting']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['replicaAwareRouting']['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['replicaAwareRouting']['patch']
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
                ReturnType<typeof client.v1.organizations>['services']
              >['replicaAwareRouting']['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['replicaAwareRouting']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          .replicaAwareRouting.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1OrganizationsOrganizationIdServicesServiceIdBackupBucketKey(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/backupBucket',
    params,
    params2,
  ] as const
}

export function useGetV1OrganizationsOrganizationIdServicesServiceIdBackupBucket<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['backupBucket']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['backupBucket']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['services']>['backupBucket']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdServicesServiceIdBackupBucketKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['backupBucket']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          .backupBucket.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1OrganizationsOrganizationIdServicesServiceIdBackupBucket<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['backupBucket']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['backupBucket']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['services']>['backupBucket']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdServicesServiceIdBackupBucketKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['backupBucket']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          .backupBucket.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1OrganizationsOrganizationIdServicesServiceIdBackupBucketKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/backupBucket',
    'POST',
  ] as const
}

export function usePostV1OrganizationsOrganizationIdServicesServiceIdBackupBucket<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['backupBucket']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['backupBucket']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['backupBucket']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['backupBucket']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1OrganizationsOrganizationIdServicesServiceIdBackupBucketKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['backupBucket']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['backupBucket']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['backupBucket']['post']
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
                ReturnType<typeof client.v1.organizations>['services']
              >['backupBucket']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['backupBucket']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          .backupBucket.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1OrganizationsOrganizationIdServicesServiceIdBackupBucketKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/backupBucket',
    'DELETE',
  ] as const
}

export function useDeleteV1OrganizationsOrganizationIdServicesServiceIdBackupBucket<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['backupBucket']['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['backupBucket']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['backupBucket']['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['backupBucket']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteV1OrganizationsOrganizationIdServicesServiceIdBackupBucketKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['backupBucket']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['backupBucket']['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['backupBucket']['delete']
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
                ReturnType<typeof client.v1.organizations>['services']
              >['backupBucket']['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['backupBucket']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          .backupBucket.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV1OrganizationsOrganizationIdServicesServiceIdBackupBucketKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/backupBucket',
    'PATCH',
  ] as const
}

export function usePatchV1OrganizationsOrganizationIdServicesServiceIdBackupBucket<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['backupBucket']['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['backupBucket']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['backupBucket']['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['backupBucket']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPatchV1OrganizationsOrganizationIdServicesServiceIdBackupBucketKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['backupBucket']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['backupBucket']['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['backupBucket']['patch']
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
                ReturnType<typeof client.v1.organizations>['services']
              >['backupBucket']['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['backupBucket']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          .backupBucket.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1OrganizationsOrganizationIdKeysKey(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: Parameters<ReturnType<typeof client.v1.organizations>['keys']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/organizations/{organizationId}/keys', params, keyArgs] as const
}

export function useGetV1OrganizationsOrganizationIdKeys<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['keys']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['keys']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.organizations>['keys']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdKeysKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['keys']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.organizations(params).keys.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1OrganizationsOrganizationIdKeys<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['keys']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['keys']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.organizations>['keys']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdKeysKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['keys']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.organizations(params).keys.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1OrganizationsOrganizationIdKeysKey() {
  return ['v1', '/v1/organizations/{organizationId}/keys', 'POST'] as const
}

export function usePostV1OrganizationsOrganizationIdKeys<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['keys']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['keys']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.organizations>['keys']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.organizations>['keys']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1OrganizationsOrganizationIdKeysKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['keys']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.organizations>['keys']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.organizations>['keys']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.organizations>['keys']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.organizations>['keys']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .organizations(params)
          .keys.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1OrganizationsOrganizationIdKeysKeyIdKey(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['keys']>[0],
) {
  return ['v1', '/v1/organizations/{organizationId}/keys/{keyId}', params, params2] as const
}

export function useGetV1OrganizationsOrganizationIdKeysKeyId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['keys']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['keys']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['keys']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.organizations>['keys']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdKeysKeyIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['keys']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .keys(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1OrganizationsOrganizationIdKeysKeyId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['keys']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['keys']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['keys']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.organizations>['keys']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdKeysKeyIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['keys']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .keys(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1OrganizationsOrganizationIdKeysKeyIdKey() {
  return ['v1', '/v1/organizations/{organizationId}/keys/{keyId}', 'DELETE'] as const
}

export function useDeleteV1OrganizationsOrganizationIdKeysKeyId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['keys']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['keys']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['keys']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v1.organizations>['keys']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.organizations>['keys']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1OrganizationsOrganizationIdKeysKeyIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['keys']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v1.organizations>['keys']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.organizations>['keys']>['delete']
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
              ReturnType<ReturnType<typeof client.v1.organizations>['keys']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.organizations>['keys']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .organizations(params)
          .keys(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV1OrganizationsOrganizationIdKeysKeyIdKey() {
  return ['v1', '/v1/organizations/{organizationId}/keys/{keyId}', 'PATCH'] as const
}

export function usePatchV1OrganizationsOrganizationIdKeysKeyId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['keys']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['keys']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['keys']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.v1.organizations>['keys']>['patch']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.organizations>['keys']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1OrganizationsOrganizationIdKeysKeyIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['keys']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.v1.organizations>['keys']>['patch']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.organizations>['keys']>['patch']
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
              ReturnType<ReturnType<typeof client.v1.organizations>['keys']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.organizations>['keys']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .organizations(params)
          .keys(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1OrganizationsOrganizationIdMembersKey(
  params: Parameters<typeof client.v1.organizations>[0],
) {
  return ['v1', '/v1/organizations/{organizationId}/members', params] as const
}

export function useGetV1OrganizationsOrganizationIdMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['members']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.organizations>['members']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdMembersKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['members']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.organizations(params).members.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1OrganizationsOrganizationIdMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['members']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.organizations>['members']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdMembersKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['members']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.organizations(params).members.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1OrganizationsOrganizationIdMembersUserIdKey(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['members']>[0],
) {
  return ['v1', '/v1/organizations/{organizationId}/members/{userId}', params, params2] as const
}

export function useGetV1OrganizationsOrganizationIdMembersUserId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['members']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['members']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['members']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['members']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdMembersUserIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['members']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .members(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1OrganizationsOrganizationIdMembersUserId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['members']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['members']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['members']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['members']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdMembersUserIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['members']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .members(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1OrganizationsOrganizationIdMembersUserIdKey() {
  return ['v1', '/v1/organizations/{organizationId}/members/{userId}', 'DELETE'] as const
}

export function useDeleteV1OrganizationsOrganizationIdMembersUserId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['members']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['members']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['members']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v1.organizations>['members']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.organizations>['members']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1OrganizationsOrganizationIdMembersUserIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['members']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v1.organizations>['members']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.organizations>['members']>['delete']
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
              ReturnType<ReturnType<typeof client.v1.organizations>['members']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.organizations>['members']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .organizations(params)
          .members(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV1OrganizationsOrganizationIdMembersUserIdKey() {
  return ['v1', '/v1/organizations/{organizationId}/members/{userId}', 'PATCH'] as const
}

export function usePatchV1OrganizationsOrganizationIdMembersUserId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['members']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['members']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['members']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.organizations>['members']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.organizations>['members']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1OrganizationsOrganizationIdMembersUserIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['members']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.organizations>['members']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.organizations>['members']>['patch']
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
              ReturnType<ReturnType<typeof client.v1.organizations>['members']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.organizations>['members']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .organizations(params)
          .members(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1OrganizationsOrganizationIdInvitationsKey(
  params: Parameters<typeof client.v1.organizations>[0],
) {
  return ['v1', '/v1/organizations/{organizationId}/invitations', params] as const
}

export function useGetV1OrganizationsOrganizationIdInvitations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['invitations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['invitations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.organizations>['invitations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdInvitationsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['invitations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.organizations(params).invitations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1OrganizationsOrganizationIdInvitations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['invitations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['invitations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.organizations>['invitations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdInvitationsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['invitations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.organizations(params).invitations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1OrganizationsOrganizationIdInvitationsKey() {
  return ['v1', '/v1/organizations/{organizationId}/invitations', 'POST'] as const
}

export function usePostV1OrganizationsOrganizationIdInvitations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['invitations']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['invitations']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.organizations>['invitations']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.organizations>['invitations']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1OrganizationsOrganizationIdInvitationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['invitations']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.organizations>['invitations']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.organizations>['invitations']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.organizations>['invitations']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.v1.organizations>['invitations']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .organizations(params)
          .invitations.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1OrganizationsOrganizationIdInvitationsInvitationIdKey(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['invitations']>[0],
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/invitations/{invitationId}',
    params,
    params2,
  ] as const
}

export function useGetV1OrganizationsOrganizationIdInvitationsInvitationId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['invitations']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['invitations']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['invitations']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['invitations']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdInvitationsInvitationIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['invitations']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .invitations(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1OrganizationsOrganizationIdInvitationsInvitationId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['invitations']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['invitations']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['invitations']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['invitations']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdInvitationsInvitationIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['invitations']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .invitations(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1OrganizationsOrganizationIdInvitationsInvitationIdKey() {
  return ['v1', '/v1/organizations/{organizationId}/invitations/{invitationId}', 'DELETE'] as const
}

export function useDeleteV1OrganizationsOrganizationIdInvitationsInvitationId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['invitations']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['invitations']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.organizations>['invitations']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v1.organizations>['invitations']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.organizations>['invitations']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1OrganizationsOrganizationIdInvitationsInvitationIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.organizations>['invitations']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v1.organizations>['invitations']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.organizations>['invitations']>['delete']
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
              ReturnType<ReturnType<typeof client.v1.organizations>['invitations']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.organizations>['invitations']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .organizations(params)
          .invitations(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1OrganizationsOrganizationIdActivitiesKey(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: Parameters<ReturnType<typeof client.v1.organizations>['activities']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/organizations/{organizationId}/activities', params, keyArgs] as const
}

export function useGetV1OrganizationsOrganizationIdActivities<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['activities']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['activities']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.organizations>['activities']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdActivitiesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['activities']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.organizations(params).activities.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1OrganizationsOrganizationIdActivities<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['activities']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['activities']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.organizations>['activities']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdActivitiesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['activities']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.organizations(params).activities.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1OrganizationsOrganizationIdActivitiesActivityIdKey(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['activities']>[0],
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/activities/{activityId}',
    params,
    params2,
  ] as const
}

export function useGetV1OrganizationsOrganizationIdActivitiesActivityId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['activities']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['activities']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['activities']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['activities']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdActivitiesActivityIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['activities']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .activities(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1OrganizationsOrganizationIdActivitiesActivityId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['activities']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['activities']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['activities']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['activities']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdActivitiesActivityIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['activities']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .activities(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1OrganizationsOrganizationIdNotificationsKey(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: Parameters<ReturnType<typeof client.v1.organizations>['notifications']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/organizations/{organizationId}/notifications', params, keyArgs] as const
}

export function useGetV1OrganizationsOrganizationIdNotifications<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.organizations>['notifications']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['notifications']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.organizations>['notifications']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdNotificationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['notifications']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .notifications.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1OrganizationsOrganizationIdNotifications<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.organizations>['notifications']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['notifications']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.organizations>['notifications']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdNotificationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['notifications']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .notifications.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1OrganizationsOrganizationIdNotificationTypesKey(
  params: Parameters<typeof client.v1.organizations>[0],
) {
  return ['v1', '/v1/organizations/{organizationId}/notificationTypes', params] as const
}

export function useGetV1OrganizationsOrganizationIdNotificationTypes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.organizations>['notificationTypes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['notificationTypes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.organizations>['notificationTypes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdNotificationTypesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['notificationTypes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .notificationTypes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1OrganizationsOrganizationIdNotificationTypes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.organizations>['notificationTypes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['notificationTypes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.organizations>['notificationTypes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdNotificationTypesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['notificationTypes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .notificationTypes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1OrganizationsOrganizationIdMembersUserIdNotificationSettingsKey(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['members']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['members']>['notificationSettings']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/organizations/{organizationId}/members/{userId}/notificationSettings',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetV1OrganizationsOrganizationIdMembersUserIdNotificationSettings<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['members']
        >['notificationSettings']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['members']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['members']
            >['notificationSettings']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v1.organizations>['members']
      >['notificationSettings']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdMembersUserIdNotificationSettingsKey(
            params,
            params2,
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
              ReturnType<typeof client.v1.organizations>['members']
            >['notificationSettings']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .members(params2)
          .notificationSettings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1OrganizationsOrganizationIdMembersUserIdNotificationSettings<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['members']
        >['notificationSettings']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['members']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['members']
            >['notificationSettings']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v1.organizations>['members']
      >['notificationSettings']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdMembersUserIdNotificationSettingsKey(
            params,
            params2,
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
              ReturnType<typeof client.v1.organizations>['members']
            >['notificationSettings']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .members(params2)
          .notificationSettings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchV1OrganizationsOrganizationIdMembersUserIdNotificationSettingsKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/members/{userId}/notificationSettings',
    'PATCH',
  ] as const
}

export function usePatchV1OrganizationsOrganizationIdMembersUserIdNotificationSettings<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['members']
        >['notificationSettings']['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['members']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['members']
            >['notificationSettings']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['members']
          >['notificationSettings']['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['members']
          >['notificationSettings']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPatchV1OrganizationsOrganizationIdMembersUserIdNotificationSettingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['members']
            >['notificationSettings']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['members']
          >['notificationSettings']['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['members']
          >['notificationSettings']['patch']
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
                ReturnType<typeof client.v1.organizations>['members']
              >['notificationSettings']['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['members']
              >['notificationSettings']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .organizations(params)
          .members(params2)
          .notificationSettings.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1OrganizationsOrganizationIdUsageCostKey(
  params: Parameters<typeof client.v1.organizations>[0],
  options: Parameters<ReturnType<typeof client.v1.organizations>['usageCost']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/organizations/{organizationId}/usageCost', params, keyArgs] as const
}

export function useGetV1OrganizationsOrganizationIdUsageCost<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['usageCost']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['usageCost']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.v1.organizations>['usageCost']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdUsageCostKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['usageCost']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.organizations(params).usageCost.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1OrganizationsOrganizationIdUsageCost<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['usageCost']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['usageCost']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.v1.organizations>['usageCost']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdUsageCostKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['usageCost']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.organizations(params).usageCost.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1OrganizationsOrganizationIdInferenceUsageCostKey(
  params: Parameters<typeof client.v1.organizations>[0],
  options: Parameters<ReturnType<typeof client.v1.organizations>['inferenceUsageCost']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/organizations/{organizationId}/inferenceUsageCost', params, keyArgs] as const
}

export function useGetV1OrganizationsOrganizationIdInferenceUsageCost<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.organizations>['inferenceUsageCost']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.organizations>['inferenceUsageCost']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.v1.organizations>['inferenceUsageCost']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdInferenceUsageCostKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.organizations>['inferenceUsageCost']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .inferenceUsageCost.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1OrganizationsOrganizationIdInferenceUsageCost<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.organizations>['inferenceUsageCost']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.organizations>['inferenceUsageCost']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.v1.organizations>['inferenceUsageCost']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdInferenceUsageCostKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.organizations>['inferenceUsageCost']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .inferenceUsageCost.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1OrganizationsOrganizationIdActiveBalancesKey(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: Parameters<ReturnType<typeof client.v1.organizations>['activeBalances']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/organizations/{organizationId}/activeBalances', params, keyArgs] as const
}

export function useGetV1OrganizationsOrganizationIdActiveBalances<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.organizations>['activeBalances']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['activeBalances']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.organizations>['activeBalances']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdActiveBalancesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['activeBalances']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .activeBalances.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1OrganizationsOrganizationIdActiveBalances<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.organizations>['activeBalances']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['activeBalances']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.organizations>['activeBalances']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdActiveBalancesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['activeBalances']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .activeBalances.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1OrganizationsOrganizationIdCreditBalancesKey(
  params: Parameters<typeof client.v1.organizations>[0],
) {
  return ['v1', '/v1/organizations/{organizationId}/creditBalances', params] as const
}

export function useGetV1OrganizationsOrganizationIdCreditBalances<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.organizations>['creditBalances']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['creditBalances']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.organizations>['creditBalances']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdCreditBalancesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['creditBalances']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .creditBalances.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1OrganizationsOrganizationIdCreditBalances<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.organizations>['creditBalances']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['creditBalances']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.organizations>['creditBalances']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdCreditBalancesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['creditBalances']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .creditBalances.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1OrganizationsOrganizationIdServicesServiceIdClickpipesKey(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/clickpipes',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetV1OrganizationsOrganizationIdServicesServiceIdClickpipes<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdServicesServiceIdClickpipesKey(
            params,
            params2,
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
            ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          .clickpipes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1OrganizationsOrganizationIdServicesServiceIdClickpipes<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdServicesServiceIdClickpipesKey(
            params,
            params2,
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
            ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          .clickpipes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1OrganizationsOrganizationIdServicesServiceIdClickpipesKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/clickpipes',
    'POST',
  ] as const
}

export function usePostV1OrganizationsOrganizationIdServicesServiceIdClickpipes<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1OrganizationsOrganizationIdServicesServiceIdClickpipesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']['post']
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
                ReturnType<typeof client.v1.organizations>['services']
              >['clickpipes']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['clickpipes']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          .clickpipes.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1OrganizationsOrganizationIdServicesServiceIdClickpipesContextKey(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/clickpipes/context',
    params,
    params2,
  ] as const
}

export function useGetV1OrganizationsOrganizationIdServicesServiceIdClickpipesContext<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickpipes']['context']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickpipes']['context']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v1.organizations>['services']
      >['clickpipes']['context']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdServicesServiceIdClickpipesContextKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickpipes']['context']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          .clickpipes.context.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1OrganizationsOrganizationIdServicesServiceIdClickpipesContext<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickpipes']['context']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickpipes']['context']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v1.organizations>['services']
      >['clickpipes']['context']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdServicesServiceIdClickpipesContextKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickpipes']['context']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          .clickpipes.context.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdKey(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
  >[0],
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/clickpipes/{clickPipeId}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdKey(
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
              ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          .clickpipes(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdKey(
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
              ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          .clickpipes(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/clickpipes/{clickPipeId}',
    'DELETE',
  ] as const
}

export function useDeleteV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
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
            ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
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
            ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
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
                ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          .clickpipes(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/clickpipes/{clickPipeId}',
    'PATCH',
  ] as const
}

export function usePatchV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
        >['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
            >['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
          >['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPatchV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
            >['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
          >['patch']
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
                ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          .clickpipes(params3)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdSettingsKey(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
  >[0],
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/clickpipes/{clickPipeId}/settings',
    params,
    params2,
    params3,
  ] as const
}

export function useGetV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdSettings<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
        >['settings']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
            >['settings']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
      >['settings']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdSettingsKey(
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
              ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
            >['settings']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          .clickpipes(params3)
          .settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdSettings<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
        >['settings']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
            >['settings']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
      >['settings']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdSettingsKey(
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
              ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
            >['settings']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          .clickpipes(params3)
          .settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdSettingsKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/clickpipes/{clickPipeId}/settings',
    'PUT',
  ] as const
}

export function usePutV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdSettings<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
        >['settings']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
            >['settings']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
          >['settings']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
          >['settings']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPutV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdSettingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
            >['settings']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
          >['settings']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
          >['settings']['put']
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
                ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
              >['settings']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
              >['settings']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          .clickpipes(params3)
          .settings.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1OrganizationsOrganizationIdServicesServiceIdClickpipesSchemaDiscoveryKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/clickpipes/schemaDiscovery',
    'POST',
  ] as const
}

export function usePostV1OrganizationsOrganizationIdServicesServiceIdClickpipesSchemaDiscovery<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickpipes']['schemaDiscovery']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickpipes']['schemaDiscovery']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickpipes']['schemaDiscovery']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickpipes']['schemaDiscovery']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostV1OrganizationsOrganizationIdServicesServiceIdClickpipesSchemaDiscoveryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickpipes']['schemaDiscovery']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickpipes']['schemaDiscovery']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickpipes']['schemaDiscovery']['post']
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
                ReturnType<typeof client.v1.organizations>['services']
              >['clickpipes']['schemaDiscovery']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['clickpipes']['schemaDiscovery']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          .clickpipes.schemaDiscovery.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdScalingKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/clickpipes/{clickPipeId}/scaling',
    'PATCH',
  ] as const
}

export function usePatchV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdScaling<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
        >['scaling']['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
            >['scaling']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
          >['scaling']['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
          >['scaling']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPatchV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdScalingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
            >['scaling']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
          >['scaling']['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
          >['scaling']['patch']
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
                ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
              >['scaling']['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
              >['scaling']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          .clickpipes(params3)
          .scaling.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdStateKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/clickpipes/{clickPipeId}/state',
    'PATCH',
  ] as const
}

export function usePatchV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdState<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
        >['state']['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
            >['state']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
          >['state']['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
          >['state']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPatchV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdStateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
            >['state']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
          >['state']['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
          >['state']['patch']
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
                ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
              >['state']['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickpipes']
              >['state']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          .clickpipes(params3)
          .state.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1OrganizationsOrganizationIdServicesServiceIdClickpipesCdcScalingKey(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/clickpipesCdcScaling',
    params,
    params2,
  ] as const
}

export function useGetV1OrganizationsOrganizationIdServicesServiceIdClickpipesCdcScaling<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickpipesCdcScaling']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickpipesCdcScaling']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v1.organizations>['services']
      >['clickpipesCdcScaling']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdServicesServiceIdClickpipesCdcScalingKey(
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
              ReturnType<typeof client.v1.organizations>['services']
            >['clickpipesCdcScaling']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          .clickpipesCdcScaling.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1OrganizationsOrganizationIdServicesServiceIdClickpipesCdcScaling<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickpipesCdcScaling']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickpipesCdcScaling']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v1.organizations>['services']
      >['clickpipesCdcScaling']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdServicesServiceIdClickpipesCdcScalingKey(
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
              ReturnType<typeof client.v1.organizations>['services']
            >['clickpipesCdcScaling']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          .clickpipesCdcScaling.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchV1OrganizationsOrganizationIdServicesServiceIdClickpipesCdcScalingKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/clickpipesCdcScaling',
    'PATCH',
  ] as const
}

export function usePatchV1OrganizationsOrganizationIdServicesServiceIdClickpipesCdcScaling<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickpipesCdcScaling']['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickpipesCdcScaling']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickpipesCdcScaling']['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickpipesCdcScaling']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPatchV1OrganizationsOrganizationIdServicesServiceIdClickpipesCdcScalingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickpipesCdcScaling']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickpipesCdcScaling']['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickpipesCdcScaling']['patch']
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
                ReturnType<typeof client.v1.organizations>['services']
              >['clickpipesCdcScaling']['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['clickpipesCdcScaling']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          .clickpipesCdcScaling.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboardsKey(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/clickstack/dashboards',
    params,
    params2,
  ] as const
}

export function useGetV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboards<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickstack']['dashboards']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickstack']['dashboards']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v1.organizations>['services']
      >['clickstack']['dashboards']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboardsKey(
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
              ReturnType<typeof client.v1.organizations>['services']
            >['clickstack']['dashboards']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          .clickstack.dashboards.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboards<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickstack']['dashboards']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickstack']['dashboards']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v1.organizations>['services']
      >['clickstack']['dashboards']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboardsKey(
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
              ReturnType<typeof client.v1.organizations>['services']
            >['clickstack']['dashboards']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          .clickstack.dashboards.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboardsKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/clickstack/dashboards',
    'POST',
  ] as const
}

export function usePostV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboards<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickstack']['dashboards']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickstack']['dashboards']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickstack']['dashboards']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickstack']['dashboards']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboardsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickstack']['dashboards']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickstack']['dashboards']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickstack']['dashboards']['post']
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
                ReturnType<typeof client.v1.organizations>['services']
              >['clickstack']['dashboards']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['clickstack']['dashboards']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          .clickstack.dashboards.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboardsClickStackDashboardIdKey(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['dashboards']
  >[0],
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/clickstack/dashboards/{clickStackDashboardId}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboardsClickStackDashboardId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickstack']['dashboards']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['dashboards']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['clickstack']['dashboards']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickstack']['dashboards']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboardsClickStackDashboardIdKey(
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
                ReturnType<typeof client.v1.organizations>['services']
              >['clickstack']['dashboards']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          .clickstack.dashboards(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboardsClickStackDashboardId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickstack']['dashboards']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['dashboards']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['clickstack']['dashboards']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickstack']['dashboards']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboardsClickStackDashboardIdKey(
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
                ReturnType<typeof client.v1.organizations>['services']
              >['clickstack']['dashboards']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          .clickstack.dashboards(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboardsClickStackDashboardIdKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/clickstack/dashboards/{clickStackDashboardId}',
    'PUT',
  ] as const
}

export function usePutV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboardsClickStackDashboardId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickstack']['dashboards']
        >['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['dashboards']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['clickstack']['dashboards']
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
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickstack']['dashboards']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickstack']['dashboards']
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPutV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboardsClickStackDashboardIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['clickstack']['dashboards']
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
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickstack']['dashboards']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickstack']['dashboards']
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
                ReturnType<
                  ReturnType<typeof client.v1.organizations>['services']
                >['clickstack']['dashboards']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.organizations>['services']
                >['clickstack']['dashboards']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          .clickstack.dashboards(params3)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboardsClickStackDashboardIdKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/clickstack/dashboards/{clickStackDashboardId}',
    'DELETE',
  ] as const
}

export function useDeleteV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboardsClickStackDashboardId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickstack']['dashboards']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['dashboards']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['clickstack']['dashboards']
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
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickstack']['dashboards']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickstack']['dashboards']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getDeleteV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboardsClickStackDashboardIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['clickstack']['dashboards']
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
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickstack']['dashboards']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickstack']['dashboards']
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
                ReturnType<
                  ReturnType<typeof client.v1.organizations>['services']
                >['clickstack']['dashboards']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.organizations>['services']
                >['clickstack']['dashboards']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          .clickstack.dashboards(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboardsValidateKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/clickstack/dashboards/validate',
    'POST',
  ] as const
}

export function usePostV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboardsValidate<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickstack']['dashboards']['validate']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickstack']['dashboards']['validate']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickstack']['dashboards']['validate']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickstack']['dashboards']['validate']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboardsValidateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickstack']['dashboards']['validate']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickstack']['dashboards']['validate']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickstack']['dashboards']['validate']['post']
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
                ReturnType<typeof client.v1.organizations>['services']
              >['clickstack']['dashboards']['validate']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['clickstack']['dashboards']['validate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          .clickstack.dashboards.validate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsKey(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.v1.organizations>['services']
    >['clickstack']['alerts']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/clickstack/alerts',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetV1OrganizationsOrganizationIdServicesServiceIdClickstackAlerts<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickstack']['alerts']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickstack']['alerts']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v1.organizations>['services']
      >['clickstack']['alerts']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsKey(
            params,
            params2,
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
              ReturnType<typeof client.v1.organizations>['services']
            >['clickstack']['alerts']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          .clickstack.alerts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1OrganizationsOrganizationIdServicesServiceIdClickstackAlerts<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickstack']['alerts']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickstack']['alerts']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v1.organizations>['services']
      >['clickstack']['alerts']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsKey(
            params,
            params2,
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
              ReturnType<typeof client.v1.organizations>['services']
            >['clickstack']['alerts']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          .clickstack.alerts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/clickstack/alerts',
    'POST',
  ] as const
}

export function usePostV1OrganizationsOrganizationIdServicesServiceIdClickstackAlerts<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickstack']['alerts']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickstack']['alerts']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickstack']['alerts']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickstack']['alerts']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickstack']['alerts']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickstack']['alerts']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickstack']['alerts']['post']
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
                ReturnType<typeof client.v1.organizations>['services']
              >['clickstack']['alerts']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['clickstack']['alerts']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          .clickstack.alerts.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1OrganizationsOrganizationIdServicesServiceIdClickstackSourcesKey(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/clickstack/sources',
    params,
    params2,
  ] as const
}

export function useGetV1OrganizationsOrganizationIdServicesServiceIdClickstackSources<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickstack']['sources']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickstack']['sources']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v1.organizations>['services']
      >['clickstack']['sources']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdServicesServiceIdClickstackSourcesKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickstack']['sources']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          .clickstack.sources.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1OrganizationsOrganizationIdServicesServiceIdClickstackSources<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickstack']['sources']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickstack']['sources']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v1.organizations>['services']
      >['clickstack']['sources']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdServicesServiceIdClickstackSourcesKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickstack']['sources']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          .clickstack.sources.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1OrganizationsOrganizationIdServicesServiceIdClickstackSourcesKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/clickstack/sources',
    'POST',
  ] as const
}

export function usePostV1OrganizationsOrganizationIdServicesServiceIdClickstackSources<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickstack']['sources']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickstack']['sources']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickstack']['sources']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickstack']['sources']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostV1OrganizationsOrganizationIdServicesServiceIdClickstackSourcesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickstack']['sources']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickstack']['sources']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickstack']['sources']['post']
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
                ReturnType<typeof client.v1.organizations>['services']
              >['clickstack']['sources']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['clickstack']['sources']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          .clickstack.sources.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1OrganizationsOrganizationIdServicesServiceIdClickstackSourcesClickStackSourceIdKey(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['sources']
  >[0],
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/clickstack/sources/{clickStackSourceId}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetV1OrganizationsOrganizationIdServicesServiceIdClickstackSourcesClickStackSourceId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickstack']['sources']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['sources']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['clickstack']['sources']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['sources']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdServicesServiceIdClickstackSourcesClickStackSourceIdKey(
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
                ReturnType<typeof client.v1.organizations>['services']
              >['clickstack']['sources']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          .clickstack.sources(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1OrganizationsOrganizationIdServicesServiceIdClickstackSourcesClickStackSourceId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickstack']['sources']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['sources']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['clickstack']['sources']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['sources']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdServicesServiceIdClickstackSourcesClickStackSourceIdKey(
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
                ReturnType<typeof client.v1.organizations>['services']
              >['clickstack']['sources']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          .clickstack.sources(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1OrganizationsOrganizationIdServicesServiceIdClickstackSourcesClickStackSourceIdKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/clickstack/sources/{clickStackSourceId}',
    'PUT',
  ] as const
}

export function usePutV1OrganizationsOrganizationIdServicesServiceIdClickstackSourcesClickStackSourceId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickstack']['sources']
        >['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['sources']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['clickstack']['sources']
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
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickstack']['sources']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickstack']['sources']
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPutV1OrganizationsOrganizationIdServicesServiceIdClickstackSourcesClickStackSourceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['clickstack']['sources']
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
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickstack']['sources']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickstack']['sources']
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
                ReturnType<
                  ReturnType<typeof client.v1.organizations>['services']
                >['clickstack']['sources']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.organizations>['services']
                >['clickstack']['sources']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          .clickstack.sources(params3)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1OrganizationsOrganizationIdServicesServiceIdClickstackSourcesClickStackSourceIdKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/clickstack/sources/{clickStackSourceId}',
    'DELETE',
  ] as const
}

export function useDeleteV1OrganizationsOrganizationIdServicesServiceIdClickstackSourcesClickStackSourceId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickstack']['sources']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['sources']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['clickstack']['sources']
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
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickstack']['sources']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickstack']['sources']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getDeleteV1OrganizationsOrganizationIdServicesServiceIdClickstackSourcesClickStackSourceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['clickstack']['sources']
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
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickstack']['sources']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickstack']['sources']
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
                ReturnType<
                  ReturnType<typeof client.v1.organizations>['services']
                >['clickstack']['sources']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.organizations>['services']
                >['clickstack']['sources']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          .clickstack.sources(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsClickStackAlertIdKey(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['alerts']
  >[0],
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/clickstack/alerts/{clickStackAlertId}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsClickStackAlertId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['alerts']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['alerts']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['clickstack']['alerts']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['alerts']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsClickStackAlertIdKey(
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
                ReturnType<typeof client.v1.organizations>['services']
              >['clickstack']['alerts']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          .clickstack.alerts(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsClickStackAlertId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['alerts']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['alerts']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['clickstack']['alerts']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['alerts']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsClickStackAlertIdKey(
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
                ReturnType<typeof client.v1.organizations>['services']
              >['clickstack']['alerts']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          .clickstack.alerts(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsClickStackAlertIdKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/clickstack/alerts/{clickStackAlertId}',
    'PUT',
  ] as const
}

export function usePutV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsClickStackAlertId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['alerts']
        >['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['alerts']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['clickstack']['alerts']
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
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickstack']['alerts']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickstack']['alerts']
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPutV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsClickStackAlertIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['clickstack']['alerts']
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
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickstack']['alerts']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickstack']['alerts']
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
                ReturnType<
                  ReturnType<typeof client.v1.organizations>['services']
                >['clickstack']['alerts']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.organizations>['services']
                >['clickstack']['alerts']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          .clickstack.alerts(params3)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsClickStackAlertIdKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/clickstack/alerts/{clickStackAlertId}',
    'DELETE',
  ] as const
}

export function useDeleteV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsClickStackAlertId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['alerts']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['alerts']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['clickstack']['alerts']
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
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickstack']['alerts']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickstack']['alerts']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getDeleteV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsClickStackAlertIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['clickstack']['alerts']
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
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickstack']['alerts']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickstack']['alerts']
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
                ReturnType<
                  ReturnType<typeof client.v1.organizations>['services']
                >['clickstack']['alerts']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.organizations>['services']
                >['clickstack']['alerts']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          .clickstack.alerts(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsClickStackAlertIdSilencedKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/clickstack/alerts/{clickStackAlertId}/silenced',
    'POST',
  ] as const
}

export function usePostV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsClickStackAlertIdSilenced<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['alerts']
        >['silenced']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['alerts']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['clickstack']['alerts']
            >['silenced']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickstack']['alerts']
          >['silenced']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickstack']['alerts']
          >['silenced']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsClickStackAlertIdSilencedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['clickstack']['alerts']
            >['silenced']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickstack']['alerts']
          >['silenced']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickstack']['alerts']
          >['silenced']['post']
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
                ReturnType<
                  ReturnType<typeof client.v1.organizations>['services']
                >['clickstack']['alerts']
              >['silenced']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.organizations>['services']
                >['clickstack']['alerts']
              >['silenced']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          .clickstack.alerts(params3)
          .silenced.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsClickStackAlertIdSilencedKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/clickstack/alerts/{clickStackAlertId}/silenced',
    'DELETE',
  ] as const
}

export function useDeleteV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsClickStackAlertIdSilenced<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['alerts']
        >['silenced']['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['alerts']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['clickstack']['alerts']
            >['silenced']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickstack']['alerts']
          >['silenced']['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickstack']['alerts']
          >['silenced']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getDeleteV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsClickStackAlertIdSilencedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['clickstack']['alerts']
            >['silenced']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickstack']['alerts']
          >['silenced']['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickstack']['alerts']
          >['silenced']['delete']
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
                ReturnType<
                  ReturnType<typeof client.v1.organizations>['services']
                >['clickstack']['alerts']
              >['silenced']['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.organizations>['services']
                >['clickstack']['alerts']
              >['silenced']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          .clickstack.alerts(params3)
          .silenced.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1OrganizationsOrganizationIdServicesServiceIdClickstackWebhooksKey(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.v1.organizations>['services']
    >['clickstack']['webhooks']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/clickstack/webhooks',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetV1OrganizationsOrganizationIdServicesServiceIdClickstackWebhooks<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickstack']['webhooks']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickstack']['webhooks']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v1.organizations>['services']
      >['clickstack']['webhooks']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdServicesServiceIdClickstackWebhooksKey(
            params,
            params2,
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
              ReturnType<typeof client.v1.organizations>['services']
            >['clickstack']['webhooks']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          .clickstack.webhooks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1OrganizationsOrganizationIdServicesServiceIdClickstackWebhooks<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickstack']['webhooks']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickstack']['webhooks']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v1.organizations>['services']
      >['clickstack']['webhooks']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdServicesServiceIdClickstackWebhooksKey(
            params,
            params2,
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
              ReturnType<typeof client.v1.organizations>['services']
            >['clickstack']['webhooks']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          .clickstack.webhooks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1OrganizationsOrganizationIdServicesServiceIdClickstackWebhooksKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/clickstack/webhooks',
    'POST',
  ] as const
}

export function usePostV1OrganizationsOrganizationIdServicesServiceIdClickstackWebhooks<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickstack']['webhooks']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickstack']['webhooks']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickstack']['webhooks']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickstack']['webhooks']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostV1OrganizationsOrganizationIdServicesServiceIdClickstackWebhooksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickstack']['webhooks']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickstack']['webhooks']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickstack']['webhooks']['post']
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
                ReturnType<typeof client.v1.organizations>['services']
              >['clickstack']['webhooks']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['clickstack']['webhooks']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          .clickstack.webhooks.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1OrganizationsOrganizationIdServicesServiceIdClickstackWebhooksValidateKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/clickstack/webhooks/validate',
    'POST',
  ] as const
}

export function usePostV1OrganizationsOrganizationIdServicesServiceIdClickstackWebhooksValidate<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickstack']['webhooks']['validate']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickstack']['webhooks']['validate']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickstack']['webhooks']['validate']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickstack']['webhooks']['validate']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostV1OrganizationsOrganizationIdServicesServiceIdClickstackWebhooksValidateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickstack']['webhooks']['validate']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickstack']['webhooks']['validate']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickstack']['webhooks']['validate']['post']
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
                ReturnType<typeof client.v1.organizations>['services']
              >['clickstack']['webhooks']['validate']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['clickstack']['webhooks']['validate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          .clickstack.webhooks.validate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV1OrganizationsOrganizationIdServicesServiceIdClickstackWebhooksClickStackWebhookIdKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/clickstack/webhooks/{clickStackWebhookId}',
    'PUT',
  ] as const
}

export function usePutV1OrganizationsOrganizationIdServicesServiceIdClickstackWebhooksClickStackWebhookId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickstack']['webhooks']
        >['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['webhooks']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['clickstack']['webhooks']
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
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickstack']['webhooks']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickstack']['webhooks']
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPutV1OrganizationsOrganizationIdServicesServiceIdClickstackWebhooksClickStackWebhookIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['clickstack']['webhooks']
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
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickstack']['webhooks']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickstack']['webhooks']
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
                ReturnType<
                  ReturnType<typeof client.v1.organizations>['services']
                >['clickstack']['webhooks']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.organizations>['services']
                >['clickstack']['webhooks']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          .clickstack.webhooks(params3)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1OrganizationsOrganizationIdServicesServiceIdClickstackWebhooksClickStackWebhookIdKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/clickstack/webhooks/{clickStackWebhookId}',
    'DELETE',
  ] as const
}

export function useDeleteV1OrganizationsOrganizationIdServicesServiceIdClickstackWebhooksClickStackWebhookId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickstack']['webhooks']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['webhooks']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['clickstack']['webhooks']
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
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickstack']['webhooks']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickstack']['webhooks']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getDeleteV1OrganizationsOrganizationIdServicesServiceIdClickstackWebhooksClickStackWebhookIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['clickstack']['webhooks']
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
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickstack']['webhooks']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickstack']['webhooks']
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
                ReturnType<
                  ReturnType<typeof client.v1.organizations>['services']
                >['clickstack']['webhooks']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.organizations>['services']
                >['clickstack']['webhooks']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          .clickstack.webhooks(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1OrganizationsOrganizationIdServicesServiceIdClickstackRolesKey(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/clickstack/roles',
    params,
    params2,
  ] as const
}

export function useGetV1OrganizationsOrganizationIdServicesServiceIdClickstackRoles<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickstack']['roles']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickstack']['roles']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v1.organizations>['services']
      >['clickstack']['roles']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdServicesServiceIdClickstackRolesKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickstack']['roles']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          .clickstack.roles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1OrganizationsOrganizationIdServicesServiceIdClickstackRoles<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickstack']['roles']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickstack']['roles']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v1.organizations>['services']
      >['clickstack']['roles']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdServicesServiceIdClickstackRolesKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickstack']['roles']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          .clickstack.roles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1OrganizationsOrganizationIdServicesServiceIdClickstackRolesKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/clickstack/roles',
    'POST',
  ] as const
}

export function usePostV1OrganizationsOrganizationIdServicesServiceIdClickstackRoles<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickstack']['roles']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickstack']['roles']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickstack']['roles']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickstack']['roles']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostV1OrganizationsOrganizationIdServicesServiceIdClickstackRolesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickstack']['roles']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickstack']['roles']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickstack']['roles']['post']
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
                ReturnType<typeof client.v1.organizations>['services']
              >['clickstack']['roles']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['clickstack']['roles']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          .clickstack.roles.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1OrganizationsOrganizationIdServicesServiceIdClickstackRolesClickStackRoleIdKey(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['roles']
  >[0],
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/clickstack/roles/{clickStackRoleId}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetV1OrganizationsOrganizationIdServicesServiceIdClickstackRolesClickStackRoleId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['roles']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['roles']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['clickstack']['roles']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['roles']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdServicesServiceIdClickstackRolesClickStackRoleIdKey(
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
                ReturnType<typeof client.v1.organizations>['services']
              >['clickstack']['roles']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          .clickstack.roles(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1OrganizationsOrganizationIdServicesServiceIdClickstackRolesClickStackRoleId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['roles']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['roles']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['clickstack']['roles']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['roles']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdServicesServiceIdClickstackRolesClickStackRoleIdKey(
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
                ReturnType<typeof client.v1.organizations>['services']
              >['clickstack']['roles']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          .clickstack.roles(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1OrganizationsOrganizationIdServicesServiceIdClickstackRolesClickStackRoleIdKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/clickstack/roles/{clickStackRoleId}',
    'PUT',
  ] as const
}

export function usePutV1OrganizationsOrganizationIdServicesServiceIdClickstackRolesClickStackRoleId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['roles']
        >['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['roles']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['clickstack']['roles']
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
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickstack']['roles']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickstack']['roles']
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPutV1OrganizationsOrganizationIdServicesServiceIdClickstackRolesClickStackRoleIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['clickstack']['roles']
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
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickstack']['roles']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickstack']['roles']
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
                ReturnType<
                  ReturnType<typeof client.v1.organizations>['services']
                >['clickstack']['roles']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.organizations>['services']
                >['clickstack']['roles']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          .clickstack.roles(params3)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1OrganizationsOrganizationIdServicesServiceIdClickstackRolesClickStackRoleIdKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/clickstack/roles/{clickStackRoleId}',
    'DELETE',
  ] as const
}

export function useDeleteV1OrganizationsOrganizationIdServicesServiceIdClickstackRolesClickStackRoleId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['roles']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['clickstack']['roles']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['clickstack']['roles']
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
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickstack']['roles']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickstack']['roles']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getDeleteV1OrganizationsOrganizationIdServicesServiceIdClickstackRolesClickStackRoleIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['clickstack']['roles']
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
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickstack']['roles']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickstack']['roles']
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
                ReturnType<
                  ReturnType<typeof client.v1.organizations>['services']
                >['clickstack']['roles']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.organizations>['services']
                >['clickstack']['roles']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          .clickstack.roles(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1OrganizationsOrganizationIdServicesServiceIdClickstackSavedSearchesKey(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.v1.organizations>['services']
    >['clickstack']['saved-searches']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/clickstack/saved-searches',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetV1OrganizationsOrganizationIdServicesServiceIdClickstackSavedSearches<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickstack']['saved-searches']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickstack']['saved-searches']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v1.organizations>['services']
      >['clickstack']['saved-searches']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdServicesServiceIdClickstackSavedSearchesKey(
            params,
            params2,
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
              ReturnType<typeof client.v1.organizations>['services']
            >['clickstack']['saved-searches']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          .clickstack['saved-searches'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1OrganizationsOrganizationIdServicesServiceIdClickstackSavedSearches<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickstack']['saved-searches']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickstack']['saved-searches']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v1.organizations>['services']
      >['clickstack']['saved-searches']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdServicesServiceIdClickstackSavedSearchesKey(
            params,
            params2,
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
              ReturnType<typeof client.v1.organizations>['services']
            >['clickstack']['saved-searches']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          .clickstack['saved-searches'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1OrganizationsOrganizationIdServicesServiceIdClickstackSavedSearchesKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/clickstack/saved-searches',
    'POST',
  ] as const
}

export function usePostV1OrganizationsOrganizationIdServicesServiceIdClickstackSavedSearches<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickstack']['saved-searches']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickstack']['saved-searches']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickstack']['saved-searches']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickstack']['saved-searches']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostV1OrganizationsOrganizationIdServicesServiceIdClickstackSavedSearchesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickstack']['saved-searches']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickstack']['saved-searches']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickstack']['saved-searches']['post']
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
                ReturnType<typeof client.v1.organizations>['services']
              >['clickstack']['saved-searches']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['clickstack']['saved-searches']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          .clickstack['saved-searches'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1OrganizationsOrganizationIdServicesServiceIdClickstackSavedSearchesClickStackSavedSearchIdKey(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.v1.organizations>['services']
    >['clickstack']['saved-searches']
  >[0],
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/clickstack/saved-searches/{clickStackSavedSearchId}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetV1OrganizationsOrganizationIdServicesServiceIdClickstackSavedSearchesClickStackSavedSearchId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickstack']['saved-searches']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.v1.organizations>['services']
    >['clickstack']['saved-searches']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['clickstack']['saved-searches']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickstack']['saved-searches']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdServicesServiceIdClickstackSavedSearchesClickStackSavedSearchIdKey(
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
                ReturnType<typeof client.v1.organizations>['services']
              >['clickstack']['saved-searches']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          .clickstack['saved-searches'](params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1OrganizationsOrganizationIdServicesServiceIdClickstackSavedSearchesClickStackSavedSearchId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickstack']['saved-searches']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.v1.organizations>['services']
    >['clickstack']['saved-searches']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['clickstack']['saved-searches']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickstack']['saved-searches']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdServicesServiceIdClickstackSavedSearchesClickStackSavedSearchIdKey(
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
                ReturnType<typeof client.v1.organizations>['services']
              >['clickstack']['saved-searches']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          .clickstack['saved-searches'](params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1OrganizationsOrganizationIdServicesServiceIdClickstackSavedSearchesClickStackSavedSearchIdKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/clickstack/saved-searches/{clickStackSavedSearchId}',
    'PUT',
  ] as const
}

export function usePutV1OrganizationsOrganizationIdServicesServiceIdClickstackSavedSearchesClickStackSavedSearchId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickstack']['saved-searches']
        >['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.v1.organizations>['services']
    >['clickstack']['saved-searches']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['clickstack']['saved-searches']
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
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickstack']['saved-searches']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickstack']['saved-searches']
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPutV1OrganizationsOrganizationIdServicesServiceIdClickstackSavedSearchesClickStackSavedSearchIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['clickstack']['saved-searches']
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
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickstack']['saved-searches']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickstack']['saved-searches']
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
                ReturnType<
                  ReturnType<typeof client.v1.organizations>['services']
                >['clickstack']['saved-searches']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.organizations>['services']
                >['clickstack']['saved-searches']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          .clickstack['saved-searches'](params3)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1OrganizationsOrganizationIdServicesServiceIdClickstackSavedSearchesClickStackSavedSearchIdKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/clickstack/saved-searches/{clickStackSavedSearchId}',
    'DELETE',
  ] as const
}

export function useDeleteV1OrganizationsOrganizationIdServicesServiceIdClickstackSavedSearchesClickStackSavedSearchId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickstack']['saved-searches']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.v1.organizations>['services']
    >['clickstack']['saved-searches']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['clickstack']['saved-searches']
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
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickstack']['saved-searches']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickstack']['saved-searches']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getDeleteV1OrganizationsOrganizationIdServicesServiceIdClickstackSavedSearchesClickStackSavedSearchIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['clickstack']['saved-searches']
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
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickstack']['saved-searches']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickstack']['saved-searches']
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
                ReturnType<
                  ReturnType<typeof client.v1.organizations>['services']
                >['clickstack']['saved-searches']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.organizations>['services']
                >['clickstack']['saved-searches']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          .clickstack['saved-searches'](params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1OrganizationsOrganizationIdPostgresKey(
  params: Parameters<typeof client.v1.organizations>[0],
) {
  return ['v1', '/v1/organizations/{organizationId}/postgres', params] as const
}

export function useGetV1OrganizationsOrganizationIdPostgres<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['postgres']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['postgres']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.organizations>['postgres']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdPostgresKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['postgres']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.organizations(params).postgres.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1OrganizationsOrganizationIdPostgres<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['postgres']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['postgres']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.organizations>['postgres']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdPostgresKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['postgres']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.organizations(params).postgres.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1OrganizationsOrganizationIdPostgresKey() {
  return ['v1', '/v1/organizations/{organizationId}/postgres', 'POST'] as const
}

export function usePostV1OrganizationsOrganizationIdPostgres<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['postgres']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['postgres']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.organizations>['postgres']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.organizations>['postgres']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1OrganizationsOrganizationIdPostgresKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['postgres']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.organizations>['postgres']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.organizations>['postgres']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.organizations>['postgres']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.organizations>['postgres']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .organizations(params)
          .postgres.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1OrganizationsOrganizationIdPostgresPrometheusKey(
  params: Parameters<typeof client.v1.organizations>[0],
) {
  return ['v1', '/v1/organizations/{organizationId}/postgres/prometheus', params] as const
}

export function useGetV1OrganizationsOrganizationIdPostgresPrometheus<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.organizations>['postgres']['prometheus']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.organizations>['postgres']['prometheus']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.organizations>['postgres']['prometheus']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdPostgresPrometheusKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.organizations>['postgres']['prometheus']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .postgres.prometheus.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1OrganizationsOrganizationIdPostgresPrometheus<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.organizations>['postgres']['prometheus']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.organizations>['postgres']['prometheus']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.organizations>['postgres']['prometheus']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdPostgresPrometheusKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.organizations>['postgres']['prometheus']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .postgres.prometheus.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1OrganizationsOrganizationIdPostgresPostgresIdKey(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0],
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/postgres/{postgresId}',
    params,
    params2,
  ] as const
}

export function useGetV1OrganizationsOrganizationIdPostgresPostgresId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdPostgresPostgresIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .postgres(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1OrganizationsOrganizationIdPostgresPostgresId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdPostgresPostgresIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .postgres(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1OrganizationsOrganizationIdPostgresPostgresIdKey() {
  return ['v1', '/v1/organizations/{organizationId}/postgres/{postgresId}', 'DELETE'] as const
}

export function useDeleteV1OrganizationsOrganizationIdPostgresPostgresId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1OrganizationsOrganizationIdPostgresPostgresIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['delete']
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
              ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .organizations(params)
          .postgres(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV1OrganizationsOrganizationIdPostgresPostgresIdKey() {
  return ['v1', '/v1/organizations/{organizationId}/postgres/{postgresId}', 'PATCH'] as const
}

export function usePatchV1OrganizationsOrganizationIdPostgresPostgresId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1OrganizationsOrganizationIdPostgresPostgresIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['patch']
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
              ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .organizations(params)
          .postgres(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1OrganizationsOrganizationIdPostgresPostgresIdCaCertificatesKey(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0],
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/postgres/{postgresId}/caCertificates',
    params,
    params2,
  ] as const
}

export function useGetV1OrganizationsOrganizationIdPostgresPostgresIdCaCertificates<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['caCertificates']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['postgres']
            >['caCertificates']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['caCertificates']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdPostgresPostgresIdCaCertificatesKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['postgres']
            >['caCertificates']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .postgres(params2)
          .caCertificates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1OrganizationsOrganizationIdPostgresPostgresIdCaCertificates<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['caCertificates']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['postgres']
            >['caCertificates']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['caCertificates']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdPostgresPostgresIdCaCertificatesKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['postgres']
            >['caCertificates']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .postgres(params2)
          .caCertificates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1OrganizationsOrganizationIdPostgresPostgresIdRestoredServiceKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/postgres/{postgresId}/restoredService',
    'POST',
  ] as const
}

export function usePostV1OrganizationsOrganizationIdPostgresPostgresIdRestoredService<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['postgres']
        >['restoredService']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['postgres']
            >['restoredService']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['postgres']
          >['restoredService']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['postgres']
          >['restoredService']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostV1OrganizationsOrganizationIdPostgresPostgresIdRestoredServiceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['postgres']
            >['restoredService']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['postgres']
          >['restoredService']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['postgres']
          >['restoredService']['post']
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
                ReturnType<typeof client.v1.organizations>['postgres']
              >['restoredService']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['postgres']
              >['restoredService']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .organizations(params)
          .postgres(params2)
          .restoredService.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV1OrganizationsOrganizationIdPostgresPostgresIdPasswordKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/postgres/{postgresId}/password',
    'PATCH',
  ] as const
}

export function usePatchV1OrganizationsOrganizationIdPostgresPostgresIdPassword<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['password']['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['password']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['password']['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['password']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1OrganizationsOrganizationIdPostgresPostgresIdPasswordKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['password']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['password']['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['password']['patch']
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
                ReturnType<typeof client.v1.organizations>['postgres']
              >['password']['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['postgres']
              >['password']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .organizations(params)
          .postgres(params2)
          .password.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV1OrganizationsOrganizationIdPostgresPostgresIdStateKey() {
  return ['v1', '/v1/organizations/{organizationId}/postgres/{postgresId}/state', 'PATCH'] as const
}

export function usePatchV1OrganizationsOrganizationIdPostgresPostgresIdState<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['state']['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['state']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['state']['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['state']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1OrganizationsOrganizationIdPostgresPostgresIdStateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['state']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['state']['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['state']['patch']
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
              ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['state']['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['state']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .organizations(params)
          .postgres(params2)
          .state.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1OrganizationsOrganizationIdPostgresPostgresIdReadReplicaKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/postgres/{postgresId}/readReplica',
    'POST',
  ] as const
}

export function usePostV1OrganizationsOrganizationIdPostgresPostgresIdReadReplica<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['readReplica']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['postgres']
            >['readReplica']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['readReplica']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['readReplica']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1OrganizationsOrganizationIdPostgresPostgresIdReadReplicaKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['postgres']
            >['readReplica']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['readReplica']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['readReplica']['post']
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
                ReturnType<typeof client.v1.organizations>['postgres']
              >['readReplica']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['postgres']
              >['readReplica']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .organizations(params)
          .postgres(params2)
          .readReplica.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1OrganizationsOrganizationIdPostgresPostgresIdConfigKey(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0],
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/postgres/{postgresId}/config',
    params,
    params2,
  ] as const
}

export function useGetV1OrganizationsOrganizationIdPostgresPostgresIdConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['config']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['config']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['config']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdPostgresPostgresIdConfigKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['config']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .postgres(params2)
          .config.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1OrganizationsOrganizationIdPostgresPostgresIdConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['config']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['config']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['config']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdPostgresPostgresIdConfigKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['config']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .postgres(params2)
          .config.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1OrganizationsOrganizationIdPostgresPostgresIdConfigKey() {
  return ['v1', '/v1/organizations/{organizationId}/postgres/{postgresId}/config', 'POST'] as const
}

export function usePostV1OrganizationsOrganizationIdPostgresPostgresIdConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['config']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['config']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['config']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['config']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1OrganizationsOrganizationIdPostgresPostgresIdConfigKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['config']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['config']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['config']['post']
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
              ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['config']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['config']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .organizations(params)
          .postgres(params2)
          .config.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV1OrganizationsOrganizationIdPostgresPostgresIdConfigKey() {
  return ['v1', '/v1/organizations/{organizationId}/postgres/{postgresId}/config', 'PATCH'] as const
}

export function usePatchV1OrganizationsOrganizationIdPostgresPostgresIdConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['config']['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['config']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['config']['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['config']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1OrganizationsOrganizationIdPostgresPostgresIdConfigKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['config']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['config']['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['config']['patch']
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
              ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['config']['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['config']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .organizations(params)
          .postgres(params2)
          .config.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1OrganizationsOrganizationIdPostgresPostgresIdPrometheusKey(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0],
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/postgres/{postgresId}/prometheus',
    params,
    params2,
  ] as const
}

export function useGetV1OrganizationsOrganizationIdPostgresPostgresIdPrometheus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['prometheus']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['prometheus']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['prometheus']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdPostgresPostgresIdPrometheusKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['prometheus']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .postgres(params2)
          .prometheus.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1OrganizationsOrganizationIdPostgresPostgresIdPrometheus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['prometheus']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['prometheus']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['prometheus']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdPostgresPostgresIdPrometheusKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['prometheus']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .postgres(params2)
          .prometheus.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1OrganizationsOrganizationIdPostgresPostgresIdMetricsKey(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['metrics']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/organizations/{organizationId}/postgres/{postgresId}/metrics',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetV1OrganizationsOrganizationIdPostgresPostgresIdMetrics<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['metrics']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['metrics']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['metrics']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdPostgresPostgresIdMetricsKey(
            params,
            params2,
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
            ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['metrics']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .postgres(params2)
          .metrics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1OrganizationsOrganizationIdPostgresPostgresIdMetrics<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['metrics']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['metrics']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['metrics']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdPostgresPostgresIdMetricsKey(
            params,
            params2,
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
            ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['metrics']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .postgres(params2)
          .metrics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1OrganizationsOrganizationIdPostgresPostgresIdPrivateEndpointKey(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0],
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/postgres/{postgresId}/privateEndpoint',
    params,
    params2,
  ] as const
}

export function useGetV1OrganizationsOrganizationIdPostgresPostgresIdPrivateEndpoint<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['privateEndpoint']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['postgres']
            >['privateEndpoint']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['privateEndpoint']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdPostgresPostgresIdPrivateEndpointKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['postgres']
            >['privateEndpoint']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .postgres(params2)
          .privateEndpoint.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1OrganizationsOrganizationIdPostgresPostgresIdPrivateEndpoint<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['privateEndpoint']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['postgres']
            >['privateEndpoint']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['privateEndpoint']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdPostgresPostgresIdPrivateEndpointKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['postgres']
            >['privateEndpoint']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .postgres(params2)
          .privateEndpoint.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1OrganizationsOrganizationIdPostgresPostgresIdPrivateEndpointKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/postgres/{postgresId}/privateEndpoint',
    'POST',
  ] as const
}

export function usePostV1OrganizationsOrganizationIdPostgresPostgresIdPrivateEndpoint<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['postgres']
        >['privateEndpoint']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['postgres']
            >['privateEndpoint']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['postgres']
          >['privateEndpoint']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['postgres']
          >['privateEndpoint']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostV1OrganizationsOrganizationIdPostgresPostgresIdPrivateEndpointKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['postgres']
            >['privateEndpoint']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['postgres']
          >['privateEndpoint']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['postgres']
          >['privateEndpoint']['post']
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
                ReturnType<typeof client.v1.organizations>['postgres']
              >['privateEndpoint']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['postgres']
              >['privateEndpoint']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .organizations(params)
          .postgres(params2)
          .privateEndpoint.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1OrganizationsOrganizationIdPostgresPostgresIdPrivateEndpointKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/postgres/{postgresId}/privateEndpoint',
    'DELETE',
  ] as const
}

export function useDeleteV1OrganizationsOrganizationIdPostgresPostgresIdPrivateEndpoint<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['postgres']
        >['privateEndpoint']['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['postgres']
            >['privateEndpoint']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['postgres']
          >['privateEndpoint']['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['postgres']
          >['privateEndpoint']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteV1OrganizationsOrganizationIdPostgresPostgresIdPrivateEndpointKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['postgres']
            >['privateEndpoint']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['postgres']
          >['privateEndpoint']['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['postgres']
          >['privateEndpoint']['delete']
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
                ReturnType<typeof client.v1.organizations>['postgres']
              >['privateEndpoint']['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['postgres']
              >['privateEndpoint']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .organizations(params)
          .postgres(params2)
          .privateEndpoint.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV1OrganizationsOrganizationIdPostgresPostgresIdPrivateEndpointKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/postgres/{postgresId}/privateEndpoint',
    'PATCH',
  ] as const
}

export function usePatchV1OrganizationsOrganizationIdPostgresPostgresIdPrivateEndpoint<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['postgres']
        >['privateEndpoint']['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['postgres']
            >['privateEndpoint']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['postgres']
          >['privateEndpoint']['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['postgres']
          >['privateEndpoint']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPatchV1OrganizationsOrganizationIdPostgresPostgresIdPrivateEndpointKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['postgres']
            >['privateEndpoint']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['postgres']
          >['privateEndpoint']['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['postgres']
          >['privateEndpoint']['patch']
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
                ReturnType<typeof client.v1.organizations>['postgres']
              >['privateEndpoint']['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['postgres']
              >['privateEndpoint']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .organizations(params)
          .postgres(params2)
          .privateEndpoint.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1OrganizationsOrganizationIdPostgresPostgresIdBackupsKey(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['backups']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/organizations/{organizationId}/postgres/{postgresId}/backups',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetV1OrganizationsOrganizationIdPostgresPostgresIdBackups<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['backups']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['backups']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['backups']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdPostgresPostgresIdBackupsKey(
            params,
            params2,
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
            ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['backups']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .postgres(params2)
          .backups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1OrganizationsOrganizationIdPostgresPostgresIdBackups<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['backups']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['backups']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['backups']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdPostgresPostgresIdBackupsKey(
            params,
            params2,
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
            ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['backups']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .postgres(params2)
          .backups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1OrganizationsOrganizationIdPostgresPostgresIdSlowQueryPatternsKey(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['slowQueryPatterns']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/organizations/{organizationId}/postgres/{postgresId}/slowQueryPatterns',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetV1OrganizationsOrganizationIdPostgresPostgresIdSlowQueryPatterns<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['postgres']
        >['slowQueryPatterns']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['postgres']
            >['slowQueryPatterns']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['slowQueryPatterns']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdPostgresPostgresIdSlowQueryPatternsKey(
            params,
            params2,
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
              ReturnType<typeof client.v1.organizations>['postgres']
            >['slowQueryPatterns']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .postgres(params2)
          .slowQueryPatterns.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1OrganizationsOrganizationIdPostgresPostgresIdSlowQueryPatterns<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['postgres']
        >['slowQueryPatterns']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['postgres']
            >['slowQueryPatterns']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['slowQueryPatterns']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdPostgresPostgresIdSlowQueryPatternsKey(
            params,
            params2,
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
              ReturnType<typeof client.v1.organizations>['postgres']
            >['slowQueryPatterns']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .postgres(params2)
          .slowQueryPatterns.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1OrganizationsOrganizationIdPostgresPostgresIdSlowQueryPatternsQueryIdKey(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['slowQueryPatterns']
  >[0],
  options: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['slowQueryPatterns']
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/organizations/{organizationId}/postgres/{postgresId}/slowQueryPatterns/{queryId}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function useGetV1OrganizationsOrganizationIdPostgresPostgresIdSlowQueryPatternsQueryId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['slowQueryPatterns']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['slowQueryPatterns']
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['postgres']
              >['slowQueryPatterns']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['slowQueryPatterns']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdPostgresPostgresIdSlowQueryPatternsQueryIdKey(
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
                ReturnType<typeof client.v1.organizations>['postgres']
              >['slowQueryPatterns']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .postgres(params2)
          .slowQueryPatterns(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1OrganizationsOrganizationIdPostgresPostgresIdSlowQueryPatternsQueryId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['slowQueryPatterns']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['slowQueryPatterns']
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['postgres']
              >['slowQueryPatterns']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['slowQueryPatterns']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdPostgresPostgresIdSlowQueryPatternsQueryIdKey(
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
                ReturnType<typeof client.v1.organizations>['postgres']
              >['slowQueryPatterns']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .postgres(params2)
          .slowQueryPatterns(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1OrganizationsOrganizationIdPostgresPostgresIdBlockingQueriesKey(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['blockingQueries']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/organizations/{organizationId}/postgres/{postgresId}/blockingQueries',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetV1OrganizationsOrganizationIdPostgresPostgresIdBlockingQueries<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['blockingQueries']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['postgres']
            >['blockingQueries']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['blockingQueries']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdPostgresPostgresIdBlockingQueriesKey(
            params,
            params2,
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
              ReturnType<typeof client.v1.organizations>['postgres']
            >['blockingQueries']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .postgres(params2)
          .blockingQueries.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1OrganizationsOrganizationIdPostgresPostgresIdBlockingQueries<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['blockingQueries']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['postgres']
            >['blockingQueries']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['blockingQueries']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdPostgresPostgresIdBlockingQueriesKey(
            params,
            params2,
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
              ReturnType<typeof client.v1.organizations>['postgres']
            >['blockingQueries']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .postgres(params2)
          .blockingQueries.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1OrganizationsOrganizationIdPostgresPostgresIdLogsKey(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['logs']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/organizations/{organizationId}/postgres/{postgresId}/logs',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetV1OrganizationsOrganizationIdPostgresPostgresIdLogs<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['logs']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['logs']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['logs']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdPostgresPostgresIdLogsKey(
            params,
            params2,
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
            ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['logs']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .postgres(params2)
          .logs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1OrganizationsOrganizationIdPostgresPostgresIdLogs<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['logs']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['postgres']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['logs']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['logs']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdPostgresPostgresIdLogsKey(
            params,
            params2,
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
            ReturnType<ReturnType<typeof client.v1.organizations>['postgres']>['logs']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .postgres(params2)
          .logs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1OrganizationsOrganizationIdPrivateEndpointConfigKey(
  params: Parameters<typeof client.v1.organizations>[0],
  options: Parameters<
    ReturnType<typeof client.v1.organizations>['privateEndpointConfig']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/organizations/{organizationId}/privateEndpointConfig',
    params,
    keyArgs,
  ] as const
}

export function useGetV1OrganizationsOrganizationIdPrivateEndpointConfig<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.organizations>['privateEndpointConfig']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.organizations>['privateEndpointConfig']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.v1.organizations>['privateEndpointConfig']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdPrivateEndpointConfigKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.organizations>['privateEndpointConfig']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .privateEndpointConfig.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1OrganizationsOrganizationIdPrivateEndpointConfig<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.organizations>['privateEndpointConfig']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.organizations>['privateEndpointConfig']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.v1.organizations>['privateEndpointConfig']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdPrivateEndpointConfigKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.organizations>['privateEndpointConfig']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .privateEndpointConfig.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1OrganizationsOrganizationIdByocInfrastructureKey() {
  return ['v1', '/v1/organizations/{organizationId}/byocInfrastructure', 'POST'] as const
}

export function usePostV1OrganizationsOrganizationIdByocInfrastructure<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.organizations>['byocInfrastructure']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.organizations>['byocInfrastructure']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.organizations>['byocInfrastructure']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.organizations>['byocInfrastructure']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1OrganizationsOrganizationIdByocInfrastructureKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.organizations>['byocInfrastructure']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.organizations>['byocInfrastructure']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.organizations>['byocInfrastructure']['post']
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
              ReturnType<typeof client.v1.organizations>['byocInfrastructure']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.organizations>['byocInfrastructure']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .organizations(params)
          .byocInfrastructure.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1OrganizationsOrganizationIdByocInfrastructureValidateKey() {
  return ['v1', '/v1/organizations/{organizationId}/byocInfrastructure/validate', 'POST'] as const
}

export function usePostV1OrganizationsOrganizationIdByocInfrastructureValidate<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.organizations>['byocInfrastructure']['validate']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['byocInfrastructure']['validate']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.organizations>['byocInfrastructure']['validate']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.organizations>['byocInfrastructure']['validate']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1OrganizationsOrganizationIdByocInfrastructureValidateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['byocInfrastructure']['validate']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.organizations>['byocInfrastructure']['validate']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.organizations>['byocInfrastructure']['validate']['post']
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
              ReturnType<typeof client.v1.organizations>['byocInfrastructure']['validate']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.organizations>['byocInfrastructure']['validate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .organizations(params)
          .byocInfrastructure.validate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdEnrollmentTokenKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/byocInfrastructure/{byocInfrastructureId}/enrollmentToken',
    'POST',
  ] as const
}

export function usePostV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdEnrollmentToken<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['byocInfrastructure']
        >['enrollmentToken']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['byocInfrastructure']
            >['enrollmentToken']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['byocInfrastructure']
          >['enrollmentToken']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['byocInfrastructure']
          >['enrollmentToken']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdEnrollmentTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['byocInfrastructure']
            >['enrollmentToken']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['byocInfrastructure']
          >['enrollmentToken']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['byocInfrastructure']
          >['enrollmentToken']['post']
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
                ReturnType<typeof client.v1.organizations>['byocInfrastructure']
              >['enrollmentToken']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['byocInfrastructure']
              >['enrollmentToken']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .organizations(params)
          .byocInfrastructure(params2)
          .enrollmentToken.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdKey(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>[0],
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/byocInfrastructure/{byocInfrastructureId}',
    params,
    params2,
  ] as const
}

export function useGetV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdKey(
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
            ReturnType<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .byocInfrastructure(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdKey(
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
            ReturnType<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .byocInfrastructure(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/byocInfrastructure/{byocInfrastructureId}',
    'DELETE',
  ] as const
}

export function useDeleteV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>['delete']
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
              ReturnType<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .organizations(params)
          .byocInfrastructure(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/byocInfrastructure/{byocInfrastructureId}',
    'PATCH',
  ] as const
}

export function usePatchV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPatchV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>['patch']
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
              ReturnType<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .organizations(params)
          .byocInfrastructure(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdProgressKey(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>[0],
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/byocInfrastructure/{byocInfrastructureId}/progress',
    params,
    params2,
  ] as const
}

export function useGetV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdProgress<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['byocInfrastructure']
        >['progress']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['byocInfrastructure']
            >['progress']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v1.organizations>['byocInfrastructure']
      >['progress']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdProgressKey(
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
              ReturnType<typeof client.v1.organizations>['byocInfrastructure']
            >['progress']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .byocInfrastructure(params2)
          .progress.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdProgress<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['byocInfrastructure']
        >['progress']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['byocInfrastructure']
            >['progress']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v1.organizations>['byocInfrastructure']
      >['progress']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdProgressKey(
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
              ReturnType<typeof client.v1.organizations>['byocInfrastructure']
            >['progress']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .byocInfrastructure(params2)
          .progress.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdTagsKey(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>[0],
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/byocInfrastructure/{byocInfrastructureId}/tags',
    params,
    params2,
  ] as const
}

export function useGetV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdTags<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>['tags']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['byocInfrastructure']
            >['tags']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>['tags']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdTagsKey(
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
              ReturnType<typeof client.v1.organizations>['byocInfrastructure']
            >['tags']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .byocInfrastructure(params2)
          .tags.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdTags<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>['tags']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['byocInfrastructure']
            >['tags']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>['tags']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdTagsKey(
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
              ReturnType<typeof client.v1.organizations>['byocInfrastructure']
            >['tags']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .byocInfrastructure(params2)
          .tags.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdPrivateEndpointConfigKey(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>[0],
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/byocInfrastructure/{byocInfrastructureId}/privateEndpointConfig',
    params,
    params2,
  ] as const
}

export function useGetV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdPrivateEndpointConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['byocInfrastructure']
        >['privateEndpointConfig']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['byocInfrastructure']
            >['privateEndpointConfig']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v1.organizations>['byocInfrastructure']
      >['privateEndpointConfig']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdPrivateEndpointConfigKey(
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
              ReturnType<typeof client.v1.organizations>['byocInfrastructure']
            >['privateEndpointConfig']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .byocInfrastructure(params2)
          .privateEndpointConfig.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdPrivateEndpointConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['byocInfrastructure']
        >['privateEndpointConfig']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['byocInfrastructure']
            >['privateEndpointConfig']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v1.organizations>['byocInfrastructure']
      >['privateEndpointConfig']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdPrivateEndpointConfigKey(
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
              ReturnType<typeof client.v1.organizations>['byocInfrastructure']
            >['privateEndpointConfig']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .byocInfrastructure(params2)
          .privateEndpointConfig.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdCustomerAuthorizedAccessKey(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>[0],
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/byocInfrastructure/{byocInfrastructureId}/customerAuthorizedAccess',
    params,
    params2,
  ] as const
}

export function useGetV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdCustomerAuthorizedAccess<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['byocInfrastructure']
        >['customerAuthorizedAccess']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['byocInfrastructure']
            >['customerAuthorizedAccess']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v1.organizations>['byocInfrastructure']
      >['customerAuthorizedAccess']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdCustomerAuthorizedAccessKey(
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
              ReturnType<typeof client.v1.organizations>['byocInfrastructure']
            >['customerAuthorizedAccess']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .byocInfrastructure(params2)
          .customerAuthorizedAccess.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdCustomerAuthorizedAccess<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['byocInfrastructure']
        >['customerAuthorizedAccess']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['byocInfrastructure']
            >['customerAuthorizedAccess']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v1.organizations>['byocInfrastructure']
      >['customerAuthorizedAccess']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdCustomerAuthorizedAccessKey(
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
              ReturnType<typeof client.v1.organizations>['byocInfrastructure']
            >['customerAuthorizedAccess']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .byocInfrastructure(params2)
          .customerAuthorizedAccess.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdCustomerAuthorizedAccessKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/byocInfrastructure/{byocInfrastructureId}/customerAuthorizedAccess',
    'PATCH',
  ] as const
}

export function usePatchV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdCustomerAuthorizedAccess<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['byocInfrastructure']
        >['customerAuthorizedAccess']['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['byocInfrastructure']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['byocInfrastructure']
            >['customerAuthorizedAccess']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['byocInfrastructure']
          >['customerAuthorizedAccess']['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['byocInfrastructure']
          >['customerAuthorizedAccess']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPatchV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdCustomerAuthorizedAccessKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['byocInfrastructure']
            >['customerAuthorizedAccess']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['byocInfrastructure']
          >['customerAuthorizedAccess']['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['byocInfrastructure']
          >['customerAuthorizedAccess']['patch']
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
                ReturnType<typeof client.v1.organizations>['byocInfrastructure']
              >['customerAuthorizedAccess']['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['byocInfrastructure']
              >['customerAuthorizedAccess']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .organizations(params)
          .byocInfrastructure(params2)
          .customerAuthorizedAccess.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1OrganizationsOrganizationIdServicesServiceIdClickpipesReversePrivateEndpointsKey(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/clickpipesReversePrivateEndpoints',
    params,
    params2,
  ] as const
}

export function useGetV1OrganizationsOrganizationIdServicesServiceIdClickpipesReversePrivateEndpoints<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickpipesReversePrivateEndpoints']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickpipesReversePrivateEndpoints']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v1.organizations>['services']
      >['clickpipesReversePrivateEndpoints']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdServicesServiceIdClickpipesReversePrivateEndpointsKey(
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
              ReturnType<typeof client.v1.organizations>['services']
            >['clickpipesReversePrivateEndpoints']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          .clickpipesReversePrivateEndpoints.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1OrganizationsOrganizationIdServicesServiceIdClickpipesReversePrivateEndpoints<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickpipesReversePrivateEndpoints']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickpipesReversePrivateEndpoints']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v1.organizations>['services']
      >['clickpipesReversePrivateEndpoints']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdServicesServiceIdClickpipesReversePrivateEndpointsKey(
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
              ReturnType<typeof client.v1.organizations>['services']
            >['clickpipesReversePrivateEndpoints']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          .clickpipesReversePrivateEndpoints.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1OrganizationsOrganizationIdServicesServiceIdClickpipesReversePrivateEndpointsKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/clickpipesReversePrivateEndpoints',
    'POST',
  ] as const
}

export function usePostV1OrganizationsOrganizationIdServicesServiceIdClickpipesReversePrivateEndpoints<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickpipesReversePrivateEndpoints']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickpipesReversePrivateEndpoints']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickpipesReversePrivateEndpoints']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickpipesReversePrivateEndpoints']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostV1OrganizationsOrganizationIdServicesServiceIdClickpipesReversePrivateEndpointsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickpipesReversePrivateEndpoints']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickpipesReversePrivateEndpoints']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickpipesReversePrivateEndpoints']['post']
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
                ReturnType<typeof client.v1.organizations>['services']
              >['clickpipesReversePrivateEndpoints']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['clickpipesReversePrivateEndpoints']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          .clickpipesReversePrivateEndpoints.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1OrganizationsOrganizationIdServicesServiceIdClickpipesReversePrivateEndpointsReversePrivateEndpointIdKey(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.v1.organizations>['services']
    >['clickpipesReversePrivateEndpoints']
  >[0],
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/clickpipesReversePrivateEndpoints/{reversePrivateEndpointId}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetV1OrganizationsOrganizationIdServicesServiceIdClickpipesReversePrivateEndpointsReversePrivateEndpointId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickpipesReversePrivateEndpoints']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.v1.organizations>['services']
    >['clickpipesReversePrivateEndpoints']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['clickpipesReversePrivateEndpoints']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickpipesReversePrivateEndpoints']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdServicesServiceIdClickpipesReversePrivateEndpointsReversePrivateEndpointIdKey(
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
                ReturnType<typeof client.v1.organizations>['services']
              >['clickpipesReversePrivateEndpoints']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          .clickpipesReversePrivateEndpoints(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1OrganizationsOrganizationIdServicesServiceIdClickpipesReversePrivateEndpointsReversePrivateEndpointId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickpipesReversePrivateEndpoints']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.v1.organizations>['services']
    >['clickpipesReversePrivateEndpoints']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['clickpipesReversePrivateEndpoints']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['clickpipesReversePrivateEndpoints']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdServicesServiceIdClickpipesReversePrivateEndpointsReversePrivateEndpointIdKey(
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
                ReturnType<typeof client.v1.organizations>['services']
              >['clickpipesReversePrivateEndpoints']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          .clickpipesReversePrivateEndpoints(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1OrganizationsOrganizationIdServicesServiceIdClickpipesReversePrivateEndpointsReversePrivateEndpointIdKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/clickpipesReversePrivateEndpoints/{reversePrivateEndpointId}',
    'DELETE',
  ] as const
}

export function useDeleteV1OrganizationsOrganizationIdServicesServiceIdClickpipesReversePrivateEndpointsReversePrivateEndpointId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickpipesReversePrivateEndpoints']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.v1.organizations>['services']
    >['clickpipesReversePrivateEndpoints']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['clickpipesReversePrivateEndpoints']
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
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickpipesReversePrivateEndpoints']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickpipesReversePrivateEndpoints']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getDeleteV1OrganizationsOrganizationIdServicesServiceIdClickpipesReversePrivateEndpointsReversePrivateEndpointIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['clickpipesReversePrivateEndpoints']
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
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickpipesReversePrivateEndpoints']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickpipesReversePrivateEndpoints']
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
                ReturnType<
                  ReturnType<typeof client.v1.organizations>['services']
                >['clickpipesReversePrivateEndpoints']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.organizations>['services']
                >['clickpipesReversePrivateEndpoints']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          .clickpipesReversePrivateEndpoints(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV1OrganizationsOrganizationIdServicesServiceIdClickpipesReversePrivateEndpointsReversePrivateEndpointIdKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/clickpipesReversePrivateEndpoints/{reversePrivateEndpointId}',
    'PATCH',
  ] as const
}

export function usePatchV1OrganizationsOrganizationIdServicesServiceIdClickpipesReversePrivateEndpointsReversePrivateEndpointId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['clickpipesReversePrivateEndpoints']
        >['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.v1.organizations>['services']
    >['clickpipesReversePrivateEndpoints']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['clickpipesReversePrivateEndpoints']
            >['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickpipesReversePrivateEndpoints']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickpipesReversePrivateEndpoints']
          >['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPatchV1OrganizationsOrganizationIdServicesServiceIdClickpipesReversePrivateEndpointsReversePrivateEndpointIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['clickpipesReversePrivateEndpoints']
            >['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickpipesReversePrivateEndpoints']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['clickpipesReversePrivateEndpoints']
          >['patch']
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
                ReturnType<
                  ReturnType<typeof client.v1.organizations>['services']
                >['clickpipesReversePrivateEndpoints']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.organizations>['services']
                >['clickpipesReversePrivateEndpoints']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          .clickpipesReversePrivateEndpoints(params3)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1OrganizationsOrganizationIdServicesServiceIdQueryApiEndpointsKey(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['query-api-endpoints']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/query-api-endpoints',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetV1OrganizationsOrganizationIdServicesServiceIdQueryApiEndpoints<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['query-api-endpoints']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['query-api-endpoints']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v1.organizations>['services']
      >['query-api-endpoints']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdServicesServiceIdQueryApiEndpointsKey(
            params,
            params2,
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
              ReturnType<typeof client.v1.organizations>['services']
            >['query-api-endpoints']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          ['query-api-endpoints'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1OrganizationsOrganizationIdServicesServiceIdQueryApiEndpoints<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['query-api-endpoints']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['query-api-endpoints']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v1.organizations>['services']
      >['query-api-endpoints']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdServicesServiceIdQueryApiEndpointsKey(
            params,
            params2,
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
              ReturnType<typeof client.v1.organizations>['services']
            >['query-api-endpoints']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          ['query-api-endpoints'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1OrganizationsOrganizationIdServicesServiceIdQueryApiEndpointsKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/query-api-endpoints',
    'POST',
  ] as const
}

export function usePostV1OrganizationsOrganizationIdServicesServiceIdQueryApiEndpoints<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.organizations>['services']
        >['query-api-endpoints']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['query-api-endpoints']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['query-api-endpoints']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['query-api-endpoints']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostV1OrganizationsOrganizationIdServicesServiceIdQueryApiEndpointsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['query-api-endpoints']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['query-api-endpoints']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['query-api-endpoints']['post']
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
                ReturnType<typeof client.v1.organizations>['services']
              >['query-api-endpoints']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['query-api-endpoints']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          ['query-api-endpoints'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1OrganizationsOrganizationIdServicesServiceIdQueryApiEndpointsEndpointIdKey(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['query-api-endpoints']
  >[0],
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/query-api-endpoints/{endpointId}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetV1OrganizationsOrganizationIdServicesServiceIdQueryApiEndpointsEndpointId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['query-api-endpoints']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['query-api-endpoints']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['query-api-endpoints']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['query-api-endpoints']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdServicesServiceIdQueryApiEndpointsEndpointIdKey(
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
                ReturnType<typeof client.v1.organizations>['services']
              >['query-api-endpoints']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          ['query-api-endpoints'](params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1OrganizationsOrganizationIdServicesServiceIdQueryApiEndpointsEndpointId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['query-api-endpoints']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['query-api-endpoints']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['query-api-endpoints']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['query-api-endpoints']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdServicesServiceIdQueryApiEndpointsEndpointIdKey(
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
                ReturnType<typeof client.v1.organizations>['services']
              >['query-api-endpoints']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          ['query-api-endpoints'](params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1OrganizationsOrganizationIdServicesServiceIdQueryApiEndpointsEndpointIdKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/query-api-endpoints/{endpointId}',
    'PUT',
  ] as const
}

export function usePutV1OrganizationsOrganizationIdServicesServiceIdQueryApiEndpointsEndpointId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['query-api-endpoints']
        >['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['query-api-endpoints']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['query-api-endpoints']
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
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['query-api-endpoints']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['query-api-endpoints']
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPutV1OrganizationsOrganizationIdServicesServiceIdQueryApiEndpointsEndpointIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['query-api-endpoints']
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
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['query-api-endpoints']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['query-api-endpoints']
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
                ReturnType<
                  ReturnType<typeof client.v1.organizations>['services']
                >['query-api-endpoints']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.organizations>['services']
                >['query-api-endpoints']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          ['query-api-endpoints'](params3)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1OrganizationsOrganizationIdServicesServiceIdQueryApiEndpointsEndpointIdKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/query-api-endpoints/{endpointId}',
    'DELETE',
  ] as const
}

export function useDeleteV1OrganizationsOrganizationIdServicesServiceIdQueryApiEndpointsEndpointId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['query-api-endpoints']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['query-api-endpoints']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['query-api-endpoints']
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
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['query-api-endpoints']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['query-api-endpoints']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getDeleteV1OrganizationsOrganizationIdServicesServiceIdQueryApiEndpointsEndpointIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['query-api-endpoints']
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
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['query-api-endpoints']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['query-api-endpoints']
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
                ReturnType<
                  ReturnType<typeof client.v1.organizations>['services']
                >['query-api-endpoints']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.organizations>['services']
                >['query-api-endpoints']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          ['query-api-endpoints'](params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1OrganizationsOrganizationIdServicesServiceIdSavedQueriesKey(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['saved-queries']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/saved-queries',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetV1OrganizationsOrganizationIdServicesServiceIdSavedQueries<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['saved-queries']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['saved-queries']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['services']>['saved-queries']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdServicesServiceIdSavedQueriesKey(
            params,
            params2,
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
              ReturnType<typeof client.v1.organizations>['services']
            >['saved-queries']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          ['saved-queries'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1OrganizationsOrganizationIdServicesServiceIdSavedQueries<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['saved-queries']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['saved-queries']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['services']>['saved-queries']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdServicesServiceIdSavedQueriesKey(
            params,
            params2,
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
              ReturnType<typeof client.v1.organizations>['services']
            >['saved-queries']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          ['saved-queries'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1OrganizationsOrganizationIdServicesServiceIdSavedQueriesKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/saved-queries',
    'POST',
  ] as const
}

export function usePostV1OrganizationsOrganizationIdServicesServiceIdSavedQueries<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['saved-queries']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['saved-queries']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['saved-queries']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['saved-queries']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1OrganizationsOrganizationIdServicesServiceIdSavedQueriesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.organizations>['services']
            >['saved-queries']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['saved-queries']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.organizations>['services']
          >['saved-queries']['post']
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
                ReturnType<typeof client.v1.organizations>['services']
              >['saved-queries']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v1.organizations>['services']
              >['saved-queries']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          ['saved-queries'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1OrganizationsOrganizationIdServicesServiceIdSavedQueriesQueryIdKey(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['saved-queries']
  >[0],
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/saved-queries/{queryId}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetV1OrganizationsOrganizationIdServicesServiceIdSavedQueriesQueryId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['saved-queries']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['saved-queries']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.organizations>['services']>['saved-queries']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['saved-queries']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdServicesServiceIdSavedQueriesQueryIdKey(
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
              ReturnType<ReturnType<typeof client.v1.organizations>['services']>['saved-queries']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          ['saved-queries'](params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1OrganizationsOrganizationIdServicesServiceIdSavedQueriesQueryId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['saved-queries']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['saved-queries']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.organizations>['services']>['saved-queries']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['services']>['saved-queries']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdServicesServiceIdSavedQueriesQueryIdKey(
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
              ReturnType<ReturnType<typeof client.v1.organizations>['services']>['saved-queries']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          ['saved-queries'](params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1OrganizationsOrganizationIdServicesServiceIdSavedQueriesQueryIdKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/saved-queries/{queryId}',
    'PUT',
  ] as const
}

export function usePutV1OrganizationsOrganizationIdServicesServiceIdSavedQueriesQueryId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['saved-queries']
        >['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['saved-queries']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.organizations>['services']>['saved-queries']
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
            ReturnType<ReturnType<typeof client.v1.organizations>['services']>['saved-queries']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.organizations>['services']>['saved-queries']
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPutV1OrganizationsOrganizationIdServicesServiceIdSavedQueriesQueryIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.organizations>['services']>['saved-queries']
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
            ReturnType<ReturnType<typeof client.v1.organizations>['services']>['saved-queries']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.organizations>['services']>['saved-queries']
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
                ReturnType<ReturnType<typeof client.v1.organizations>['services']>['saved-queries']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.organizations>['services']>['saved-queries']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          ['saved-queries'](params3)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1OrganizationsOrganizationIdServicesServiceIdSavedQueriesQueryIdKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/services/{serviceId}/saved-queries/{queryId}',
    'DELETE',
  ] as const
}

export function useDeleteV1OrganizationsOrganizationIdServicesServiceIdSavedQueriesQueryId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['services']>['saved-queries']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['services']>['saved-queries']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.organizations>['services']>['saved-queries']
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
            ReturnType<ReturnType<typeof client.v1.organizations>['services']>['saved-queries']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.organizations>['services']>['saved-queries']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteV1OrganizationsOrganizationIdServicesServiceIdSavedQueriesQueryIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.organizations>['services']>['saved-queries']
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
            ReturnType<ReturnType<typeof client.v1.organizations>['services']>['saved-queries']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.organizations>['services']>['saved-queries']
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
                ReturnType<ReturnType<typeof client.v1.organizations>['services']>['saved-queries']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.organizations>['services']>['saved-queries']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .organizations(params)
          .services(params2)
          ['saved-queries'](params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1OrganizationsOrganizationIdUdfUploadsUrlKey() {
  return ['v1', '/v1/organizations/{organizationId}/udfUploads/url', 'POST'] as const
}

export function usePostV1OrganizationsOrganizationIdUdfUploadsUrl<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.organizations>['udfUploads']['url']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.organizations>['udfUploads']['url']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.v1.organizations>['udfUploads']['url']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.organizations>['udfUploads']['url']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1OrganizationsOrganizationIdUdfUploadsUrlKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.organizations>['udfUploads']['url']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.v1.organizations>['udfUploads']['url']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.organizations>['udfUploads']['url']['post']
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
              ReturnType<typeof client.v1.organizations>['udfUploads']['url']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.organizations>['udfUploads']['url']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .organizations(params)
          .udfUploads.url.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1OrganizationsOrganizationIdUdfsKey(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: Parameters<ReturnType<typeof client.v1.organizations>['udfs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/organizations/{organizationId}/udfs', params, keyArgs] as const
}

export function useGetV1OrganizationsOrganizationIdUdfs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['udfs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['udfs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.organizations>['udfs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdUdfsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['udfs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.organizations(params).udfs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1OrganizationsOrganizationIdUdfs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['udfs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['udfs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.organizations>['udfs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdUdfsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['udfs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.organizations(params).udfs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1OrganizationsOrganizationIdUdfsKey() {
  return ['v1', '/v1/organizations/{organizationId}/udfs', 'POST'] as const
}

export function usePostV1OrganizationsOrganizationIdUdfs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['udfs']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['udfs']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.organizations>['udfs']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.organizations>['udfs']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1OrganizationsOrganizationIdUdfsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['udfs']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.organizations>['udfs']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.organizations>['udfs']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.organizations>['udfs']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.organizations>['udfs']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .organizations(params)
          .udfs.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1OrganizationsOrganizationIdUdfsFunctionNameKey(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['udfs']>[0],
) {
  return ['v1', '/v1/organizations/{organizationId}/udfs/{functionName}', params, params2] as const
}

export function useGetV1OrganizationsOrganizationIdUdfsFunctionName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['udfs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdUdfsFunctionNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .udfs(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1OrganizationsOrganizationIdUdfsFunctionName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['udfs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdUdfsFunctionNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .udfs(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1OrganizationsOrganizationIdUdfsFunctionNameKey() {
  return ['v1', '/v1/organizations/{organizationId}/udfs/{functionName}', 'DELETE'] as const
}

export function useDeleteV1OrganizationsOrganizationIdUdfsFunctionName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['udfs']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1OrganizationsOrganizationIdUdfsFunctionNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['delete']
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
              ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .organizations(params)
          .udfs(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1OrganizationsOrganizationIdUdfsFunctionNameAttachmentsKey(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['udfs']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['attachments']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/organizations/{organizationId}/udfs/{functionName}/attachments',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetV1OrganizationsOrganizationIdUdfsFunctionNameAttachments<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['attachments']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['udfs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['attachments']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['attachments']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdUdfsFunctionNameAttachmentsKey(
            params,
            params2,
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
            ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['attachments']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .udfs(params2)
          .attachments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1OrganizationsOrganizationIdUdfsFunctionNameAttachments<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['attachments']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['udfs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['attachments']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['attachments']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdUdfsFunctionNameAttachmentsKey(
            params,
            params2,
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
            ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['attachments']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .udfs(params2)
          .attachments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1OrganizationsOrganizationIdUdfsFunctionNameAttachmentsServiceIdKey(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['udfs']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['attachments']
  >[0],
) {
  return [
    'v1',
    '/v1/organizations/{organizationId}/udfs/{functionName}/attachments/{serviceId}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetV1OrganizationsOrganizationIdUdfsFunctionNameAttachmentsServiceId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['attachments']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['udfs']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['attachments']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['attachments']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['attachments']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdUdfsFunctionNameAttachmentsServiceIdKey(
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
              ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['attachments']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .udfs(params2)
          .attachments(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1OrganizationsOrganizationIdUdfsFunctionNameAttachmentsServiceId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['attachments']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['udfs']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['attachments']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['attachments']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['attachments']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdUdfsFunctionNameAttachmentsServiceIdKey(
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
              ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['attachments']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .udfs(params2)
          .attachments(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1OrganizationsOrganizationIdUdfsFunctionNameAttachmentsServiceIdKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/udfs/{functionName}/attachments/{serviceId}',
    'PUT',
  ] as const
}

export function usePutV1OrganizationsOrganizationIdUdfsFunctionNameAttachmentsServiceId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['attachments']
        >['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['udfs']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['attachments']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['attachments']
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
            ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['attachments']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['attachments']
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPutV1OrganizationsOrganizationIdUdfsFunctionNameAttachmentsServiceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['attachments']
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
            ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['attachments']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['attachments']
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
                ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['attachments']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['attachments']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .organizations(params)
          .udfs(params2)
          .attachments(params3)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1OrganizationsOrganizationIdUdfsFunctionNameAttachmentsServiceIdKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/udfs/{functionName}/attachments/{serviceId}',
    'DELETE',
  ] as const
}

export function useDeleteV1OrganizationsOrganizationIdUdfsFunctionNameAttachmentsServiceId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['attachments']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['udfs']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['attachments']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['attachments']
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
            ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['attachments']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['attachments']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteV1OrganizationsOrganizationIdUdfsFunctionNameAttachmentsServiceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['attachments']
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
            ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['attachments']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['attachments']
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
                ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['attachments']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['attachments']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .organizations(params)
          .udfs(params2)
          .attachments(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1OrganizationsOrganizationIdUdfsFunctionNameVersionsKey(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['udfs']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['versions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/organizations/{organizationId}/udfs/{functionName}/versions',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetV1OrganizationsOrganizationIdUdfsFunctionNameVersions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['versions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['udfs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['versions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['versions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdUdfsFunctionNameVersionsKey(
            params,
            params2,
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
            ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['versions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .udfs(params2)
          .versions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1OrganizationsOrganizationIdUdfsFunctionNameVersions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['versions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['udfs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['versions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['versions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdUdfsFunctionNameVersionsKey(
            params,
            params2,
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
            ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['versions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .udfs(params2)
          .versions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1OrganizationsOrganizationIdUdfsFunctionNameVersionsKey() {
  return ['v1', '/v1/organizations/{organizationId}/udfs/{functionName}/versions', 'POST'] as const
}

export function usePostV1OrganizationsOrganizationIdUdfsFunctionNameVersions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['versions']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['udfs']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['versions']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['versions']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['versions']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1OrganizationsOrganizationIdUdfsFunctionNameVersionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['versions']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['versions']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['versions']['post']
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
              ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['versions']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['versions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .organizations(params)
          .udfs(params2)
          .versions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1OrganizationsOrganizationIdUdfsFunctionNameVersionsVersionKey() {
  return [
    'v1',
    '/v1/organizations/{organizationId}/udfs/{functionName}/versions/{version}',
    'DELETE',
  ] as const
}

export function useDeleteV1OrganizationsOrganizationIdUdfsFunctionNameVersionsVersion<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['versions']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.v1.organizations>['udfs']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['versions']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['versions']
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
            ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['versions']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['versions']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteV1OrganizationsOrganizationIdUdfsFunctionNameVersionsVersionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['versions']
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
            ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['versions']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['versions']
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
                ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['versions']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.organizations>['udfs']>['versions']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .organizations(params)
          .udfs(params2)
          .versions(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
