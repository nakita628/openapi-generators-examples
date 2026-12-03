import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getApiKey() {
  return ['api'] as const
}

export function getGetApiAdminAclGetGrantsPhpKey(
  options: Parameters<(typeof client.api.admin.acl)['getGrants.php']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/admin/acl/getGrants.php', keyArgs] as const
}

export function useGetApiAdminAclGetGrantsPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin.acl)['getGrants.php']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.admin.acl)['getGrants.php']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.admin.acl)['getGrants.php']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminAclGetGrantsPhpKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.admin.acl)['getGrants.php']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin.acl['getGrants.php'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAdminAclGetGrantsPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin.acl)['getGrants.php']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.admin.acl)['getGrants.php']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.admin.acl)['getGrants.php']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminAclGetGrantsPhpKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.admin.acl)['getGrants.php']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin.acl['getGrants.php'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiAdminAclSaveGrantsPhpKey() {
  return ['api', '/api/admin/acl/saveGrants.php', 'POST'] as const
}

export function usePostApiAdminAclSaveGrantsPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin.acl)['saveGrants.php']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.admin.acl)['saveGrants.php']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.admin.acl)['saveGrants.php']['post']>[0]
      options: Parameters<(typeof client.api.admin.acl)['saveGrants.php']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiAdminAclSaveGrantsPhpKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.admin.acl)['saveGrants.php']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.admin.acl)['saveGrants.php']['post']>[0]
        options: Parameters<(typeof client.api.admin.acl)['saveGrants.php']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.admin.acl)['saveGrants.php']['post']>[0]
            options: Parameters<(typeof client.api.admin.acl)['saveGrants.php']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin.acl['saveGrants.php'].post(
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

export function getPostApiAdminAddUserPhpKey() {
  return ['api', '/api/admin/addUser.php', 'POST'] as const
}

export function usePostApiAdminAddUserPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['addUser.php']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.admin)['addUser.php']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.admin)['addUser.php']['post']>[0]
      options?: Parameters<(typeof client.api.admin)['addUser.php']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiAdminAddUserPhpKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.admin)['addUser.php']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.admin)['addUser.php']['post']>[0]
        options?: Parameters<(typeof client.api.admin)['addUser.php']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.admin)['addUser.php']['post']>[0]
            options?: Parameters<(typeof client.api.admin)['addUser.php']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin['addUser.php'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiAdminChangeUserPasswordPhpKey() {
  return ['api', '/api/admin/changeUserPassword.php', 'POST'] as const
}

export function usePostApiAdminChangeUserPasswordPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['changeUserPassword.php']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.admin)['changeUserPassword.php']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.admin)['changeUserPassword.php']['post']>[0]
      options: Parameters<(typeof client.api.admin)['changeUserPassword.php']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiAdminChangeUserPasswordPhpKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.admin)['changeUserPassword.php']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.admin)['changeUserPassword.php']['post']>[0]
        options: Parameters<(typeof client.api.admin)['changeUserPassword.php']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.admin)['changeUserPassword.php']['post']>[0]
            options: Parameters<(typeof client.api.admin)['changeUserPassword.php']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin['changeUserPassword.php'].post(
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

export function getPostApiAdminClamavTestPhpKey() {
  return ['api', '/api/admin/clamavTest.php', 'POST'] as const
}

export function usePostApiAdminClamavTestPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['clamavTest.php']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.admin)['clamavTest.php']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client.api.admin)['clamavTest.php']['post']>[0]
      options?: Parameters<(typeof client.api.admin)['clamavTest.php']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiAdminClamavTestPhpKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.admin)['clamavTest.php']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client.api.admin)['clamavTest.php']['post']>[0]
        options?: Parameters<(typeof client.api.admin)['clamavTest.php']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client.api.admin)['clamavTest.php']['post']>[0]
            options?: Parameters<(typeof client.api.admin)['clamavTest.php']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin['clamavTest.php'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiAdminDiskUsageDeleteSnapshotPhpKey() {
  return ['api', '/api/admin/diskUsageDeleteSnapshot.php', 'POST'] as const
}

export function usePostApiAdminDiskUsageDeleteSnapshotPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['diskUsageDeleteSnapshot.php']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.admin)['diskUsageDeleteSnapshot.php']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.admin)['diskUsageDeleteSnapshot.php']['post']>[0]
      options?: Parameters<(typeof client.api.admin)['diskUsageDeleteSnapshot.php']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiAdminDiskUsageDeleteSnapshotPhpKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.admin)['diskUsageDeleteSnapshot.php']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.admin)['diskUsageDeleteSnapshot.php']['post']>[0]
        options?: Parameters<(typeof client.api.admin)['diskUsageDeleteSnapshot.php']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.admin)['diskUsageDeleteSnapshot.php']['post']>[0]
            options?: Parameters<
              (typeof client.api.admin)['diskUsageDeleteSnapshot.php']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin['diskUsageDeleteSnapshot.php'].post(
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

export function getGetApiAdminDiskUsageSummaryPhpKey(
  options?: Parameters<(typeof client.api.admin)['diskUsageSummary.php']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/admin/diskUsageSummary.php', keyArgs] as const
}

export function useGetApiAdminDiskUsageSummaryPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['diskUsageSummary.php']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.admin)['diskUsageSummary.php']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.admin)['diskUsageSummary.php']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminDiskUsageSummaryPhpKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.admin)['diskUsageSummary.php']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin['diskUsageSummary.php'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAdminDiskUsageSummaryPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['diskUsageSummary.php']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.admin)['diskUsageSummary.php']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.admin)['diskUsageSummary.php']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminDiskUsageSummaryPhpKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.admin)['diskUsageSummary.php']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin['diskUsageSummary.php'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiAdminDiskUsageTriggerScanPhpKey() {
  return ['api', '/api/admin/diskUsageTriggerScan.php', 'POST'] as const
}

export function usePostApiAdminDiskUsageTriggerScanPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['diskUsageTriggerScan.php']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.admin)['diskUsageTriggerScan.php']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.admin)['diskUsageTriggerScan.php']['post']>[0]
      options?: Parameters<(typeof client.api.admin)['diskUsageTriggerScan.php']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiAdminDiskUsageTriggerScanPhpKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.admin)['diskUsageTriggerScan.php']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.admin)['diskUsageTriggerScan.php']['post']>[0]
        options?: Parameters<(typeof client.api.admin)['diskUsageTriggerScan.php']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.admin)['diskUsageTriggerScan.php']['post']>[0]
            options?: Parameters<(typeof client.api.admin)['diskUsageTriggerScan.php']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin['diskUsageTriggerScan.php'].post(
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

export function getPostApiAdminDownloadProBundlePhpKey() {
  return ['api', '/api/admin/downloadProBundle.php', 'POST'] as const
}

export function usePostApiAdminDownloadProBundlePhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['downloadProBundle.php']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.admin)['downloadProBundle.php']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client.api.admin)['downloadProBundle.php']['post']>[0]
      options: Parameters<(typeof client.api.admin)['downloadProBundle.php']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiAdminDownloadProBundlePhpKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.admin)['downloadProBundle.php']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client.api.admin)['downloadProBundle.php']['post']>[0]
        options: Parameters<(typeof client.api.admin)['downloadProBundle.php']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client.api.admin)['downloadProBundle.php']['post']>[0]
            options: Parameters<(typeof client.api.admin)['downloadProBundle.php']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin['downloadProBundle.php'].post(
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

export function getGetApiAdminGetConfigPhpKey() {
  return ['api', '/api/admin/getConfig.php'] as const
}

export function useGetApiAdminGetConfigPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['getConfig.php']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.admin)['getConfig.php']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.admin)['getConfig.php']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminGetConfigPhpKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.admin)['getConfig.php']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin['getConfig.php'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAdminGetConfigPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['getConfig.php']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.admin)['getConfig.php']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.admin)['getConfig.php']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminGetConfigPhpKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.admin)['getConfig.php']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin['getConfig.php'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiAdminGetUsersPhpKey() {
  return ['api', '/api/admin/getUsers.php'] as const
}

export function useGetApiAdminGetUsersPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['getUsers.php']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.admin)['getUsers.php']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.admin)['getUsers.php']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminGetUsersPhpKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.admin)['getUsers.php']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin['getUsers.php'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAdminGetUsersPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['getUsers.php']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.admin)['getUsers.php']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.admin)['getUsers.php']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminGetUsersPhpKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.admin)['getUsers.php']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin['getUsers.php'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiAdminInstallProBundlePhpKey() {
  return ['api', '/api/admin/installProBundle.php', 'POST'] as const
}

export function usePostApiAdminInstallProBundlePhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['installProBundle.php']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.admin)['installProBundle.php']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.admin)['installProBundle.php']['post']>[0]
      options: Parameters<(typeof client.api.admin)['installProBundle.php']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiAdminInstallProBundlePhpKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.admin)['installProBundle.php']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.admin)['installProBundle.php']['post']>[0]
        options: Parameters<(typeof client.api.admin)['installProBundle.php']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.admin)['installProBundle.php']['post']>[0]
            options: Parameters<(typeof client.api.admin)['installProBundle.php']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin['installProBundle.php'].post(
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

export function getGetApiAdminOidcDebugInfoPhpKey() {
  return ['api', '/api/admin/oidcDebugInfo.php'] as const
}

export function useGetApiAdminOidcDebugInfoPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['oidcDebugInfo.php']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.admin)['oidcDebugInfo.php']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.admin)['oidcDebugInfo.php']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminOidcDebugInfoPhpKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.admin)['oidcDebugInfo.php']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin['oidcDebugInfo.php'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAdminOidcDebugInfoPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['oidcDebugInfo.php']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.admin)['oidcDebugInfo.php']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.admin)['oidcDebugInfo.php']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminOidcDebugInfoPhpKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.admin)['oidcDebugInfo.php']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin['oidcDebugInfo.php'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiAdminOidcTestPhpKey() {
  return ['api', '/api/admin/oidcTest.php', 'POST'] as const
}

export function usePostApiAdminOidcTestPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['oidcTest.php']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.admin)['oidcTest.php']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.admin)['oidcTest.php']['post']>[0]
      options?: Parameters<(typeof client.api.admin)['oidcTest.php']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiAdminOidcTestPhpKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.admin)['oidcTest.php']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.admin)['oidcTest.php']['post']>[0]
        options?: Parameters<(typeof client.api.admin)['oidcTest.php']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.admin)['oidcTest.php']['post']>[0]
            options?: Parameters<(typeof client.api.admin)['oidcTest.php']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin['oidcTest.php'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiAdminReadMetadataPhpKey(
  options: Parameters<(typeof client.api.admin)['readMetadata.php']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/admin/readMetadata.php', keyArgs] as const
}

export function useGetApiAdminReadMetadataPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['readMetadata.php']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.admin)['readMetadata.php']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.admin)['readMetadata.php']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminReadMetadataPhpKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.admin)['readMetadata.php']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin['readMetadata.php'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAdminReadMetadataPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['readMetadata.php']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.admin)['readMetadata.php']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.admin)['readMetadata.php']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminReadMetadataPhpKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.admin)['readMetadata.php']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin['readMetadata.php'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiAdminRemoveUserPhpKey() {
  return ['api', '/api/admin/removeUser.php', 'DELETE'] as const
}

export function useDeleteApiAdminRemoveUserPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['removeUser.php']['delete']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.admin)['removeUser.php']['delete']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.admin)['removeUser.php']['delete']>[0]
      options: Parameters<(typeof client.api.admin)['removeUser.php']['delete']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiAdminRemoveUserPhpKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.admin)['removeUser.php']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.admin)['removeUser.php']['delete']>[0]
        options: Parameters<(typeof client.api.admin)['removeUser.php']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.admin)['removeUser.php']['delete']>[0]
            options: Parameters<(typeof client.api.admin)['removeUser.php']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin['removeUser.php'].delete(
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

export function getPostApiAdminResumableCleanupPhpKey() {
  return ['api', '/api/admin/resumableCleanup.php', 'POST'] as const
}

export function usePostApiAdminResumableCleanupPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['resumableCleanup.php']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.admin)['resumableCleanup.php']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.admin)['resumableCleanup.php']['post']>[0]
      options?: Parameters<(typeof client.api.admin)['resumableCleanup.php']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiAdminResumableCleanupPhpKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.admin)['resumableCleanup.php']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.admin)['resumableCleanup.php']['post']>[0]
        options?: Parameters<(typeof client.api.admin)['resumableCleanup.php']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.admin)['resumableCleanup.php']['post']>[0]
            options?: Parameters<(typeof client.api.admin)['resumableCleanup.php']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin['resumableCleanup.php'].post(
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

export function getPostApiAdminSetEncryptionKeyPhpKey() {
  return ['api', '/api/admin/setEncryptionKey.php', 'POST'] as const
}

export function usePostApiAdminSetEncryptionKeyPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['setEncryptionKey.php']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.admin)['setEncryptionKey.php']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.admin)['setEncryptionKey.php']['post']>[0]
      options: Parameters<(typeof client.api.admin)['setEncryptionKey.php']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiAdminSetEncryptionKeyPhpKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.admin)['setEncryptionKey.php']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.admin)['setEncryptionKey.php']['post']>[0]
        options: Parameters<(typeof client.api.admin)['setEncryptionKey.php']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.admin)['setEncryptionKey.php']['post']>[0]
            options: Parameters<(typeof client.api.admin)['setEncryptionKey.php']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin['setEncryptionKey.php'].post(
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

export function getPostApiAdminSetLicensePhpKey() {
  return ['api', '/api/admin/setLicense.php', 'POST'] as const
}

export function usePostApiAdminSetLicensePhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['setLicense.php']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.admin)['setLicense.php']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.admin)['setLicense.php']['post']>[0]
      options: Parameters<(typeof client.api.admin)['setLicense.php']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiAdminSetLicensePhpKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.admin)['setLicense.php']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.admin)['setLicense.php']['post']>[0]
        options: Parameters<(typeof client.api.admin)['setLicense.php']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.admin)['setLicense.php']['post']>[0]
            options: Parameters<(typeof client.api.admin)['setLicense.php']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin['setLicense.php'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutApiAdminUpdateConfigPhpKey() {
  return ['api', '/api/admin/updateConfig.php', 'PUT'] as const
}

export function usePutApiAdminUpdateConfigPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['updateConfig.php']['put']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.admin)['updateConfig.php']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.admin)['updateConfig.php']['put']>[0]
      options?: Parameters<(typeof client.api.admin)['updateConfig.php']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiAdminUpdateConfigPhpKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.admin)['updateConfig.php']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.admin)['updateConfig.php']['put']>[0]
        options?: Parameters<(typeof client.api.admin)['updateConfig.php']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.admin)['updateConfig.php']['put']>[0]
            options?: Parameters<(typeof client.api.admin)['updateConfig.php']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin['updateConfig.php'].put(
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

export function getPutApiAdminUpdateUserPermissionsPhpKey() {
  return ['api', '/api/admin/updateUserPermissions.php', 'PUT'] as const
}

export function usePutApiAdminUpdateUserPermissionsPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['updateUserPermissions.php']['put']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.admin)['updateUserPermissions.php']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.admin)['updateUserPermissions.php']['put']>[0]
      options: Parameters<(typeof client.api.admin)['updateUserPermissions.php']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiAdminUpdateUserPermissionsPhpKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.admin)['updateUserPermissions.php']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.admin)['updateUserPermissions.php']['put']>[0]
        options: Parameters<(typeof client.api.admin)['updateUserPermissions.php']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.admin)['updateUserPermissions.php']['put']>[0]
            options: Parameters<(typeof client.api.admin)['updateUserPermissions.php']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin['updateUserPermissions.php'].put(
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

export function getGetApiAdminVirusLogPhpKey(
  options?: Parameters<(typeof client.api.admin)['virusLog.php']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/admin/virusLog.php', keyArgs] as const
}

export function useGetApiAdminVirusLogPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['virusLog.php']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.admin)['virusLog.php']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.admin)['virusLog.php']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminVirusLogPhpKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.admin)['virusLog.php']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin['virusLog.php'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAdminVirusLogPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['virusLog.php']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.admin)['virusLog.php']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.admin)['virusLog.php']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminVirusLogPhpKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.admin)['virusLog.php']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin['virusLog.php'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiAuthAuthPhpKey() {
  return ['api', '/api/auth/auth.php', 'POST'] as const
}

export function usePostApiAuthAuthPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.auth)['auth.php']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.auth)['auth.php']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.auth)['auth.php']['post']>[0]
      options?: Parameters<(typeof client.api.auth)['auth.php']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiAuthAuthPhpKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.auth)['auth.php']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.auth)['auth.php']['post']>[0]
        options?: Parameters<(typeof client.api.auth)['auth.php']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.auth)['auth.php']['post']>[0]
            options?: Parameters<(typeof client.api.auth)['auth.php']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.auth['auth.php'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiAuthCheckAuthPhpKey() {
  return ['api', '/api/auth/checkAuth.php'] as const
}

export function useGetApiAuthCheckAuthPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.auth)['checkAuth.php']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.auth)['checkAuth.php']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.auth)['checkAuth.php']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAuthCheckAuthPhpKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.auth)['checkAuth.php']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.auth['checkAuth.php'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAuthCheckAuthPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.auth)['checkAuth.php']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.auth)['checkAuth.php']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.auth)['checkAuth.php']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAuthCheckAuthPhpKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.auth)['checkAuth.php']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.auth['checkAuth.php'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiAuthLoginBasicPhpKey() {
  return ['api', '/api/auth/login_basic.php'] as const
}

export function useGetApiAuthLoginBasicPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.auth)['login_basic.php']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.auth)['login_basic.php']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.auth)['login_basic.php']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAuthLoginBasicPhpKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.auth)['login_basic.php']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.auth['login_basic.php'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAuthLoginBasicPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.auth)['login_basic.php']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.auth)['login_basic.php']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.auth)['login_basic.php']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAuthLoginBasicPhpKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.auth)['login_basic.php']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.auth['login_basic.php'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiAuthLogoutPhpKey() {
  return ['api', '/api/auth/logout.php', 'POST'] as const
}

export function usePostApiAuthLogoutPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.auth)['logout.php']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.auth)['logout.php']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client.api.auth)['logout.php']['post']>[0]
      options?: Parameters<(typeof client.api.auth)['logout.php']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiAuthLogoutPhpKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.auth)['logout.php']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client.api.auth)['logout.php']['post']>[0]
        options?: Parameters<(typeof client.api.auth)['logout.php']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client.api.auth)['logout.php']['post']>[0]
            options?: Parameters<(typeof client.api.auth)['logout.php']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.auth['logout.php'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiAuthTokenPhpKey() {
  return ['api', '/api/auth/token.php'] as const
}

export function useGetApiAuthTokenPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.auth)['token.php']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.auth)['token.php']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.auth)['token.php']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiAuthTokenPhpKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.auth)['token.php']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.auth['token.php'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAuthTokenPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.auth)['token.php']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.auth)['token.php']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.auth)['token.php']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiAuthTokenPhpKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.auth)['token.php']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.auth['token.php'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiFileCopyFilesPhpKey() {
  return ['api', '/api/file/copyFiles.php', 'POST'] as const
}

export function usePostApiFileCopyFilesPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.file)['copyFiles.php']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.file)['copyFiles.php']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.file)['copyFiles.php']['post']>[0]
      options: Parameters<(typeof client.api.file)['copyFiles.php']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiFileCopyFilesPhpKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.file)['copyFiles.php']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.file)['copyFiles.php']['post']>[0]
        options: Parameters<(typeof client.api.file)['copyFiles.php']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.file)['copyFiles.php']['post']>[0]
            options: Parameters<(typeof client.api.file)['copyFiles.php']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.file['copyFiles.php'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiFileCreateFilePhpKey() {
  return ['api', '/api/file/createFile.php', 'POST'] as const
}

export function usePostApiFileCreateFilePhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.file)['createFile.php']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.file)['createFile.php']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.file)['createFile.php']['post']>[0]
      options?: Parameters<(typeof client.api.file)['createFile.php']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiFileCreateFilePhpKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.file)['createFile.php']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.file)['createFile.php']['post']>[0]
        options?: Parameters<(typeof client.api.file)['createFile.php']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.file)['createFile.php']['post']>[0]
            options?: Parameters<(typeof client.api.file)['createFile.php']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.file['createFile.php'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiFileCreateShareLinkPhpKey() {
  return ['api', '/api/file/createShareLink.php', 'POST'] as const
}

export function usePostApiFileCreateShareLinkPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.file)['createShareLink.php']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.file)['createShareLink.php']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.file)['createShareLink.php']['post']>[0]
      options?: Parameters<(typeof client.api.file)['createShareLink.php']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiFileCreateShareLinkPhpKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.file)['createShareLink.php']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.file)['createShareLink.php']['post']>[0]
        options?: Parameters<(typeof client.api.file)['createShareLink.php']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.file)['createShareLink.php']['post']>[0]
            options?: Parameters<(typeof client.api.file)['createShareLink.php']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.file['createShareLink.php'].post(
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

export function getPostApiFileDeleteFilesPhpKey() {
  return ['api', '/api/file/deleteFiles.php', 'POST'] as const
}

export function usePostApiFileDeleteFilesPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.file)['deleteFiles.php']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.file)['deleteFiles.php']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.file)['deleteFiles.php']['post']>[0]
      options: Parameters<(typeof client.api.file)['deleteFiles.php']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiFileDeleteFilesPhpKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.file)['deleteFiles.php']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.file)['deleteFiles.php']['post']>[0]
        options: Parameters<(typeof client.api.file)['deleteFiles.php']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.file)['deleteFiles.php']['post']>[0]
            options: Parameters<(typeof client.api.file)['deleteFiles.php']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.file['deleteFiles.php'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiFileDeleteShareLinkPhpKey() {
  return ['api', '/api/file/deleteShareLink.php', 'POST'] as const
}

export function usePostApiFileDeleteShareLinkPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.file)['deleteShareLink.php']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.file)['deleteShareLink.php']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.file)['deleteShareLink.php']['post']>[0]
      options?: Parameters<(typeof client.api.file)['deleteShareLink.php']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiFileDeleteShareLinkPhpKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.file)['deleteShareLink.php']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.file)['deleteShareLink.php']['post']>[0]
        options?: Parameters<(typeof client.api.file)['deleteShareLink.php']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.file)['deleteShareLink.php']['post']>[0]
            options?: Parameters<(typeof client.api.file)['deleteShareLink.php']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.file['deleteShareLink.php'].post(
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

export function getPostApiFileDeleteTrashFilesPhpKey() {
  return ['api', '/api/file/deleteTrashFiles.php', 'POST'] as const
}

export function usePostApiFileDeleteTrashFilesPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.file)['deleteTrashFiles.php']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.file)['deleteTrashFiles.php']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.file)['deleteTrashFiles.php']['post']>[0]
      options: Parameters<(typeof client.api.file)['deleteTrashFiles.php']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiFileDeleteTrashFilesPhpKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.file)['deleteTrashFiles.php']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.file)['deleteTrashFiles.php']['post']>[0]
        options: Parameters<(typeof client.api.file)['deleteTrashFiles.php']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.file)['deleteTrashFiles.php']['post']>[0]
            options: Parameters<(typeof client.api.file)['deleteTrashFiles.php']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.file['deleteTrashFiles.php'].post(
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

export function getGetApiFileDownloadPhpKey(
  options: Parameters<(typeof client.api.file)['download.php']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/file/download.php', keyArgs] as const
}

export function useGetApiFileDownloadPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.file)['download.php']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.file)['download.php']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.file)['download.php']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiFileDownloadPhpKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.file)['download.php']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.file['download.php'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiFileDownloadPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.file)['download.php']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.file)['download.php']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.file)['download.php']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiFileDownloadPhpKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.file)['download.php']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.file['download.php'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiFileDownloadZipPhpKey() {
  return ['api', '/api/file/downloadZip.php', 'POST'] as const
}

export function usePostApiFileDownloadZipPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.file)['downloadZip.php']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.file)['downloadZip.php']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.file)['downloadZip.php']['post']>[0]
      options: Parameters<(typeof client.api.file)['downloadZip.php']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiFileDownloadZipPhpKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.file)['downloadZip.php']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.file)['downloadZip.php']['post']>[0]
        options: Parameters<(typeof client.api.file)['downloadZip.php']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.file)['downloadZip.php']['post']>[0]
            options: Parameters<(typeof client.api.file)['downloadZip.php']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.file['downloadZip.php'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiFileDownloadZipFilePhpKey(
  options: Parameters<(typeof client.api.file)['downloadZipFile.php']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/file/downloadZipFile.php', keyArgs] as const
}

export function useGetApiFileDownloadZipFilePhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.file)['downloadZipFile.php']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.file)['downloadZipFile.php']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.file)['downloadZipFile.php']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiFileDownloadZipFilePhpKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.file)['downloadZipFile.php']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.file['downloadZipFile.php'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiFileDownloadZipFilePhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.file)['downloadZipFile.php']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.file)['downloadZipFile.php']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.file)['downloadZipFile.php']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiFileDownloadZipFilePhpKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.file)['downloadZipFile.php']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.file['downloadZipFile.php'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiFileExtractZipPhpKey() {
  return ['api', '/api/file/extractZip.php', 'POST'] as const
}

export function usePostApiFileExtractZipPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.file)['extractZip.php']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.file)['extractZip.php']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.file)['extractZip.php']['post']>[0]
      options: Parameters<(typeof client.api.file)['extractZip.php']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiFileExtractZipPhpKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.file)['extractZip.php']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.file)['extractZip.php']['post']>[0]
        options: Parameters<(typeof client.api.file)['extractZip.php']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.file)['extractZip.php']['post']>[0]
            options: Parameters<(typeof client.api.file)['extractZip.php']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.file['extractZip.php'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiFileGetFileListPhpKey(
  options: Parameters<(typeof client.api.file)['getFileList.php']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/file/getFileList.php', keyArgs] as const
}

export function useGetApiFileGetFileListPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.file)['getFileList.php']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.file)['getFileList.php']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.file)['getFileList.php']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiFileGetFileListPhpKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.file)['getFileList.php']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.file['getFileList.php'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiFileGetFileListPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.file)['getFileList.php']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.file)['getFileList.php']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.file)['getFileList.php']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiFileGetFileListPhpKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.file)['getFileList.php']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.file['getFileList.php'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiFileGetFileTagPhpKey(
  options?: Parameters<(typeof client.api.file)['getFileTag.php']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/file/getFileTag.php', keyArgs] as const
}

export function useGetApiFileGetFileTagPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.file)['getFileTag.php']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.file)['getFileTag.php']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.file)['getFileTag.php']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiFileGetFileTagPhpKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.file)['getFileTag.php']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.file['getFileTag.php'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiFileGetFileTagPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.file)['getFileTag.php']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.file)['getFileTag.php']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.file)['getFileTag.php']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiFileGetFileTagPhpKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.file)['getFileTag.php']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.file['getFileTag.php'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiFileGetShareLinksPhpKey() {
  return ['api', '/api/file/getShareLinks.php'] as const
}

export function useGetApiFileGetShareLinksPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.file)['getShareLinks.php']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.file)['getShareLinks.php']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.file)['getShareLinks.php']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiFileGetShareLinksPhpKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.file)['getShareLinks.php']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.file['getShareLinks.php'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiFileGetShareLinksPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.file)['getShareLinks.php']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.file)['getShareLinks.php']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.file)['getShareLinks.php']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiFileGetShareLinksPhpKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.file)['getShareLinks.php']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.file['getShareLinks.php'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiFileGetTrashItemsPhpKey() {
  return ['api', '/api/file/getTrashItems.php'] as const
}

export function useGetApiFileGetTrashItemsPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.file)['getTrashItems.php']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.file)['getTrashItems.php']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.file)['getTrashItems.php']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiFileGetTrashItemsPhpKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.file)['getTrashItems.php']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.file['getTrashItems.php'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiFileGetTrashItemsPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.file)['getTrashItems.php']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.file)['getTrashItems.php']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.file)['getTrashItems.php']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiFileGetTrashItemsPhpKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.file)['getTrashItems.php']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.file['getTrashItems.php'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiFileMoveFilesPhpKey() {
  return ['api', '/api/file/moveFiles.php', 'POST'] as const
}

export function usePostApiFileMoveFilesPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.file)['moveFiles.php']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.file)['moveFiles.php']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.file)['moveFiles.php']['post']>[0]
      options?: Parameters<(typeof client.api.file)['moveFiles.php']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiFileMoveFilesPhpKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.file)['moveFiles.php']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.file)['moveFiles.php']['post']>[0]
        options?: Parameters<(typeof client.api.file)['moveFiles.php']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.file)['moveFiles.php']['post']>[0]
            options?: Parameters<(typeof client.api.file)['moveFiles.php']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.file['moveFiles.php'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutApiFileRenameFilePhpKey() {
  return ['api', '/api/file/renameFile.php', 'PUT'] as const
}

export function usePutApiFileRenameFilePhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.file)['renameFile.php']['put']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.file)['renameFile.php']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.file)['renameFile.php']['put']>[0]
      options: Parameters<(typeof client.api.file)['renameFile.php']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiFileRenameFilePhpKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.file)['renameFile.php']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.file)['renameFile.php']['put']>[0]
        options: Parameters<(typeof client.api.file)['renameFile.php']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.file)['renameFile.php']['put']>[0]
            options: Parameters<(typeof client.api.file)['renameFile.php']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.file['renameFile.php'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiFileRestoreFilesPhpKey() {
  return ['api', '/api/file/restoreFiles.php', 'POST'] as const
}

export function usePostApiFileRestoreFilesPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.file)['restoreFiles.php']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.file)['restoreFiles.php']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.file)['restoreFiles.php']['post']>[0]
      options: Parameters<(typeof client.api.file)['restoreFiles.php']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiFileRestoreFilesPhpKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.file)['restoreFiles.php']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.file)['restoreFiles.php']['post']>[0]
        options: Parameters<(typeof client.api.file)['restoreFiles.php']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.file)['restoreFiles.php']['post']>[0]
            options: Parameters<(typeof client.api.file)['restoreFiles.php']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.file['restoreFiles.php'].post(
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

export function getPutApiFileSaveFilePhpKey() {
  return ['api', '/api/file/saveFile.php', 'PUT'] as const
}

export function usePutApiFileSaveFilePhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.file)['saveFile.php']['put']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.file)['saveFile.php']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.file)['saveFile.php']['put']>[0]
      options: Parameters<(typeof client.api.file)['saveFile.php']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiFileSaveFilePhpKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.file)['saveFile.php']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.file)['saveFile.php']['put']>[0]
        options: Parameters<(typeof client.api.file)['saveFile.php']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.file)['saveFile.php']['put']>[0]
            options: Parameters<(typeof client.api.file)['saveFile.php']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.file['saveFile.php'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiFileSaveFileTagPhpKey() {
  return ['api', '/api/file/saveFileTag.php', 'POST'] as const
}

export function usePostApiFileSaveFileTagPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.file)['saveFileTag.php']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.file)['saveFileTag.php']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.file)['saveFileTag.php']['post']>[0]
      options: Parameters<(typeof client.api.file)['saveFileTag.php']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiFileSaveFileTagPhpKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.file)['saveFileTag.php']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.file)['saveFileTag.php']['post']>[0]
        options: Parameters<(typeof client.api.file)['saveFileTag.php']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.file)['saveFileTag.php']['post']>[0]
            options: Parameters<(typeof client.api.file)['saveFileTag.php']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.file['saveFileTag.php'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiFileSharePhpKey(
  options: Parameters<(typeof client.api.file)['share.php']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/file/share.php', keyArgs] as const
}

export function useGetApiFileSharePhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.file)['share.php']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.file)['share.php']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.file)['share.php']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiFileSharePhpKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.file)['share.php']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.file['share.php'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiFileSharePhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.file)['share.php']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.file)['share.php']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.file)['share.php']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiFileSharePhpKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.file)['share.php']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.file['share.php'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiFileSnippetPhpKey(
  options: Parameters<(typeof client.api.file)['snippet.php']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/file/snippet.php', keyArgs] as const
}

export function useGetApiFileSnippetPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.file)['snippet.php']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.file)['snippet.php']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.file)['snippet.php']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiFileSnippetPhpKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.file)['snippet.php']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.file['snippet.php'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiFileSnippetPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.file)['snippet.php']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.file)['snippet.php']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.file)['snippet.php']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiFileSnippetPhpKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.file)['snippet.php']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.file['snippet.php'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiFileThumbnailPhpKey(
  options: Parameters<(typeof client.api.file)['thumbnail.php']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/file/thumbnail.php', keyArgs] as const
}

export function useGetApiFileThumbnailPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.file)['thumbnail.php']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.file)['thumbnail.php']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.file)['thumbnail.php']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiFileThumbnailPhpKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.file)['thumbnail.php']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.file['thumbnail.php'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiFileThumbnailPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.file)['thumbnail.php']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.file)['thumbnail.php']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.file)['thumbnail.php']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiFileThumbnailPhpKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.file)['thumbnail.php']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.file['thumbnail.php'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiFileZipStatusPhpKey(
  options: Parameters<(typeof client.api.file)['zipStatus.php']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/file/zipStatus.php', keyArgs] as const
}

export function useGetApiFileZipStatusPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.file)['zipStatus.php']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.file)['zipStatus.php']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.file)['zipStatus.php']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiFileZipStatusPhpKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.file)['zipStatus.php']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.file['zipStatus.php'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiFileZipStatusPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.file)['zipStatus.php']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.file)['zipStatus.php']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.file)['zipStatus.php']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiFileZipStatusPhpKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.file)['zipStatus.php']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.file['zipStatus.php'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiFolderCapabilitiesPhpKey(
  options?: Parameters<(typeof client.api.folder)['capabilities.php']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/folder/capabilities.php', keyArgs] as const
}

export function useGetApiFolderCapabilitiesPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.folder)['capabilities.php']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.folder)['capabilities.php']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.folder)['capabilities.php']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiFolderCapabilitiesPhpKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.folder)['capabilities.php']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.folder['capabilities.php'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiFolderCapabilitiesPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.folder)['capabilities.php']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.folder)['capabilities.php']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.folder)['capabilities.php']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiFolderCapabilitiesPhpKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.folder)['capabilities.php']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.folder['capabilities.php'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiFolderCreateFolderPhpKey() {
  return ['api', '/api/folder/createFolder.php', 'POST'] as const
}

export function usePostApiFolderCreateFolderPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.folder)['createFolder.php']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.folder)['createFolder.php']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.folder)['createFolder.php']['post']>[0]
      options: Parameters<(typeof client.api.folder)['createFolder.php']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiFolderCreateFolderPhpKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.folder)['createFolder.php']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.folder)['createFolder.php']['post']>[0]
        options: Parameters<(typeof client.api.folder)['createFolder.php']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.folder)['createFolder.php']['post']>[0]
            options: Parameters<(typeof client.api.folder)['createFolder.php']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.folder['createFolder.php'].post(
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

export function getPostApiFolderCreateShareFolderLinkPhpKey() {
  return ['api', '/api/folder/createShareFolderLink.php', 'POST'] as const
}

export function usePostApiFolderCreateShareFolderLinkPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.folder)['createShareFolderLink.php']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.folder)['createShareFolderLink.php']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.folder)['createShareFolderLink.php']['post']>[0]
      options: Parameters<(typeof client.api.folder)['createShareFolderLink.php']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiFolderCreateShareFolderLinkPhpKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.folder)['createShareFolderLink.php']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.folder)['createShareFolderLink.php']['post']>[0]
        options: Parameters<(typeof client.api.folder)['createShareFolderLink.php']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.folder)['createShareFolderLink.php']['post']>[0]
            options: Parameters<(typeof client.api.folder)['createShareFolderLink.php']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.folder['createShareFolderLink.php'].post(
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

export function getPostApiFolderDeleteFolderPhpKey() {
  return ['api', '/api/folder/deleteFolder.php', 'POST'] as const
}

export function usePostApiFolderDeleteFolderPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.folder)['deleteFolder.php']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.folder)['deleteFolder.php']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.folder)['deleteFolder.php']['post']>[0]
      options: Parameters<(typeof client.api.folder)['deleteFolder.php']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiFolderDeleteFolderPhpKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.folder)['deleteFolder.php']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.folder)['deleteFolder.php']['post']>[0]
        options: Parameters<(typeof client.api.folder)['deleteFolder.php']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.folder)['deleteFolder.php']['post']>[0]
            options: Parameters<(typeof client.api.folder)['deleteFolder.php']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.folder['deleteFolder.php'].post(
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

export function getPostApiFolderDeleteShareFolderLinkPhpKey() {
  return ['api', '/api/folder/deleteShareFolderLink.php', 'POST'] as const
}

export function usePostApiFolderDeleteShareFolderLinkPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.folder)['deleteShareFolderLink.php']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.folder)['deleteShareFolderLink.php']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.folder)['deleteShareFolderLink.php']['post']>[0]
      options: Parameters<(typeof client.api.folder)['deleteShareFolderLink.php']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiFolderDeleteShareFolderLinkPhpKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.folder)['deleteShareFolderLink.php']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.folder)['deleteShareFolderLink.php']['post']>[0]
        options: Parameters<(typeof client.api.folder)['deleteShareFolderLink.php']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.folder)['deleteShareFolderLink.php']['post']>[0]
            options: Parameters<(typeof client.api.folder)['deleteShareFolderLink.php']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.folder['deleteShareFolderLink.php'].post(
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

export function getGetApiFolderDownloadSharedFilePhpKey(
  options: Parameters<(typeof client.api.folder)['downloadSharedFile.php']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/folder/downloadSharedFile.php', keyArgs] as const
}

export function useGetApiFolderDownloadSharedFilePhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.folder)['downloadSharedFile.php']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.folder)['downloadSharedFile.php']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.folder)['downloadSharedFile.php']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiFolderDownloadSharedFilePhpKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.folder)['downloadSharedFile.php']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.folder['downloadSharedFile.php'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiFolderDownloadSharedFilePhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.folder)['downloadSharedFile.php']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.folder)['downloadSharedFile.php']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.folder)['downloadSharedFile.php']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiFolderDownloadSharedFilePhpKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.folder)['downloadSharedFile.php']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.folder['downloadSharedFile.php'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiFolderDownloadSharedFolderPhpKey(
  options: Parameters<(typeof client.api.folder)['downloadSharedFolder.php']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/folder/downloadSharedFolder.php', keyArgs] as const
}

export function useGetApiFolderDownloadSharedFolderPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.folder)['downloadSharedFolder.php']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.folder)['downloadSharedFolder.php']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.folder)['downloadSharedFolder.php']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiFolderDownloadSharedFolderPhpKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.folder)['downloadSharedFolder.php']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.folder['downloadSharedFolder.php'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiFolderDownloadSharedFolderPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.folder)['downloadSharedFolder.php']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.folder)['downloadSharedFolder.php']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.folder)['downloadSharedFolder.php']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiFolderDownloadSharedFolderPhpKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.folder)['downloadSharedFolder.php']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.folder['downloadSharedFolder.php'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiFolderEncryptionJobStartPhpKey() {
  return ['api', '/api/folder/encryptionJobStart.php', 'POST'] as const
}

export function usePostApiFolderEncryptionJobStartPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.folder)['encryptionJobStart.php']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.folder)['encryptionJobStart.php']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.folder)['encryptionJobStart.php']['post']>[0]
      options: Parameters<(typeof client.api.folder)['encryptionJobStart.php']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiFolderEncryptionJobStartPhpKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.folder)['encryptionJobStart.php']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.folder)['encryptionJobStart.php']['post']>[0]
        options: Parameters<(typeof client.api.folder)['encryptionJobStart.php']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.folder)['encryptionJobStart.php']['post']>[0]
            options: Parameters<(typeof client.api.folder)['encryptionJobStart.php']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.folder['encryptionJobStart.php'].post(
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

export function getGetApiFolderEncryptionJobStatusPhpKey(
  options: Parameters<(typeof client.api.folder)['encryptionJobStatus.php']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/folder/encryptionJobStatus.php', keyArgs] as const
}

export function useGetApiFolderEncryptionJobStatusPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.folder)['encryptionJobStatus.php']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.folder)['encryptionJobStatus.php']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.folder)['encryptionJobStatus.php']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiFolderEncryptionJobStatusPhpKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.folder)['encryptionJobStatus.php']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.folder['encryptionJobStatus.php'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiFolderEncryptionJobStatusPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.folder)['encryptionJobStatus.php']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.folder)['encryptionJobStatus.php']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.folder)['encryptionJobStatus.php']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiFolderEncryptionJobStatusPhpKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.folder)['encryptionJobStatus.php']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.folder['encryptionJobStatus.php'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiFolderEncryptionJobTickPhpKey() {
  return ['api', '/api/folder/encryptionJobTick.php', 'POST'] as const
}

export function usePostApiFolderEncryptionJobTickPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.folder)['encryptionJobTick.php']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.folder)['encryptionJobTick.php']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.folder)['encryptionJobTick.php']['post']>[0]
      options: Parameters<(typeof client.api.folder)['encryptionJobTick.php']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiFolderEncryptionJobTickPhpKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.folder)['encryptionJobTick.php']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.folder)['encryptionJobTick.php']['post']>[0]
        options: Parameters<(typeof client.api.folder)['encryptionJobTick.php']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.folder)['encryptionJobTick.php']['post']>[0]
            options: Parameters<(typeof client.api.folder)['encryptionJobTick.php']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.folder['encryptionJobTick.php'].post(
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

export function getGetApiFolderEncryptionPlanPhpKey(
  options?: Parameters<(typeof client.api.folder)['encryptionPlan.php']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/folder/encryptionPlan.php', keyArgs] as const
}

export function useGetApiFolderEncryptionPlanPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.folder)['encryptionPlan.php']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.folder)['encryptionPlan.php']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.folder)['encryptionPlan.php']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiFolderEncryptionPlanPhpKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.folder)['encryptionPlan.php']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.folder['encryptionPlan.php'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiFolderEncryptionPlanPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.folder)['encryptionPlan.php']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.folder)['encryptionPlan.php']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.folder)['encryptionPlan.php']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiFolderEncryptionPlanPhpKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.folder)['encryptionPlan.php']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.folder['encryptionPlan.php'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiFolderGetFolderColorsPhpKey() {
  return ['api', '/api/folder/getFolderColors.php'] as const
}

export function useGetApiFolderGetFolderColorsPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.folder)['getFolderColors.php']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.folder)['getFolderColors.php']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.folder)['getFolderColors.php']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiFolderGetFolderColorsPhpKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.folder)['getFolderColors.php']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.folder['getFolderColors.php'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiFolderGetFolderColorsPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.folder)['getFolderColors.php']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.folder)['getFolderColors.php']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.folder)['getFolderColors.php']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiFolderGetFolderColorsPhpKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.folder)['getFolderColors.php']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.folder['getFolderColors.php'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiFolderGetFolderEncryptionPhpKey(
  options?: Parameters<(typeof client.api.folder)['getFolderEncryption.php']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/folder/getFolderEncryption.php', keyArgs] as const
}

export function useGetApiFolderGetFolderEncryptionPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.folder)['getFolderEncryption.php']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.folder)['getFolderEncryption.php']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.folder)['getFolderEncryption.php']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiFolderGetFolderEncryptionPhpKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.folder)['getFolderEncryption.php']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.folder['getFolderEncryption.php'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiFolderGetFolderEncryptionPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.folder)['getFolderEncryption.php']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.folder)['getFolderEncryption.php']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.folder)['getFolderEncryption.php']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiFolderGetFolderEncryptionPhpKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.folder)['getFolderEncryption.php']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.folder['getFolderEncryption.php'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiFolderGetFolderListPhpKey(
  options?: Parameters<(typeof client.api.folder)['getFolderList.php']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/folder/getFolderList.php', keyArgs] as const
}

export function useGetApiFolderGetFolderListPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.folder)['getFolderList.php']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.folder)['getFolderList.php']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.folder)['getFolderList.php']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiFolderGetFolderListPhpKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.folder)['getFolderList.php']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.folder['getFolderList.php'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiFolderGetFolderListPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.folder)['getFolderList.php']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.folder)['getFolderList.php']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.folder)['getFolderList.php']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiFolderGetFolderListPhpKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.folder)['getFolderList.php']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.folder['getFolderList.php'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiFolderGetShareFolderLinksPhpKey() {
  return ['api', '/api/folder/getShareFolderLinks.php'] as const
}

export function useGetApiFolderGetShareFolderLinksPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.folder)['getShareFolderLinks.php']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.folder)['getShareFolderLinks.php']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.folder)['getShareFolderLinks.php']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiFolderGetShareFolderLinksPhpKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.folder)['getShareFolderLinks.php']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.folder['getShareFolderLinks.php'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiFolderGetShareFolderLinksPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.folder)['getShareFolderLinks.php']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.folder)['getShareFolderLinks.php']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.folder)['getShareFolderLinks.php']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiFolderGetShareFolderLinksPhpKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.folder)['getShareFolderLinks.php']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.folder['getShareFolderLinks.php'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiFolderIsEmptyPhpKey(
  options?: Parameters<(typeof client.api.folder)['isEmpty.php']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/folder/isEmpty.php', keyArgs] as const
}

export function useGetApiFolderIsEmptyPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.folder)['isEmpty.php']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.folder)['isEmpty.php']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.folder)['isEmpty.php']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiFolderIsEmptyPhpKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.folder)['isEmpty.php']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.folder['isEmpty.php'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiFolderIsEmptyPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.folder)['isEmpty.php']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.folder)['isEmpty.php']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.folder)['isEmpty.php']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiFolderIsEmptyPhpKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.folder)['isEmpty.php']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.folder['isEmpty.php'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiFolderListChildrenPhpKey(
  options?: Parameters<(typeof client.api.folder)['listChildren.php']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/folder/listChildren.php', keyArgs] as const
}

export function useGetApiFolderListChildrenPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.folder)['listChildren.php']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.folder)['listChildren.php']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.folder)['listChildren.php']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiFolderListChildrenPhpKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.folder)['listChildren.php']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.folder['listChildren.php'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiFolderListChildrenPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.folder)['listChildren.php']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.folder)['listChildren.php']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.folder)['listChildren.php']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiFolderListChildrenPhpKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.folder)['listChildren.php']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.folder['listChildren.php'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiFolderMoveFolderPhpKey() {
  return ['api', '/api/folder/moveFolder.php', 'POST'] as const
}

export function usePostApiFolderMoveFolderPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.folder)['moveFolder.php']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.folder)['moveFolder.php']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.folder)['moveFolder.php']['post']>[0]
      options: Parameters<(typeof client.api.folder)['moveFolder.php']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiFolderMoveFolderPhpKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.folder)['moveFolder.php']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.folder)['moveFolder.php']['post']>[0]
        options: Parameters<(typeof client.api.folder)['moveFolder.php']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.folder)['moveFolder.php']['post']>[0]
            options: Parameters<(typeof client.api.folder)['moveFolder.php']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.folder['moveFolder.php'].post(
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

export function getPostApiFolderRenameFolderPhpKey() {
  return ['api', '/api/folder/renameFolder.php', 'POST'] as const
}

export function usePostApiFolderRenameFolderPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.folder)['renameFolder.php']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.folder)['renameFolder.php']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.folder)['renameFolder.php']['post']>[0]
      options: Parameters<(typeof client.api.folder)['renameFolder.php']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiFolderRenameFolderPhpKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.folder)['renameFolder.php']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.folder)['renameFolder.php']['post']>[0]
        options: Parameters<(typeof client.api.folder)['renameFolder.php']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.folder)['renameFolder.php']['post']>[0]
            options: Parameters<(typeof client.api.folder)['renameFolder.php']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.folder['renameFolder.php'].post(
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

export function getPostApiFolderSaveFolderColorPhpKey() {
  return ['api', '/api/folder/saveFolderColor.php', 'POST'] as const
}

export function usePostApiFolderSaveFolderColorPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.folder)['saveFolderColor.php']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.folder)['saveFolderColor.php']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.folder)['saveFolderColor.php']['post']>[0]
      options: Parameters<(typeof client.api.folder)['saveFolderColor.php']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiFolderSaveFolderColorPhpKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.folder)['saveFolderColor.php']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.folder)['saveFolderColor.php']['post']>[0]
        options: Parameters<(typeof client.api.folder)['saveFolderColor.php']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.folder)['saveFolderColor.php']['post']>[0]
            options: Parameters<(typeof client.api.folder)['saveFolderColor.php']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.folder['saveFolderColor.php'].post(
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

export function getPostApiFolderSetFolderEncryptionPhpKey() {
  return ['api', '/api/folder/setFolderEncryption.php', 'POST'] as const
}

export function usePostApiFolderSetFolderEncryptionPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.folder)['setFolderEncryption.php']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.folder)['setFolderEncryption.php']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.folder)['setFolderEncryption.php']['post']>[0]
      options: Parameters<(typeof client.api.folder)['setFolderEncryption.php']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiFolderSetFolderEncryptionPhpKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.folder)['setFolderEncryption.php']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.folder)['setFolderEncryption.php']['post']>[0]
        options: Parameters<(typeof client.api.folder)['setFolderEncryption.php']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.folder)['setFolderEncryption.php']['post']>[0]
            options: Parameters<(typeof client.api.folder)['setFolderEncryption.php']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.folder['setFolderEncryption.php'].post(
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

export function getGetApiFolderShareFolderPhpKey(
  options: Parameters<(typeof client.api.folder)['shareFolder.php']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/folder/shareFolder.php', keyArgs] as const
}

export function useGetApiFolderShareFolderPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.folder)['shareFolder.php']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.folder)['shareFolder.php']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.folder)['shareFolder.php']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiFolderShareFolderPhpKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.folder)['shareFolder.php']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.folder['shareFolder.php'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiFolderShareFolderPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.folder)['shareFolder.php']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.folder)['shareFolder.php']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.folder)['shareFolder.php']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiFolderShareFolderPhpKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.folder)['shareFolder.php']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.folder['shareFolder.php'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiFolderUploadToSharedFolderPhpKey() {
  return ['api', '/api/folder/uploadToSharedFolder.php', 'POST'] as const
}

export function usePostApiFolderUploadToSharedFolderPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.folder)['uploadToSharedFolder.php']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.folder)['uploadToSharedFolder.php']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.folder)['uploadToSharedFolder.php']['post']>[0]
      options?: Parameters<(typeof client.api.folder)['uploadToSharedFolder.php']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiFolderUploadToSharedFolderPhpKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.folder)['uploadToSharedFolder.php']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.folder)['uploadToSharedFolder.php']['post']>[0]
        options?: Parameters<(typeof client.api.folder)['uploadToSharedFolder.php']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.folder)['uploadToSharedFolder.php']['post']>[0]
            options?: Parameters<(typeof client.api.folder)['uploadToSharedFolder.php']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.folder['uploadToSharedFolder.php'].post(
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

export function getGetApiMediaGetProgressPhpKey(
  options: Parameters<(typeof client.api.media)['getProgress.php']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/media/getProgress.php', keyArgs] as const
}

export function useGetApiMediaGetProgressPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.media)['getProgress.php']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.media)['getProgress.php']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.media)['getProgress.php']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiMediaGetProgressPhpKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.media)['getProgress.php']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.media['getProgress.php'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiMediaGetProgressPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.media)['getProgress.php']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.media)['getProgress.php']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.media)['getProgress.php']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiMediaGetProgressPhpKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.media)['getProgress.php']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.media['getProgress.php'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiMediaGetViewedMapPhpKey(
  options?: Parameters<(typeof client.api.media)['getViewedMap.php']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/media/getViewedMap.php', keyArgs] as const
}

export function useGetApiMediaGetViewedMapPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.media)['getViewedMap.php']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.media)['getViewedMap.php']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.media)['getViewedMap.php']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiMediaGetViewedMapPhpKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.media)['getViewedMap.php']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.media['getViewedMap.php'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiMediaGetViewedMapPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.media)['getViewedMap.php']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.media)['getViewedMap.php']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.media)['getViewedMap.php']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiMediaGetViewedMapPhpKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.media)['getViewedMap.php']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.media['getViewedMap.php'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiMediaUpdateProgressPhpKey() {
  return ['api', '/api/media/updateProgress.php', 'POST'] as const
}

export function usePostApiMediaUpdateProgressPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.media)['updateProgress.php']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.media)['updateProgress.php']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.media)['updateProgress.php']['post']>[0]
      options: Parameters<(typeof client.api.media)['updateProgress.php']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiMediaUpdateProgressPhpKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.media)['updateProgress.php']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.media)['updateProgress.php']['post']>[0]
        options: Parameters<(typeof client.api.media)['updateProgress.php']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.media)['updateProgress.php']['post']>[0]
            options: Parameters<(typeof client.api.media)['updateProgress.php']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.media['updateProgress.php'].post(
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

export function getPostApiOnlyofficeCallbackPhpKey() {
  return ['api', '/api/onlyoffice/callback.php', 'POST'] as const
}

export function usePostApiOnlyofficeCallbackPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.onlyoffice)['callback.php']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.onlyoffice)['callback.php']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client.api.onlyoffice)['callback.php']['post']>[0]
      options?: Parameters<(typeof client.api.onlyoffice)['callback.php']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiOnlyofficeCallbackPhpKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.onlyoffice)['callback.php']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client.api.onlyoffice)['callback.php']['post']>[0]
        options?: Parameters<(typeof client.api.onlyoffice)['callback.php']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client.api.onlyoffice)['callback.php']['post']>[0]
            options?: Parameters<(typeof client.api.onlyoffice)['callback.php']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.onlyoffice['callback.php'].post(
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

export function getGetApiOnlyofficeConfigPhpKey(
  options?: Parameters<(typeof client.api.onlyoffice)['config.php']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/onlyoffice/config.php', keyArgs] as const
}

export function useGetApiOnlyofficeConfigPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.onlyoffice)['config.php']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.onlyoffice)['config.php']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.onlyoffice)['config.php']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiOnlyofficeConfigPhpKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.onlyoffice)['config.php']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.onlyoffice['config.php'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiOnlyofficeConfigPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.onlyoffice)['config.php']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.onlyoffice)['config.php']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.onlyoffice)['config.php']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiOnlyofficeConfigPhpKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.onlyoffice)['config.php']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.onlyoffice['config.php'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiOnlyofficeSignedDownloadPhpKey(
  options: Parameters<(typeof client.api.onlyoffice)['signed-download.php']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/onlyoffice/signed-download.php', keyArgs] as const
}

export function useGetApiOnlyofficeSignedDownloadPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.onlyoffice)['signed-download.php']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.onlyoffice)['signed-download.php']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.onlyoffice)['signed-download.php']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiOnlyofficeSignedDownloadPhpKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.onlyoffice)['signed-download.php']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.onlyoffice['signed-download.php'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiOnlyofficeSignedDownloadPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.onlyoffice)['signed-download.php']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.onlyoffice)['signed-download.php']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.onlyoffice)['signed-download.php']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiOnlyofficeSignedDownloadPhpKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.onlyoffice)['signed-download.php']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.onlyoffice['signed-download.php'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiOnlyofficeStatusPhpKey() {
  return ['api', '/api/onlyoffice/status.php'] as const
}

export function useGetApiOnlyofficeStatusPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.onlyoffice)['status.php']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.onlyoffice)['status.php']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.onlyoffice)['status.php']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiOnlyofficeStatusPhpKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.onlyoffice)['status.php']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.onlyoffice['status.php'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiOnlyofficeStatusPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.onlyoffice)['status.php']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.onlyoffice)['status.php']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.onlyoffice)['status.php']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiOnlyofficeStatusPhpKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.onlyoffice)['status.php']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.onlyoffice['status.php'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiProAuditExportCsvPhpKey(
  options?: Parameters<(typeof client.api.pro.audit)['exportCsv.php']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/pro/audit/exportCsv.php', keyArgs] as const
}

export function useGetApiProAuditExportCsvPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.pro.audit)['exportCsv.php']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.pro.audit)['exportCsv.php']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.pro.audit)['exportCsv.php']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiProAuditExportCsvPhpKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.pro.audit)['exportCsv.php']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.pro.audit['exportCsv.php'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiProAuditExportCsvPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.pro.audit)['exportCsv.php']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.pro.audit)['exportCsv.php']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.pro.audit)['exportCsv.php']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiProAuditExportCsvPhpKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.pro.audit)['exportCsv.php']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.pro.audit['exportCsv.php'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiProAuditListPhpKey(
  options?: Parameters<(typeof client.api.pro.audit)['list.php']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/pro/audit/list.php', keyArgs] as const
}

export function useGetApiProAuditListPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.pro.audit)['list.php']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.pro.audit)['list.php']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.pro.audit)['list.php']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiProAuditListPhpKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.pro.audit)['list.php']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.pro.audit['list.php'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiProAuditListPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.pro.audit)['list.php']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.pro.audit)['list.php']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.pro.audit)['list.php']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiProAuditListPhpKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.pro.audit)['list.php']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.pro.audit['list.php'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiProDiskUsageChildrenPhpKey(
  options?: Parameters<(typeof client.api.pro)['diskUsageChildren.php']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/pro/diskUsageChildren.php', keyArgs] as const
}

export function useGetApiProDiskUsageChildrenPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.pro)['diskUsageChildren.php']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.pro)['diskUsageChildren.php']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.pro)['diskUsageChildren.php']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiProDiskUsageChildrenPhpKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.pro)['diskUsageChildren.php']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.pro['diskUsageChildren.php'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiProDiskUsageChildrenPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.pro)['diskUsageChildren.php']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.pro)['diskUsageChildren.php']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.pro)['diskUsageChildren.php']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiProDiskUsageChildrenPhpKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.pro)['diskUsageChildren.php']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.pro['diskUsageChildren.php'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiProDiskUsageDeleteFilePermanentPhpKey() {
  return ['api', '/api/pro/diskUsageDeleteFilePermanent.php', 'POST'] as const
}

export function usePostApiProDiskUsageDeleteFilePermanentPhp<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.pro)['diskUsageDeleteFilePermanent.php']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.pro)['diskUsageDeleteFilePermanent.php']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.pro)['diskUsageDeleteFilePermanent.php']['post']>[0]
      options: Parameters<(typeof client.api.pro)['diskUsageDeleteFilePermanent.php']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiProDiskUsageDeleteFilePermanentPhpKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.pro)['diskUsageDeleteFilePermanent.php']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.pro)['diskUsageDeleteFilePermanent.php']['post']>[0]
        options: Parameters<(typeof client.api.pro)['diskUsageDeleteFilePermanent.php']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.pro)['diskUsageDeleteFilePermanent.php']['post']>[0]
            options: Parameters<
              (typeof client.api.pro)['diskUsageDeleteFilePermanent.php']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.pro['diskUsageDeleteFilePermanent.php'].post(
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

export function getPostApiProDiskUsageDeleteFolderRecursivePhpKey() {
  return ['api', '/api/pro/diskUsageDeleteFolderRecursive.php', 'POST'] as const
}

export function usePostApiProDiskUsageDeleteFolderRecursivePhp<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.pro)['diskUsageDeleteFolderRecursive.php']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.pro)['diskUsageDeleteFolderRecursive.php']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.pro)['diskUsageDeleteFolderRecursive.php']['post']>[0]
      options: Parameters<(typeof client.api.pro)['diskUsageDeleteFolderRecursive.php']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiProDiskUsageDeleteFolderRecursivePhpKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.pro)['diskUsageDeleteFolderRecursive.php']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.pro)['diskUsageDeleteFolderRecursive.php']['post']>[0]
        options: Parameters<
          (typeof client.api.pro)['diskUsageDeleteFolderRecursive.php']['post']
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
              (typeof client.api.pro)['diskUsageDeleteFolderRecursive.php']['post']
            >[0]
            options: Parameters<
              (typeof client.api.pro)['diskUsageDeleteFolderRecursive.php']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.pro['diskUsageDeleteFolderRecursive.php'].post(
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

export function getGetApiProDiskUsageTopFilesPhpKey(
  options?: Parameters<(typeof client.api.pro)['diskUsageTopFiles.php']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/pro/diskUsageTopFiles.php', keyArgs] as const
}

export function useGetApiProDiskUsageTopFilesPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.pro)['diskUsageTopFiles.php']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.pro)['diskUsageTopFiles.php']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.pro)['diskUsageTopFiles.php']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiProDiskUsageTopFilesPhpKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.pro)['diskUsageTopFiles.php']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.pro['diskUsageTopFiles.php'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiProDiskUsageTopFilesPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.pro)['diskUsageTopFiles.php']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.pro)['diskUsageTopFiles.php']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.pro)['diskUsageTopFiles.php']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiProDiskUsageTopFilesPhpKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.pro)['diskUsageTopFiles.php']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.pro['diskUsageTopFiles.php'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiProGroupsListPhpKey() {
  return ['api', '/api/pro/groups/list.php'] as const
}

export function useGetApiProGroupsListPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.pro.groups)['list.php']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.pro.groups)['list.php']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.pro.groups)['list.php']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiProGroupsListPhpKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.pro.groups)['list.php']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.pro.groups['list.php'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiProGroupsListPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.pro.groups)['list.php']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.pro.groups)['list.php']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.pro.groups)['list.php']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiProGroupsListPhpKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.pro.groups)['list.php']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.pro.groups['list.php'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiProGroupsSavePhpKey() {
  return ['api', '/api/pro/groups/save.php', 'POST'] as const
}

export function usePostApiProGroupsSavePhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.pro.groups)['save.php']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.pro.groups)['save.php']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.pro.groups)['save.php']['post']>[0]
      options: Parameters<(typeof client.api.pro.groups)['save.php']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiProGroupsSavePhpKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.pro.groups)['save.php']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.pro.groups)['save.php']['post']>[0]
        options: Parameters<(typeof client.api.pro.groups)['save.php']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.pro.groups)['save.php']['post']>[0]
            options: Parameters<(typeof client.api.pro.groups)['save.php']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.pro.groups['save.php'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiProPortalsGetPhpKey(
  options: Parameters<(typeof client.api.pro.portals)['get.php']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/pro/portals/get.php', keyArgs] as const
}

export function useGetApiProPortalsGetPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.pro.portals)['get.php']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.pro.portals)['get.php']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.pro.portals)['get.php']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiProPortalsGetPhpKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.pro.portals)['get.php']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.pro.portals['get.php'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiProPortalsGetPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.pro.portals)['get.php']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.pro.portals)['get.php']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.pro.portals)['get.php']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiProPortalsGetPhpKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.pro.portals)['get.php']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.pro.portals['get.php'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiProPortalsListPhpKey() {
  return ['api', '/api/pro/portals/list.php'] as const
}

export function useGetApiProPortalsListPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.pro.portals)['list.php']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.pro.portals)['list.php']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.pro.portals)['list.php']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiProPortalsListPhpKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.pro.portals)['list.php']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.pro.portals['list.php'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiProPortalsListPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.pro.portals)['list.php']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.pro.portals)['list.php']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.pro.portals)['list.php']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiProPortalsListPhpKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.pro.portals)['list.php']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.pro.portals['list.php'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiProPortalsPublicMetaPhpKey(
  options: Parameters<(typeof client.api.pro.portals)['publicMeta.php']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/pro/portals/publicMeta.php', keyArgs] as const
}

export function useGetApiProPortalsPublicMetaPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.pro.portals)['publicMeta.php']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.pro.portals)['publicMeta.php']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.pro.portals)['publicMeta.php']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiProPortalsPublicMetaPhpKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.pro.portals)['publicMeta.php']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.pro.portals['publicMeta.php'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiProPortalsPublicMetaPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.pro.portals)['publicMeta.php']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.pro.portals)['publicMeta.php']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.pro.portals)['publicMeta.php']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiProPortalsPublicMetaPhpKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.pro.portals)['publicMeta.php']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.pro.portals['publicMeta.php'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiProPortalsSavePhpKey() {
  return ['api', '/api/pro/portals/save.php', 'POST'] as const
}

export function usePostApiProPortalsSavePhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.pro.portals)['save.php']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.pro.portals)['save.php']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.pro.portals)['save.php']['post']>[0]
      options: Parameters<(typeof client.api.pro.portals)['save.php']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiProPortalsSavePhpKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.pro.portals)['save.php']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.pro.portals)['save.php']['post']>[0]
        options: Parameters<(typeof client.api.pro.portals)['save.php']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.pro.portals)['save.php']['post']>[0]
            options: Parameters<(typeof client.api.pro.portals)['save.php']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.pro.portals['save.php'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiProPortalsSubmissionsPhpKey(
  options: Parameters<(typeof client.api.pro.portals)['submissions.php']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/pro/portals/submissions.php', keyArgs] as const
}

export function useGetApiProPortalsSubmissionsPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.pro.portals)['submissions.php']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.pro.portals)['submissions.php']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.pro.portals)['submissions.php']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiProPortalsSubmissionsPhpKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.pro.portals)['submissions.php']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.pro.portals['submissions.php'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiProPortalsSubmissionsPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.pro.portals)['submissions.php']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.pro.portals)['submissions.php']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.pro.portals)['submissions.php']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiProPortalsSubmissionsPhpKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.pro.portals)['submissions.php']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.pro.portals['submissions.php'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiProPortalsSubmitFormPhpKey() {
  return ['api', '/api/pro/portals/submitForm.php', 'POST'] as const
}

export function usePostApiProPortalsSubmitFormPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.pro.portals)['submitForm.php']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.pro.portals)['submitForm.php']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.pro.portals)['submitForm.php']['post']>[0]
      options: Parameters<(typeof client.api.pro.portals)['submitForm.php']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiProPortalsSubmitFormPhpKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.pro.portals)['submitForm.php']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.pro.portals)['submitForm.php']['post']>[0]
        options: Parameters<(typeof client.api.pro.portals)['submitForm.php']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.pro.portals)['submitForm.php']['post']>[0]
            options: Parameters<(typeof client.api.pro.portals)['submitForm.php']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.pro.portals['submitForm.php'].post(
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

export function getPostApiProPortalsUploadLogoPhpKey() {
  return ['api', '/api/pro/portals/uploadLogo.php', 'POST'] as const
}

export function usePostApiProPortalsUploadLogoPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.pro.portals)['uploadLogo.php']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.pro.portals)['uploadLogo.php']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.pro.portals)['uploadLogo.php']['post']>[0]
      options: Parameters<(typeof client.api.pro.portals)['uploadLogo.php']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiProPortalsUploadLogoPhpKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.pro.portals)['uploadLogo.php']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.pro.portals)['uploadLogo.php']['post']>[0]
        options: Parameters<(typeof client.api.pro.portals)['uploadLogo.php']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.pro.portals)['uploadLogo.php']['post']>[0]
            options: Parameters<(typeof client.api.pro.portals)['uploadLogo.php']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.pro.portals['uploadLogo.php'].post(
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

export function getGetApiProSearchQueryPhpKey(
  options?: Parameters<(typeof client.api.pro.search)['query.php']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/pro/search/query.php', keyArgs] as const
}

export function useGetApiProSearchQueryPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.pro.search)['query.php']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.pro.search)['query.php']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.pro.search)['query.php']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiProSearchQueryPhpKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.pro.search)['query.php']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.pro.search['query.php'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiProSearchQueryPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.pro.search)['query.php']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.pro.search)['query.php']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.pro.search)['query.php']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiProSearchQueryPhpKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.pro.search)['query.php']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.pro.search['query.php'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiProUploadBrandLogoPhpKey() {
  return ['api', '/api/pro/uploadBrandLogo.php', 'POST'] as const
}

export function usePostApiProUploadBrandLogoPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.pro)['uploadBrandLogo.php']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.pro)['uploadBrandLogo.php']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.pro)['uploadBrandLogo.php']['post']>[0]
      options: Parameters<(typeof client.api.pro)['uploadBrandLogo.php']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiProUploadBrandLogoPhpKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.pro)['uploadBrandLogo.php']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.pro)['uploadBrandLogo.php']['post']>[0]
        options: Parameters<(typeof client.api.pro)['uploadBrandLogo.php']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.pro)['uploadBrandLogo.php']['post']>[0]
            options: Parameters<(typeof client.api.pro)['uploadBrandLogo.php']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.pro['uploadBrandLogo.php'].post(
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

export function getPostApiProfileChangePasswordPhpKey() {
  return ['api', '/api/profile/changePassword.php', 'POST'] as const
}

export function usePostApiProfileChangePasswordPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.profile)['changePassword.php']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.profile)['changePassword.php']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.profile)['changePassword.php']['post']>[0]
      options: Parameters<(typeof client.api.profile)['changePassword.php']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiProfileChangePasswordPhpKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.profile)['changePassword.php']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.profile)['changePassword.php']['post']>[0]
        options: Parameters<(typeof client.api.profile)['changePassword.php']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.profile)['changePassword.php']['post']>[0]
            options: Parameters<(typeof client.api.profile)['changePassword.php']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.profile['changePassword.php'].post(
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

export function getGetApiProfileGetCurrentUserPhpKey() {
  return ['api', '/api/profile/getCurrentUser.php'] as const
}

export function useGetApiProfileGetCurrentUserPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.profile)['getCurrentUser.php']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.profile)['getCurrentUser.php']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.profile)['getCurrentUser.php']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiProfileGetCurrentUserPhpKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.profile)['getCurrentUser.php']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.profile['getCurrentUser.php'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiProfileGetCurrentUserPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.profile)['getCurrentUser.php']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.profile)['getCurrentUser.php']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.profile)['getCurrentUser.php']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiProfileGetCurrentUserPhpKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.profile)['getCurrentUser.php']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.profile['getCurrentUser.php'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiProfileGetUserPermissionsPhpKey() {
  return ['api', '/api/profile/getUserPermissions.php'] as const
}

export function useGetApiProfileGetUserPermissionsPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.profile)['getUserPermissions.php']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.profile)['getUserPermissions.php']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.profile)['getUserPermissions.php']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiProfileGetUserPermissionsPhpKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.profile)['getUserPermissions.php']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.profile['getUserPermissions.php'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiProfileGetUserPermissionsPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.profile)['getUserPermissions.php']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.profile)['getUserPermissions.php']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.profile)['getUserPermissions.php']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiProfileGetUserPermissionsPhpKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.profile)['getUserPermissions.php']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.profile['getUserPermissions.php'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiProfileTotpDisablePhpKey() {
  return ['api', '/api/profile/totp_disable.php', 'PUT'] as const
}

export function usePutApiProfileTotpDisablePhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.profile)['totp_disable.php']['put']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.profile)['totp_disable.php']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client.api.profile)['totp_disable.php']['put']>[0]
      options: Parameters<(typeof client.api.profile)['totp_disable.php']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiProfileTotpDisablePhpKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.profile)['totp_disable.php']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client.api.profile)['totp_disable.php']['put']>[0]
        options: Parameters<(typeof client.api.profile)['totp_disable.php']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client.api.profile)['totp_disable.php']['put']>[0]
            options: Parameters<(typeof client.api.profile)['totp_disable.php']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.profile['totp_disable.php'].put(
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

export function getPostApiProfileTotpRecoverPhpKey() {
  return ['api', '/api/profile/totp_recover.php', 'POST'] as const
}

export function usePostApiProfileTotpRecoverPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.profile)['totp_recover.php']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.profile)['totp_recover.php']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.profile)['totp_recover.php']['post']>[0]
      options: Parameters<(typeof client.api.profile)['totp_recover.php']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiProfileTotpRecoverPhpKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.profile)['totp_recover.php']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.profile)['totp_recover.php']['post']>[0]
        options: Parameters<(typeof client.api.profile)['totp_recover.php']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.profile)['totp_recover.php']['post']>[0]
            options: Parameters<(typeof client.api.profile)['totp_recover.php']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.profile['totp_recover.php'].post(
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

export function getPostApiProfileTotpSaveCodePhpKey() {
  return ['api', '/api/profile/totp_saveCode.php', 'POST'] as const
}

export function usePostApiProfileTotpSaveCodePhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.profile)['totp_saveCode.php']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.profile)['totp_saveCode.php']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client.api.profile)['totp_saveCode.php']['post']>[0]
      options: Parameters<(typeof client.api.profile)['totp_saveCode.php']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiProfileTotpSaveCodePhpKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.profile)['totp_saveCode.php']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client.api.profile)['totp_saveCode.php']['post']>[0]
        options: Parameters<(typeof client.api.profile)['totp_saveCode.php']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client.api.profile)['totp_saveCode.php']['post']>[0]
            options: Parameters<(typeof client.api.profile)['totp_saveCode.php']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.profile['totp_saveCode.php'].post(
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

export function getGetApiProfileTotpSetupPhpKey() {
  return ['api', '/api/profile/totp_setup.php'] as const
}

export function useGetApiProfileTotpSetupPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.profile)['totp_setup.php']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.profile)['totp_setup.php']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.profile)['totp_setup.php']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiProfileTotpSetupPhpKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.profile)['totp_setup.php']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.profile['totp_setup.php'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiProfileTotpSetupPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.profile)['totp_setup.php']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.profile)['totp_setup.php']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.profile)['totp_setup.php']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiProfileTotpSetupPhpKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.profile)['totp_setup.php']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.profile['totp_setup.php'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiProfileTotpVerifyPhpKey() {
  return ['api', '/api/profile/totp_verify.php', 'POST'] as const
}

export function usePostApiProfileTotpVerifyPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.profile)['totp_verify.php']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.profile)['totp_verify.php']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.profile)['totp_verify.php']['post']>[0]
      options: Parameters<(typeof client.api.profile)['totp_verify.php']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiProfileTotpVerifyPhpKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.profile)['totp_verify.php']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.profile)['totp_verify.php']['post']>[0]
        options: Parameters<(typeof client.api.profile)['totp_verify.php']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.profile)['totp_verify.php']['post']>[0]
            options: Parameters<(typeof client.api.profile)['totp_verify.php']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.profile['totp_verify.php'].post(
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

export function getPutApiProfileUpdateUserPanelPhpKey() {
  return ['api', '/api/profile/updateUserPanel.php', 'PUT'] as const
}

export function usePutApiProfileUpdateUserPanelPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.profile)['updateUserPanel.php']['put']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.profile)['updateUserPanel.php']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.profile)['updateUserPanel.php']['put']>[0]
      options: Parameters<(typeof client.api.profile)['updateUserPanel.php']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiProfileUpdateUserPanelPhpKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.profile)['updateUserPanel.php']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.profile)['updateUserPanel.php']['put']>[0]
        options: Parameters<(typeof client.api.profile)['updateUserPanel.php']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.profile)['updateUserPanel.php']['put']>[0]
            options: Parameters<(typeof client.api.profile)['updateUserPanel.php']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.profile['updateUserPanel.php'].put(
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

export function getPostApiProfileUploadPicturePhpKey() {
  return ['api', '/api/profile/uploadPicture.php', 'POST'] as const
}

export function usePostApiProfileUploadPicturePhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.profile)['uploadPicture.php']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.profile)['uploadPicture.php']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.profile)['uploadPicture.php']['post']>[0]
      options: Parameters<(typeof client.api.profile)['uploadPicture.php']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiProfileUploadPicturePhpKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.profile)['uploadPicture.php']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.profile)['uploadPicture.php']['post']>[0]
        options: Parameters<(typeof client.api.profile)['uploadPicture.php']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.profile)['uploadPicture.php']['post']>[0]
            options: Parameters<(typeof client.api.profile)['uploadPicture.php']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.profile['uploadPicture.php'].post(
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

export function getGetApiPublicSiteConfigPhpKey() {
  return ['api', '/api/public/siteConfig.php'] as const
}

export function useGetApiPublicSiteConfigPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.public)['siteConfig.php']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.public)['siteConfig.php']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.public)['siteConfig.php']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPublicSiteConfigPhpKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.public)['siteConfig.php']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.public['siteConfig.php'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiPublicSiteConfigPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.public)['siteConfig.php']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.public)['siteConfig.php']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.public)['siteConfig.php']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPublicSiteConfigPhpKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.public)['siteConfig.php']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.public['siteConfig.php'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiUploadCheckExistingPhpKey() {
  return ['api', '/api/upload/checkExisting.php', 'POST'] as const
}

export function usePostApiUploadCheckExistingPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.upload)['checkExisting.php']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.upload)['checkExisting.php']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.upload)['checkExisting.php']['post']>[0]
      options?: Parameters<(typeof client.api.upload)['checkExisting.php']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiUploadCheckExistingPhpKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.upload)['checkExisting.php']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.upload)['checkExisting.php']['post']>[0]
        options?: Parameters<(typeof client.api.upload)['checkExisting.php']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.upload)['checkExisting.php']['post']>[0]
            options?: Parameters<(typeof client.api.upload)['checkExisting.php']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.upload['checkExisting.php'].post(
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

export function getPostApiUploadRemoveChunksPhpKey() {
  return ['api', '/api/upload/removeChunks.php', 'POST'] as const
}

export function usePostApiUploadRemoveChunksPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.upload)['removeChunks.php']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.upload)['removeChunks.php']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.upload)['removeChunks.php']['post']>[0]
      options?: Parameters<(typeof client.api.upload)['removeChunks.php']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiUploadRemoveChunksPhpKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.upload)['removeChunks.php']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.upload)['removeChunks.php']['post']>[0]
        options?: Parameters<(typeof client.api.upload)['removeChunks.php']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.upload)['removeChunks.php']['post']>[0]
            options?: Parameters<(typeof client.api.upload)['removeChunks.php']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.upload['removeChunks.php'].post(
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

export function getPostApiUploadUploadPhpKey() {
  return ['api', '/api/upload/upload.php', 'POST'] as const
}

export function usePostApiUploadUploadPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.upload)['upload.php']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.upload)['upload.php']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.upload)['upload.php']['post']>[0]
      options?: Parameters<(typeof client.api.upload)['upload.php']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiUploadUploadPhpKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.upload)['upload.php']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.upload)['upload.php']['post']>[0]
        options?: Parameters<(typeof client.api.upload)['upload.php']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.upload)['upload.php']['post']>[0]
            options?: Parameters<(typeof client.api.upload)['upload.php']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.upload['upload.php'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
