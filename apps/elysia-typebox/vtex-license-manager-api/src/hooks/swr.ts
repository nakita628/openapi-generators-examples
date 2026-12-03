import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getApiKey() {
  return ['api'] as const
}

export function getGetApiLicenseManagerSitePvtLoginsListPagedKey(
  options: Parameters<
    (typeof client.api)['license-manager']['site']['pvt']['logins']['list']['paged']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/license-manager/site/pvt/logins/list/paged', keyArgs] as const
}

export function useGetApiLicenseManagerSitePvtLoginsListPaged<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.api)['license-manager']['site']['pvt']['logins']['list']['paged']['get']
      >
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.api)['license-manager']['site']['pvt']['logins']['list']['paged']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.api)['license-manager']['site']['pvt']['logins']['list']['paged']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiLicenseManagerSitePvtLoginsListPagedKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.api)['license-manager']['site']['pvt']['logins']['list']['paged']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api['license-manager'].site.pvt.logins.list.paged.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiLicenseManagerSitePvtLoginsListPaged<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.api)['license-manager']['site']['pvt']['logins']['list']['paged']['get']
      >
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.api)['license-manager']['site']['pvt']['logins']['list']['paged']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.api)['license-manager']['site']['pvt']['logins']['list']['paged']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiLicenseManagerSitePvtLoginsListPagedKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.api)['license-manager']['site']['pvt']['logins']['list']['paged']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api['license-manager'].site.pvt.logins.list.paged.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiLicenseManagerSitePvtRolesListPagedKey(
  options: Parameters<
    (typeof client.api)['license-manager']['site']['pvt']['roles']['list']['paged']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/license-manager/site/pvt/roles/list/paged', keyArgs] as const
}

export function useGetApiLicenseManagerSitePvtRolesListPaged<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.api)['license-manager']['site']['pvt']['roles']['list']['paged']['get']
      >
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.api)['license-manager']['site']['pvt']['roles']['list']['paged']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.api)['license-manager']['site']['pvt']['roles']['list']['paged']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiLicenseManagerSitePvtRolesListPagedKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.api)['license-manager']['site']['pvt']['roles']['list']['paged']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api['license-manager'].site.pvt.roles.list.paged.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiLicenseManagerSitePvtRolesListPaged<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.api)['license-manager']['site']['pvt']['roles']['list']['paged']['get']
      >
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.api)['license-manager']['site']['pvt']['roles']['list']['paged']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.api)['license-manager']['site']['pvt']['roles']['list']['paged']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiLicenseManagerSitePvtRolesListPagedKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.api)['license-manager']['site']['pvt']['roles']['list']['paged']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api['license-manager'].site.pvt.roles.list.paged.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiLicenseManagerUsersKey() {
  return ['api', '/api/license-manager/users', 'POST'] as const
}

export function usePostApiLicenseManagerUsers<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['license-manager']['users']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['license-manager']['users']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['license-manager']['users']['post']>[0]
      options?: Parameters<(typeof client.api)['license-manager']['users']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiLicenseManagerUsersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['license-manager']['users']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['license-manager']['users']['post']>[0]
        options?: Parameters<(typeof client.api)['license-manager']['users']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api)['license-manager']['users']['post']>[0]
            options?: Parameters<(typeof client.api)['license-manager']['users']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['license-manager'].users.post(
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

export function getGetApiLicenseManagerUsersUserIdKey(
  params: Parameters<(typeof client.api)['license-manager']['users']>[0],
) {
  return ['api', '/api/license-manager/users/{userId}', params] as const
}

export function useGetApiLicenseManagerUsersUserId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['license-manager']['users']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['license-manager']['users']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['license-manager']['users']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client.api)['license-manager']['users']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiLicenseManagerUsersUserIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['license-manager']['users']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['license-manager'].users(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiLicenseManagerUsersUserId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['license-manager']['users']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['license-manager']['users']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['license-manager']['users']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client.api)['license-manager']['users']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiLicenseManagerUsersUserIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['license-manager']['users']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['license-manager'].users(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiLicenseManagerUsersUserIdRolesKey(
  params: Parameters<(typeof client.api)['license-manager']['users']>[0],
) {
  return ['api', '/api/license-manager/users/{userId}/roles', params] as const
}

export function useGetApiLicenseManagerUsersUserIdRoles<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['license-manager']['users']>['roles']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['license-manager']['users']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api)['license-manager']['users']>['roles']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<(typeof client.api)['license-manager']['users']>['roles']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiLicenseManagerUsersUserIdRolesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api)['license-manager']['users']>['roles']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['license-manager']
          .users(params)
          .roles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiLicenseManagerUsersUserIdRoles<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['license-manager']['users']>['roles']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['license-manager']['users']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api)['license-manager']['users']>['roles']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<(typeof client.api)['license-manager']['users']>['roles']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiLicenseManagerUsersUserIdRolesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api)['license-manager']['users']>['roles']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['license-manager']
          .users(params)
          .roles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiLicenseManagerUsersUserIdRolesKey() {
  return ['api', '/api/license-manager/users/{userId}/roles', 'PUT'] as const
}

export function usePutApiLicenseManagerUsersUserIdRoles<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['license-manager']['users']>['roles']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['license-manager']['users']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api)['license-manager']['users']>['roles']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.api)['license-manager']['users']>['roles']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.api)['license-manager']['users']>['roles']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiLicenseManagerUsersUserIdRolesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api)['license-manager']['users']>['roles']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.api)['license-manager']['users']>['roles']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.api)['license-manager']['users']>['roles']['put']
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
              ReturnType<(typeof client.api)['license-manager']['users']>['roles']['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.api)['license-manager']['users']>['roles']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api['license-manager']
          .users(params)
          .roles.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiLicenseManagerUsersUserIdRolesRoleIdKey() {
  return ['api', '/api/license-manager/users/{userId}/roles/{roleId}', 'DELETE'] as const
}

export function useDeleteApiLicenseManagerUsersUserIdRolesRoleId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.api)['license-manager']['users']>['roles']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['license-manager']['users']>[0],
  params2: Parameters<ReturnType<(typeof client.api)['license-manager']['users']>['roles']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.api)['license-manager']['users']>['roles']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client.api)['license-manager']['users']>['roles']>['delete']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<(typeof client.api)['license-manager']['users']>['roles']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiLicenseManagerUsersUserIdRolesRoleIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.api)['license-manager']['users']>['roles']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client.api)['license-manager']['users']>['roles']>['delete']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<(typeof client.api)['license-manager']['users']>['roles']>['delete']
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
                ReturnType<(typeof client.api)['license-manager']['users']>['roles']
              >['delete']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<(typeof client.api)['license-manager']['users']>['roles']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api['license-manager']
          .users(params)
          .roles(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiVlmAccountKey() {
  return ['api', '/api/vlm/account'] as const
}

export function useGetApiVlmAccount<
  TError = Exclude<Awaited<ReturnType<typeof client.api.vlm.account.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.vlm.account.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.vlm.account.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiVlmAccountKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.vlm.account.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.vlm.account.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiVlmAccount<
  TError = Exclude<Awaited<ReturnType<typeof client.api.vlm.account.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.vlm.account.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.vlm.account.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiVlmAccountKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.vlm.account.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.vlm.account.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiVlmAccountStoresKey() {
  return ['api', '/api/vlm/account/stores'] as const
}

export function useGetApiVlmAccountStores<
  TError = Exclude<Awaited<ReturnType<typeof client.api.vlm.account.stores.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.vlm.account.stores.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.vlm.account.stores.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiVlmAccountStoresKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.vlm.account.stores.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.vlm.account.stores.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiVlmAccountStores<
  TError = Exclude<Awaited<ReturnType<typeof client.api.vlm.account.stores.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.vlm.account.stores.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.vlm.account.stores.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiVlmAccountStoresKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.vlm.account.stores.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.vlm.account.stores.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiVlmAppkeysKey() {
  return ['api', '/api/vlm/appkeys'] as const
}

export function useGetApiVlmAppkeys<
  TError = Exclude<Awaited<ReturnType<typeof client.api.vlm.appkeys.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.vlm.appkeys.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.vlm.appkeys.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiVlmAppkeysKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.vlm.appkeys.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.vlm.appkeys.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiVlmAppkeys<
  TError = Exclude<Awaited<ReturnType<typeof client.api.vlm.appkeys.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.vlm.appkeys.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.vlm.appkeys.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiVlmAppkeysKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.vlm.appkeys.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.vlm.appkeys.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiVlmAppkeysKey() {
  return ['api', '/api/vlm/appkeys', 'POST'] as const
}

export function usePostApiVlmAppkeys<
  TError = Exclude<Awaited<ReturnType<typeof client.api.vlm.appkeys.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.vlm.appkeys.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.vlm.appkeys.post>[0]
      options?: Parameters<typeof client.api.vlm.appkeys.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiVlmAppkeysKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.vlm.appkeys.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.vlm.appkeys.post>[0]
        options?: Parameters<typeof client.api.vlm.appkeys.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.vlm.appkeys.post>[0]
            options?: Parameters<typeof client.api.vlm.appkeys.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.vlm.appkeys.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutApiVlmAppkeysIdKey() {
  return ['api', '/api/vlm/appkeys/{id}', 'PUT'] as const
}

export function usePutApiVlmAppkeysId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.vlm.appkeys>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.vlm.appkeys>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.vlm.appkeys>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.vlm.appkeys>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.vlm.appkeys>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiVlmAppkeysIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.vlm.appkeys>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.vlm.appkeys>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.vlm.appkeys>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.vlm.appkeys>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.vlm.appkeys>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.vlm.appkeys(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
