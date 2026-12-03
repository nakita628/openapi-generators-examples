import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getV1alpha1Key() {
  return ['v1alpha1'] as const
}

export function getGetV1alpha1NameKey(params: Parameters<typeof client.v1alpha1>[0]) {
  return ['v1alpha1', '/v1alpha1/{name}', params] as const
}

export function useGetV1alpha1Name<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1alpha1>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1alpha1>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1alpha1NameKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1alpha1(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1alpha1Name<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1alpha1>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1alpha1>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1alpha1NameKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1alpha1(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1alpha1NameKey() {
  return ['v1alpha1', '/v1alpha1/{name}', 'DELETE'] as const
}

export function useDeleteV1alpha1Name<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1alpha1>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1alpha1>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1alpha1>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1alpha1NameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1alpha1>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1alpha1>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1alpha1>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1alpha1>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1alpha1(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV1alpha1NameKey() {
  return ['v1alpha1', '/v1alpha1/{name}', 'PATCH'] as const
}

export function usePatchV1alpha1Name<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['patch']>>['error'], null>,
>(
  params: Parameters<typeof client.v1alpha1>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1alpha1>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1alpha1>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1alpha1NameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1alpha1>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1alpha1>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1alpha1>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1alpha1>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1alpha1(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1alpha1NameLdapssettingsKey(params: Parameters<typeof client.v1alpha1>[0]) {
  return ['v1alpha1', '/v1alpha1/{name}/ldapssettings', params] as const
}

export function useGetV1alpha1NameLdapssettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['ldapssettings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1alpha1>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['ldapssettings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1alpha1>['ldapssettings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1alpha1NameLdapssettingsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['ldapssettings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1alpha1(params).ldapssettings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1alpha1NameLdapssettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['ldapssettings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1alpha1>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['ldapssettings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1alpha1>['ldapssettings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1alpha1NameLdapssettingsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['ldapssettings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1alpha1(params).ldapssettings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchV1alpha1NameLdapssettingsKey() {
  return ['v1alpha1', '/v1alpha1/{name}/ldapssettings', 'PATCH'] as const
}

export function usePatchV1alpha1NameLdapssettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['ldapssettings']['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1alpha1>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['ldapssettings']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1alpha1>['ldapssettings']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1alpha1>['ldapssettings']['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1alpha1NameLdapssettingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['ldapssettings']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1alpha1>['ldapssettings']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1alpha1>['ldapssettings']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1alpha1>['ldapssettings']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1alpha1>['ldapssettings']['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .v1alpha1(params)
          .ldapssettings.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1alpha1NameLocationsKey(
  params: Parameters<typeof client.v1alpha1>[0],
  options?: Parameters<ReturnType<typeof client.v1alpha1>['locations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1alpha1', '/v1alpha1/{name}/locations', params, keyArgs] as const
}

export function useGetV1alpha1NameLocations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['locations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1alpha1>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['locations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1alpha1>['locations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1alpha1NameLocationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['locations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1alpha1(params).locations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1alpha1NameLocations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['locations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1alpha1>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['locations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1alpha1>['locations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1alpha1NameLocationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['locations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1alpha1(params).locations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1alpha1NameOperationsKey(
  params: Parameters<typeof client.v1alpha1>[0],
  options?: Parameters<ReturnType<typeof client.v1alpha1>['operations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1alpha1', '/v1alpha1/{name}/operations', params, keyArgs] as const
}

export function useGetV1alpha1NameOperations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['operations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1alpha1>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['operations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1alpha1>['operations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1alpha1NameOperationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['operations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1alpha1(params).operations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1alpha1NameOperations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['operations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1alpha1>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['operations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1alpha1>['operations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1alpha1NameOperationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['operations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1alpha1(params).operations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1alpha1ParentBackupsKey(
  params: Parameters<typeof client.v1alpha1>[0],
  options?: Parameters<ReturnType<typeof client.v1alpha1>['backups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1alpha1', '/v1alpha1/{parent}/backups', params, keyArgs] as const
}

export function useGetV1alpha1ParentBackups<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['backups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1alpha1>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['backups']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1alpha1>['backups']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1alpha1ParentBackupsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['backups']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1alpha1(params).backups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1alpha1ParentBackups<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['backups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1alpha1>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['backups']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1alpha1>['backups']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1alpha1ParentBackupsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['backups']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1alpha1(params).backups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1alpha1ParentBackupsKey() {
  return ['v1alpha1', '/v1alpha1/{parent}/backups', 'POST'] as const
}

export function usePostV1alpha1ParentBackups<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['backups']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1alpha1>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['backups']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1alpha1>['backups']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1alpha1>['backups']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1alpha1ParentBackupsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['backups']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1alpha1>['backups']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1alpha1>['backups']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1alpha1>['backups']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1alpha1>['backups']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1alpha1(params).backups.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1alpha1ParentDomainsKey(
  params: Parameters<typeof client.v1alpha1>[0],
  options?: Parameters<ReturnType<typeof client.v1alpha1>['domains']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1alpha1', '/v1alpha1/{parent}/domains', params, keyArgs] as const
}

export function useGetV1alpha1ParentDomains<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['domains']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1alpha1>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['domains']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1alpha1>['domains']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1alpha1ParentDomainsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['domains']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1alpha1(params).domains.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1alpha1ParentDomains<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['domains']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1alpha1>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['domains']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1alpha1>['domains']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1alpha1ParentDomainsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['domains']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1alpha1(params).domains.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1alpha1ParentDomainsKey() {
  return ['v1alpha1', '/v1alpha1/{parent}/domains', 'POST'] as const
}

export function usePostV1alpha1ParentDomains<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['domains']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1alpha1>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['domains']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1alpha1>['domains']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1alpha1>['domains']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1alpha1ParentDomainsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['domains']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1alpha1>['domains']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1alpha1>['domains']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1alpha1>['domains']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1alpha1>['domains']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1alpha1(params).domains.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1alpha1ParentPeeringsKey(
  params: Parameters<typeof client.v1alpha1>[0],
  options?: Parameters<ReturnType<typeof client.v1alpha1>['peerings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1alpha1', '/v1alpha1/{parent}/peerings', params, keyArgs] as const
}

export function useGetV1alpha1ParentPeerings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['peerings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1alpha1>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['peerings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1alpha1>['peerings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1alpha1ParentPeeringsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['peerings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1alpha1(params).peerings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1alpha1ParentPeerings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['peerings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1alpha1>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['peerings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1alpha1>['peerings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1alpha1ParentPeeringsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['peerings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1alpha1(params).peerings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1alpha1ParentPeeringsKey() {
  return ['v1alpha1', '/v1alpha1/{parent}/peerings', 'POST'] as const
}

export function usePostV1alpha1ParentPeerings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['peerings']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1alpha1>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['peerings']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1alpha1>['peerings']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1alpha1>['peerings']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1alpha1ParentPeeringsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['peerings']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1alpha1>['peerings']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1alpha1>['peerings']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1alpha1>['peerings']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1alpha1>['peerings']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1alpha1(params).peerings.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1alpha1ParentSqlIntegrationsKey(
  params: Parameters<typeof client.v1alpha1>[0],
  options?: Parameters<ReturnType<typeof client.v1alpha1>['sqlIntegrations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1alpha1', '/v1alpha1/{parent}/sqlIntegrations', params, keyArgs] as const
}

export function useGetV1alpha1ParentSqlIntegrations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['sqlIntegrations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1alpha1>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['sqlIntegrations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1alpha1>['sqlIntegrations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1alpha1ParentSqlIntegrationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['sqlIntegrations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1alpha1(params).sqlIntegrations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1alpha1ParentSqlIntegrations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['sqlIntegrations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1alpha1>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['sqlIntegrations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1alpha1>['sqlIntegrations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1alpha1ParentSqlIntegrationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['sqlIntegrations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1alpha1(params).sqlIntegrations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
