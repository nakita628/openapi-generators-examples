import { useQuery, useMutation, mutationOptions } from '@tanstack/vue-query'
import type {
  UseQueryOptions,
  QueryFunctionContext,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/vue-query'
import { client } from '../lib'

export function getApiKey() {
  return ['api'] as const
}

export function getApiAdminAclGetGrantsPhpQueryKey(
  options: Parameters<(typeof client.api.admin.acl)['getGrants.php']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/admin/acl/getGrants.php', keyArgs] as const
}

export function getApiAdminAclGetGrantsPhpQueryOptions(
  options: Parameters<(typeof client.api.admin.acl)['getGrants.php']['get']>[0],
) {
  return {
    queryKey: getApiAdminAclGetGrantsPhpQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.admin.acl['getGrants.php'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiAdminAclGetGrantsPhp<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.admin.acl)['getGrants.php']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin.acl)['getGrants.php']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.admin.acl)['getGrants.php']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.admin.acl)['getGrants.php']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiAdminAclGetGrantsPhpQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.admin.acl)['getGrants.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiAdminAclGetGrantsPhpQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.admin.acl['getGrants.php'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiAdminAclSaveGrantsPhpMutationKey() {
  return ['api', '/api/admin/acl/saveGrants.php', 'POST'] as const
}

export function getPostApiAdminAclSaveGrantsPhpMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin.acl)['saveGrants.php']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.admin.acl)['saveGrants.php']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.admin.acl)['saveGrants.php']['post']>[0]
      options: Parameters<(typeof client.api.admin.acl)['saveGrants.php']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAdminAclSaveGrantsPhpMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin.acl['saveGrants.php'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiAdminAclSaveGrantsPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin.acl)['saveGrants.php']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.admin.acl)['saveGrants.php']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.admin.acl)['saveGrants.php']['post']>[0]
            options: Parameters<(typeof client.api.admin.acl)['saveGrants.php']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiAdminAclSaveGrantsPhpMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiAdminAddUserPhpMutationKey() {
  return ['api', '/api/admin/addUser.php', 'POST'] as const
}

export function getPostApiAdminAddUserPhpMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['addUser.php']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.admin)['addUser.php']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.admin)['addUser.php']['post']>[0]
      options?: Parameters<(typeof client.api.admin)['addUser.php']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAdminAddUserPhpMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin['addUser.php'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiAdminAddUserPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['addUser.php']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.admin)['addUser.php']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.admin)['addUser.php']['post']>[0]
            options?: Parameters<(typeof client.api.admin)['addUser.php']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiAdminAddUserPhpMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiAdminChangeUserPasswordPhpMutationKey() {
  return ['api', '/api/admin/changeUserPassword.php', 'POST'] as const
}

export function getPostApiAdminChangeUserPasswordPhpMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['changeUserPassword.php']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.admin)['changeUserPassword.php']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.admin)['changeUserPassword.php']['post']>[0]
      options: Parameters<(typeof client.api.admin)['changeUserPassword.php']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAdminChangeUserPasswordPhpMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin['changeUserPassword.php'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiAdminChangeUserPasswordPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['changeUserPassword.php']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.admin)['changeUserPassword.php']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.admin)['changeUserPassword.php']['post']>[0]
            options: Parameters<(typeof client.api.admin)['changeUserPassword.php']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiAdminChangeUserPasswordPhpMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiAdminClamavTestPhpMutationKey() {
  return ['api', '/api/admin/clamavTest.php', 'POST'] as const
}

export function getPostApiAdminClamavTestPhpMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['clamavTest.php']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.admin)['clamavTest.php']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.api.admin)['clamavTest.php']['post']>[0]
      options?: Parameters<(typeof client.api.admin)['clamavTest.php']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAdminClamavTestPhpMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin['clamavTest.php'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiAdminClamavTestPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['clamavTest.php']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.admin)['clamavTest.php']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<(typeof client.api.admin)['clamavTest.php']['post']>[0]
            options?: Parameters<(typeof client.api.admin)['clamavTest.php']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiAdminClamavTestPhpMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiAdminDiskUsageDeleteSnapshotPhpMutationKey() {
  return ['api', '/api/admin/diskUsageDeleteSnapshot.php', 'POST'] as const
}

export function getPostApiAdminDiskUsageDeleteSnapshotPhpMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['diskUsageDeleteSnapshot.php']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.admin)['diskUsageDeleteSnapshot.php']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.admin)['diskUsageDeleteSnapshot.php']['post']>[0]
      options?: Parameters<(typeof client.api.admin)['diskUsageDeleteSnapshot.php']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAdminDiskUsageDeleteSnapshotPhpMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin['diskUsageDeleteSnapshot.php'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostApiAdminDiskUsageDeleteSnapshotPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['diskUsageDeleteSnapshot.php']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.admin)['diskUsageDeleteSnapshot.php']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.admin)['diskUsageDeleteSnapshot.php']['post']>[0]
            options?: Parameters<
              (typeof client.api.admin)['diskUsageDeleteSnapshot.php']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiAdminDiskUsageDeleteSnapshotPhpMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiAdminDiskUsageSummaryPhpQueryKey(
  options?: Parameters<(typeof client.api.admin)['diskUsageSummary.php']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/admin/diskUsageSummary.php', keyArgs] as const
}

export function getApiAdminDiskUsageSummaryPhpQueryOptions(
  options?: Parameters<(typeof client.api.admin)['diskUsageSummary.php']['get']>[0],
) {
  return {
    queryKey: getApiAdminDiskUsageSummaryPhpQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.admin['diskUsageSummary.php'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiAdminDiskUsageSummaryPhp<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.admin)['diskUsageSummary.php']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['diskUsageSummary.php']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.admin)['diskUsageSummary.php']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.admin)['diskUsageSummary.php']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiAdminDiskUsageSummaryPhpQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.admin)['diskUsageSummary.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiAdminDiskUsageSummaryPhpQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.admin['diskUsageSummary.php'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiAdminDiskUsageTriggerScanPhpMutationKey() {
  return ['api', '/api/admin/diskUsageTriggerScan.php', 'POST'] as const
}

export function getPostApiAdminDiskUsageTriggerScanPhpMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['diskUsageTriggerScan.php']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.admin)['diskUsageTriggerScan.php']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.admin)['diskUsageTriggerScan.php']['post']>[0]
      options?: Parameters<(typeof client.api.admin)['diskUsageTriggerScan.php']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAdminDiskUsageTriggerScanPhpMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin['diskUsageTriggerScan.php'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiAdminDiskUsageTriggerScanPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['diskUsageTriggerScan.php']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.admin)['diskUsageTriggerScan.php']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.admin)['diskUsageTriggerScan.php']['post']>[0]
            options?: Parameters<(typeof client.api.admin)['diskUsageTriggerScan.php']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiAdminDiskUsageTriggerScanPhpMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiAdminDownloadProBundlePhpMutationKey() {
  return ['api', '/api/admin/downloadProBundle.php', 'POST'] as const
}

export function getPostApiAdminDownloadProBundlePhpMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['downloadProBundle.php']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.admin)['downloadProBundle.php']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.api.admin)['downloadProBundle.php']['post']>[0]
      options: Parameters<(typeof client.api.admin)['downloadProBundle.php']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAdminDownloadProBundlePhpMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin['downloadProBundle.php'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiAdminDownloadProBundlePhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['downloadProBundle.php']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.admin)['downloadProBundle.php']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<(typeof client.api.admin)['downloadProBundle.php']['post']>[0]
            options: Parameters<(typeof client.api.admin)['downloadProBundle.php']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiAdminDownloadProBundlePhpMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiAdminGetConfigPhpQueryKey() {
  return ['api', '/api/admin/getConfig.php'] as const
}

export function getApiAdminGetConfigPhpQueryOptions(
  options?: Parameters<(typeof client.api.admin)['getConfig.php']['get']>[0],
) {
  return {
    queryKey: getApiAdminGetConfigPhpQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.admin['getConfig.php'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiAdminGetConfigPhp<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.admin)['getConfig.php']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['getConfig.php']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.admin)['getConfig.php']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.admin)['getConfig.php']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiAdminGetConfigPhpQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.admin)['getConfig.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiAdminGetConfigPhpQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.admin['getConfig.php'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiAdminGetUsersPhpQueryKey() {
  return ['api', '/api/admin/getUsers.php'] as const
}

export function getApiAdminGetUsersPhpQueryOptions(
  options?: Parameters<(typeof client.api.admin)['getUsers.php']['get']>[0],
) {
  return {
    queryKey: getApiAdminGetUsersPhpQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.admin['getUsers.php'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiAdminGetUsersPhp<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.admin)['getUsers.php']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['getUsers.php']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.admin)['getUsers.php']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.admin)['getUsers.php']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiAdminGetUsersPhpQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.admin)['getUsers.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiAdminGetUsersPhpQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.admin['getUsers.php'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiAdminInstallProBundlePhpMutationKey() {
  return ['api', '/api/admin/installProBundle.php', 'POST'] as const
}

export function getPostApiAdminInstallProBundlePhpMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['installProBundle.php']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.admin)['installProBundle.php']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.admin)['installProBundle.php']['post']>[0]
      options: Parameters<(typeof client.api.admin)['installProBundle.php']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAdminInstallProBundlePhpMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin['installProBundle.php'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiAdminInstallProBundlePhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['installProBundle.php']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.admin)['installProBundle.php']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.admin)['installProBundle.php']['post']>[0]
            options: Parameters<(typeof client.api.admin)['installProBundle.php']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiAdminInstallProBundlePhpMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiAdminOidcDebugInfoPhpQueryKey() {
  return ['api', '/api/admin/oidcDebugInfo.php'] as const
}

export function getApiAdminOidcDebugInfoPhpQueryOptions(
  options?: Parameters<(typeof client.api.admin)['oidcDebugInfo.php']['get']>[0],
) {
  return {
    queryKey: getApiAdminOidcDebugInfoPhpQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.admin['oidcDebugInfo.php'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiAdminOidcDebugInfoPhp<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.admin)['oidcDebugInfo.php']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['oidcDebugInfo.php']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.admin)['oidcDebugInfo.php']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.admin)['oidcDebugInfo.php']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiAdminOidcDebugInfoPhpQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.admin)['oidcDebugInfo.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiAdminOidcDebugInfoPhpQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.admin['oidcDebugInfo.php'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiAdminOidcTestPhpMutationKey() {
  return ['api', '/api/admin/oidcTest.php', 'POST'] as const
}

export function getPostApiAdminOidcTestPhpMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['oidcTest.php']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.admin)['oidcTest.php']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.admin)['oidcTest.php']['post']>[0]
      options?: Parameters<(typeof client.api.admin)['oidcTest.php']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAdminOidcTestPhpMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin['oidcTest.php'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiAdminOidcTestPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['oidcTest.php']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.admin)['oidcTest.php']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.admin)['oidcTest.php']['post']>[0]
            options?: Parameters<(typeof client.api.admin)['oidcTest.php']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiAdminOidcTestPhpMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiAdminReadMetadataPhpQueryKey(
  options: Parameters<(typeof client.api.admin)['readMetadata.php']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/admin/readMetadata.php', keyArgs] as const
}

export function getApiAdminReadMetadataPhpQueryOptions(
  options: Parameters<(typeof client.api.admin)['readMetadata.php']['get']>[0],
) {
  return {
    queryKey: getApiAdminReadMetadataPhpQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.admin['readMetadata.php'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiAdminReadMetadataPhp<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.admin)['readMetadata.php']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['readMetadata.php']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.admin)['readMetadata.php']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.admin)['readMetadata.php']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiAdminReadMetadataPhpQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.admin)['readMetadata.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiAdminReadMetadataPhpQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.admin['readMetadata.php'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteApiAdminRemoveUserPhpMutationKey() {
  return ['api', '/api/admin/removeUser.php', 'DELETE'] as const
}

export function getDeleteApiAdminRemoveUserPhpMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['removeUser.php']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.admin)['removeUser.php']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.admin)['removeUser.php']['delete']>[0]
      options: Parameters<(typeof client.api.admin)['removeUser.php']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiAdminRemoveUserPhpMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin['removeUser.php'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiAdminRemoveUserPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['removeUser.php']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.admin)['removeUser.php']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.admin)['removeUser.php']['delete']>[0]
            options: Parameters<(typeof client.api.admin)['removeUser.php']['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiAdminRemoveUserPhpMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiAdminResumableCleanupPhpMutationKey() {
  return ['api', '/api/admin/resumableCleanup.php', 'POST'] as const
}

export function getPostApiAdminResumableCleanupPhpMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['resumableCleanup.php']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.admin)['resumableCleanup.php']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.admin)['resumableCleanup.php']['post']>[0]
      options?: Parameters<(typeof client.api.admin)['resumableCleanup.php']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAdminResumableCleanupPhpMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin['resumableCleanup.php'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiAdminResumableCleanupPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['resumableCleanup.php']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.admin)['resumableCleanup.php']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.admin)['resumableCleanup.php']['post']>[0]
            options?: Parameters<(typeof client.api.admin)['resumableCleanup.php']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiAdminResumableCleanupPhpMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiAdminSetEncryptionKeyPhpMutationKey() {
  return ['api', '/api/admin/setEncryptionKey.php', 'POST'] as const
}

export function getPostApiAdminSetEncryptionKeyPhpMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['setEncryptionKey.php']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.admin)['setEncryptionKey.php']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.admin)['setEncryptionKey.php']['post']>[0]
      options: Parameters<(typeof client.api.admin)['setEncryptionKey.php']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAdminSetEncryptionKeyPhpMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin['setEncryptionKey.php'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiAdminSetEncryptionKeyPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['setEncryptionKey.php']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.admin)['setEncryptionKey.php']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.admin)['setEncryptionKey.php']['post']>[0]
            options: Parameters<(typeof client.api.admin)['setEncryptionKey.php']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiAdminSetEncryptionKeyPhpMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiAdminSetLicensePhpMutationKey() {
  return ['api', '/api/admin/setLicense.php', 'POST'] as const
}

export function getPostApiAdminSetLicensePhpMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['setLicense.php']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.admin)['setLicense.php']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.admin)['setLicense.php']['post']>[0]
      options: Parameters<(typeof client.api.admin)['setLicense.php']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAdminSetLicensePhpMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin['setLicense.php'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiAdminSetLicensePhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['setLicense.php']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.admin)['setLicense.php']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.admin)['setLicense.php']['post']>[0]
            options: Parameters<(typeof client.api.admin)['setLicense.php']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiAdminSetLicensePhpMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutApiAdminUpdateConfigPhpMutationKey() {
  return ['api', '/api/admin/updateConfig.php', 'PUT'] as const
}

export function getPutApiAdminUpdateConfigPhpMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['updateConfig.php']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.admin)['updateConfig.php']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.admin)['updateConfig.php']['put']>[0]
      options?: Parameters<(typeof client.api.admin)['updateConfig.php']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiAdminUpdateConfigPhpMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin['updateConfig.php'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiAdminUpdateConfigPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['updateConfig.php']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.admin)['updateConfig.php']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.admin)['updateConfig.php']['put']>[0]
            options?: Parameters<(typeof client.api.admin)['updateConfig.php']['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiAdminUpdateConfigPhpMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutApiAdminUpdateUserPermissionsPhpMutationKey() {
  return ['api', '/api/admin/updateUserPermissions.php', 'PUT'] as const
}

export function getPutApiAdminUpdateUserPermissionsPhpMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['updateUserPermissions.php']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.admin)['updateUserPermissions.php']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.admin)['updateUserPermissions.php']['put']>[0]
      options: Parameters<(typeof client.api.admin)['updateUserPermissions.php']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiAdminUpdateUserPermissionsPhpMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin['updateUserPermissions.php'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiAdminUpdateUserPermissionsPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['updateUserPermissions.php']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.admin)['updateUserPermissions.php']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.admin)['updateUserPermissions.php']['put']>[0]
            options: Parameters<(typeof client.api.admin)['updateUserPermissions.php']['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiAdminUpdateUserPermissionsPhpMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiAdminVirusLogPhpQueryKey(
  options?: Parameters<(typeof client.api.admin)['virusLog.php']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/admin/virusLog.php', keyArgs] as const
}

export function getApiAdminVirusLogPhpQueryOptions(
  options?: Parameters<(typeof client.api.admin)['virusLog.php']['get']>[0],
) {
  return {
    queryKey: getApiAdminVirusLogPhpQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.admin['virusLog.php'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiAdminVirusLogPhp<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.admin)['virusLog.php']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['virusLog.php']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.admin)['virusLog.php']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.admin)['virusLog.php']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiAdminVirusLogPhpQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.admin)['virusLog.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiAdminVirusLogPhpQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.admin['virusLog.php'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiAuthAuthPhpMutationKey() {
  return ['api', '/api/auth/auth.php', 'POST'] as const
}

export function getPostApiAuthAuthPhpMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.auth)['auth.php']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.auth)['auth.php']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.auth)['auth.php']['post']>[0]
      options?: Parameters<(typeof client.api.auth)['auth.php']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAuthAuthPhpMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.auth['auth.php'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiAuthAuthPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.auth)['auth.php']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.auth)['auth.php']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.auth)['auth.php']['post']>[0]
            options?: Parameters<(typeof client.api.auth)['auth.php']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiAuthAuthPhpMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiAuthCheckAuthPhpQueryKey() {
  return ['api', '/api/auth/checkAuth.php'] as const
}

export function getApiAuthCheckAuthPhpQueryOptions(
  options?: Parameters<(typeof client.api.auth)['checkAuth.php']['get']>[0],
) {
  return {
    queryKey: getApiAuthCheckAuthPhpQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.auth['checkAuth.php'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiAuthCheckAuthPhp<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.auth)['checkAuth.php']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.auth)['checkAuth.php']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.auth)['checkAuth.php']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.auth)['checkAuth.php']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiAuthCheckAuthPhpQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.auth)['checkAuth.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiAuthCheckAuthPhpQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.auth['checkAuth.php'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiAuthLoginBasicPhpQueryKey() {
  return ['api', '/api/auth/login_basic.php'] as const
}

export function getApiAuthLoginBasicPhpQueryOptions(
  options?: Parameters<(typeof client.api.auth)['login_basic.php']['get']>[0],
) {
  return {
    queryKey: getApiAuthLoginBasicPhpQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.auth['login_basic.php'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiAuthLoginBasicPhp<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.auth)['login_basic.php']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.auth)['login_basic.php']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.auth)['login_basic.php']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.auth)['login_basic.php']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiAuthLoginBasicPhpQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.auth)['login_basic.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiAuthLoginBasicPhpQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.auth['login_basic.php'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiAuthLogoutPhpMutationKey() {
  return ['api', '/api/auth/logout.php', 'POST'] as const
}

export function getPostApiAuthLogoutPhpMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.auth)['logout.php']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.auth)['logout.php']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.api.auth)['logout.php']['post']>[0]
      options?: Parameters<(typeof client.api.auth)['logout.php']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAuthLogoutPhpMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.auth['logout.php'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiAuthLogoutPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.auth)['logout.php']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.auth)['logout.php']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<(typeof client.api.auth)['logout.php']['post']>[0]
            options?: Parameters<(typeof client.api.auth)['logout.php']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiAuthLogoutPhpMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiAuthTokenPhpQueryKey() {
  return ['api', '/api/auth/token.php'] as const
}

export function getApiAuthTokenPhpQueryOptions(
  options?: Parameters<(typeof client.api.auth)['token.php']['get']>[0],
) {
  return {
    queryKey: getApiAuthTokenPhpQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.auth['token.php'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiAuthTokenPhp<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.auth)['token.php']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.auth)['token.php']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.auth)['token.php']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.auth)['token.php']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiAuthTokenPhpQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.auth)['token.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiAuthTokenPhpQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.auth['token.php'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiFileCopyFilesPhpMutationKey() {
  return ['api', '/api/file/copyFiles.php', 'POST'] as const
}

export function getPostApiFileCopyFilesPhpMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.file)['copyFiles.php']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.file)['copyFiles.php']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.file)['copyFiles.php']['post']>[0]
      options: Parameters<(typeof client.api.file)['copyFiles.php']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiFileCopyFilesPhpMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.file['copyFiles.php'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiFileCopyFilesPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.file)['copyFiles.php']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.file)['copyFiles.php']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.file)['copyFiles.php']['post']>[0]
            options: Parameters<(typeof client.api.file)['copyFiles.php']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiFileCopyFilesPhpMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiFileCreateFilePhpMutationKey() {
  return ['api', '/api/file/createFile.php', 'POST'] as const
}

export function getPostApiFileCreateFilePhpMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.file)['createFile.php']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.file)['createFile.php']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.file)['createFile.php']['post']>[0]
      options?: Parameters<(typeof client.api.file)['createFile.php']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiFileCreateFilePhpMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.file['createFile.php'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiFileCreateFilePhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.file)['createFile.php']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.file)['createFile.php']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.file)['createFile.php']['post']>[0]
            options?: Parameters<(typeof client.api.file)['createFile.php']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiFileCreateFilePhpMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiFileCreateShareLinkPhpMutationKey() {
  return ['api', '/api/file/createShareLink.php', 'POST'] as const
}

export function getPostApiFileCreateShareLinkPhpMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.file)['createShareLink.php']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.file)['createShareLink.php']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.file)['createShareLink.php']['post']>[0]
      options?: Parameters<(typeof client.api.file)['createShareLink.php']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiFileCreateShareLinkPhpMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.file['createShareLink.php'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiFileCreateShareLinkPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.file)['createShareLink.php']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.file)['createShareLink.php']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.file)['createShareLink.php']['post']>[0]
            options?: Parameters<(typeof client.api.file)['createShareLink.php']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiFileCreateShareLinkPhpMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiFileDeleteFilesPhpMutationKey() {
  return ['api', '/api/file/deleteFiles.php', 'POST'] as const
}

export function getPostApiFileDeleteFilesPhpMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.file)['deleteFiles.php']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.file)['deleteFiles.php']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.file)['deleteFiles.php']['post']>[0]
      options: Parameters<(typeof client.api.file)['deleteFiles.php']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiFileDeleteFilesPhpMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.file['deleteFiles.php'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiFileDeleteFilesPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.file)['deleteFiles.php']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.file)['deleteFiles.php']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.file)['deleteFiles.php']['post']>[0]
            options: Parameters<(typeof client.api.file)['deleteFiles.php']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiFileDeleteFilesPhpMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiFileDeleteShareLinkPhpMutationKey() {
  return ['api', '/api/file/deleteShareLink.php', 'POST'] as const
}

export function getPostApiFileDeleteShareLinkPhpMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.file)['deleteShareLink.php']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.file)['deleteShareLink.php']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.file)['deleteShareLink.php']['post']>[0]
      options?: Parameters<(typeof client.api.file)['deleteShareLink.php']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiFileDeleteShareLinkPhpMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.file['deleteShareLink.php'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiFileDeleteShareLinkPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.file)['deleteShareLink.php']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.file)['deleteShareLink.php']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.file)['deleteShareLink.php']['post']>[0]
            options?: Parameters<(typeof client.api.file)['deleteShareLink.php']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiFileDeleteShareLinkPhpMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiFileDeleteTrashFilesPhpMutationKey() {
  return ['api', '/api/file/deleteTrashFiles.php', 'POST'] as const
}

export function getPostApiFileDeleteTrashFilesPhpMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.file)['deleteTrashFiles.php']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.file)['deleteTrashFiles.php']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.file)['deleteTrashFiles.php']['post']>[0]
      options: Parameters<(typeof client.api.file)['deleteTrashFiles.php']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiFileDeleteTrashFilesPhpMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.file['deleteTrashFiles.php'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiFileDeleteTrashFilesPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.file)['deleteTrashFiles.php']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.file)['deleteTrashFiles.php']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.file)['deleteTrashFiles.php']['post']>[0]
            options: Parameters<(typeof client.api.file)['deleteTrashFiles.php']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiFileDeleteTrashFilesPhpMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiFileDownloadPhpQueryKey(
  options: Parameters<(typeof client.api.file)['download.php']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/file/download.php', keyArgs] as const
}

export function getApiFileDownloadPhpQueryOptions(
  options: Parameters<(typeof client.api.file)['download.php']['get']>[0],
) {
  return {
    queryKey: getApiFileDownloadPhpQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.file['download.php'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiFileDownloadPhp<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.file)['download.php']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.file)['download.php']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.file)['download.php']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.file)['download.php']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiFileDownloadPhpQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.file)['download.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiFileDownloadPhpQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.file['download.php'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiFileDownloadZipPhpMutationKey() {
  return ['api', '/api/file/downloadZip.php', 'POST'] as const
}

export function getPostApiFileDownloadZipPhpMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.file)['downloadZip.php']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.file)['downloadZip.php']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.file)['downloadZip.php']['post']>[0]
      options: Parameters<(typeof client.api.file)['downloadZip.php']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiFileDownloadZipPhpMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.file['downloadZip.php'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiFileDownloadZipPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.file)['downloadZip.php']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.file)['downloadZip.php']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.file)['downloadZip.php']['post']>[0]
            options: Parameters<(typeof client.api.file)['downloadZip.php']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiFileDownloadZipPhpMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiFileDownloadZipFilePhpQueryKey(
  options: Parameters<(typeof client.api.file)['downloadZipFile.php']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/file/downloadZipFile.php', keyArgs] as const
}

export function getApiFileDownloadZipFilePhpQueryOptions(
  options: Parameters<(typeof client.api.file)['downloadZipFile.php']['get']>[0],
) {
  return {
    queryKey: getApiFileDownloadZipFilePhpQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.file['downloadZipFile.php'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiFileDownloadZipFilePhp<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.file)['downloadZipFile.php']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.file)['downloadZipFile.php']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.file)['downloadZipFile.php']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.file)['downloadZipFile.php']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiFileDownloadZipFilePhpQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.file)['downloadZipFile.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiFileDownloadZipFilePhpQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.file['downloadZipFile.php'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiFileExtractZipPhpMutationKey() {
  return ['api', '/api/file/extractZip.php', 'POST'] as const
}

export function getPostApiFileExtractZipPhpMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.file)['extractZip.php']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.file)['extractZip.php']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.file)['extractZip.php']['post']>[0]
      options: Parameters<(typeof client.api.file)['extractZip.php']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiFileExtractZipPhpMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.file['extractZip.php'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiFileExtractZipPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.file)['extractZip.php']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.file)['extractZip.php']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.file)['extractZip.php']['post']>[0]
            options: Parameters<(typeof client.api.file)['extractZip.php']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiFileExtractZipPhpMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiFileGetFileListPhpQueryKey(
  options: Parameters<(typeof client.api.file)['getFileList.php']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/file/getFileList.php', keyArgs] as const
}

export function getApiFileGetFileListPhpQueryOptions(
  options: Parameters<(typeof client.api.file)['getFileList.php']['get']>[0],
) {
  return {
    queryKey: getApiFileGetFileListPhpQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.file['getFileList.php'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiFileGetFileListPhp<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.file)['getFileList.php']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.file)['getFileList.php']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.file)['getFileList.php']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.file)['getFileList.php']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiFileGetFileListPhpQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.file)['getFileList.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiFileGetFileListPhpQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.file['getFileList.php'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiFileGetFileTagPhpQueryKey(
  options?: Parameters<(typeof client.api.file)['getFileTag.php']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/file/getFileTag.php', keyArgs] as const
}

export function getApiFileGetFileTagPhpQueryOptions(
  options?: Parameters<(typeof client.api.file)['getFileTag.php']['get']>[0],
) {
  return {
    queryKey: getApiFileGetFileTagPhpQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.file['getFileTag.php'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiFileGetFileTagPhp<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.file)['getFileTag.php']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.file)['getFileTag.php']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.file)['getFileTag.php']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.file)['getFileTag.php']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiFileGetFileTagPhpQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.file)['getFileTag.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiFileGetFileTagPhpQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.file['getFileTag.php'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiFileGetShareLinksPhpQueryKey() {
  return ['api', '/api/file/getShareLinks.php'] as const
}

export function getApiFileGetShareLinksPhpQueryOptions(
  options?: Parameters<(typeof client.api.file)['getShareLinks.php']['get']>[0],
) {
  return {
    queryKey: getApiFileGetShareLinksPhpQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.file['getShareLinks.php'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiFileGetShareLinksPhp<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.file)['getShareLinks.php']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.file)['getShareLinks.php']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.file)['getShareLinks.php']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.file)['getShareLinks.php']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiFileGetShareLinksPhpQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.file)['getShareLinks.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiFileGetShareLinksPhpQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.file['getShareLinks.php'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiFileGetTrashItemsPhpQueryKey() {
  return ['api', '/api/file/getTrashItems.php'] as const
}

export function getApiFileGetTrashItemsPhpQueryOptions(
  options?: Parameters<(typeof client.api.file)['getTrashItems.php']['get']>[0],
) {
  return {
    queryKey: getApiFileGetTrashItemsPhpQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.file['getTrashItems.php'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiFileGetTrashItemsPhp<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.file)['getTrashItems.php']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.file)['getTrashItems.php']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.file)['getTrashItems.php']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.file)['getTrashItems.php']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiFileGetTrashItemsPhpQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.file)['getTrashItems.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiFileGetTrashItemsPhpQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.file['getTrashItems.php'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiFileMoveFilesPhpMutationKey() {
  return ['api', '/api/file/moveFiles.php', 'POST'] as const
}

export function getPostApiFileMoveFilesPhpMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.file)['moveFiles.php']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.file)['moveFiles.php']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.file)['moveFiles.php']['post']>[0]
      options?: Parameters<(typeof client.api.file)['moveFiles.php']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiFileMoveFilesPhpMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.file['moveFiles.php'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiFileMoveFilesPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.file)['moveFiles.php']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.file)['moveFiles.php']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.file)['moveFiles.php']['post']>[0]
            options?: Parameters<(typeof client.api.file)['moveFiles.php']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiFileMoveFilesPhpMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutApiFileRenameFilePhpMutationKey() {
  return ['api', '/api/file/renameFile.php', 'PUT'] as const
}

export function getPutApiFileRenameFilePhpMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.file)['renameFile.php']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.file)['renameFile.php']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.file)['renameFile.php']['put']>[0]
      options: Parameters<(typeof client.api.file)['renameFile.php']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiFileRenameFilePhpMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.file['renameFile.php'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiFileRenameFilePhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.file)['renameFile.php']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.file)['renameFile.php']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.file)['renameFile.php']['put']>[0]
            options: Parameters<(typeof client.api.file)['renameFile.php']['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiFileRenameFilePhpMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiFileRestoreFilesPhpMutationKey() {
  return ['api', '/api/file/restoreFiles.php', 'POST'] as const
}

export function getPostApiFileRestoreFilesPhpMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.file)['restoreFiles.php']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.file)['restoreFiles.php']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.file)['restoreFiles.php']['post']>[0]
      options: Parameters<(typeof client.api.file)['restoreFiles.php']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiFileRestoreFilesPhpMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.file['restoreFiles.php'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiFileRestoreFilesPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.file)['restoreFiles.php']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.file)['restoreFiles.php']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.file)['restoreFiles.php']['post']>[0]
            options: Parameters<(typeof client.api.file)['restoreFiles.php']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiFileRestoreFilesPhpMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutApiFileSaveFilePhpMutationKey() {
  return ['api', '/api/file/saveFile.php', 'PUT'] as const
}

export function getPutApiFileSaveFilePhpMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.file)['saveFile.php']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.file)['saveFile.php']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.file)['saveFile.php']['put']>[0]
      options: Parameters<(typeof client.api.file)['saveFile.php']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiFileSaveFilePhpMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.file['saveFile.php'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiFileSaveFilePhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.file)['saveFile.php']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.file)['saveFile.php']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.file)['saveFile.php']['put']>[0]
            options: Parameters<(typeof client.api.file)['saveFile.php']['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiFileSaveFilePhpMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiFileSaveFileTagPhpMutationKey() {
  return ['api', '/api/file/saveFileTag.php', 'POST'] as const
}

export function getPostApiFileSaveFileTagPhpMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.file)['saveFileTag.php']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.file)['saveFileTag.php']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.file)['saveFileTag.php']['post']>[0]
      options: Parameters<(typeof client.api.file)['saveFileTag.php']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiFileSaveFileTagPhpMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.file['saveFileTag.php'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiFileSaveFileTagPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.file)['saveFileTag.php']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.file)['saveFileTag.php']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.file)['saveFileTag.php']['post']>[0]
            options: Parameters<(typeof client.api.file)['saveFileTag.php']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiFileSaveFileTagPhpMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiFileSharePhpQueryKey(
  options: Parameters<(typeof client.api.file)['share.php']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/file/share.php', keyArgs] as const
}

export function getApiFileSharePhpQueryOptions(
  options: Parameters<(typeof client.api.file)['share.php']['get']>[0],
) {
  return {
    queryKey: getApiFileSharePhpQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.file['share.php'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiFileSharePhp<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.file)['share.php']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.file)['share.php']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.file)['share.php']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.file)['share.php']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiFileSharePhpQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.file)['share.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiFileSharePhpQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.file['share.php'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiFileSnippetPhpQueryKey(
  options: Parameters<(typeof client.api.file)['snippet.php']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/file/snippet.php', keyArgs] as const
}

export function getApiFileSnippetPhpQueryOptions(
  options: Parameters<(typeof client.api.file)['snippet.php']['get']>[0],
) {
  return {
    queryKey: getApiFileSnippetPhpQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.file['snippet.php'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiFileSnippetPhp<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.file)['snippet.php']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.file)['snippet.php']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.file)['snippet.php']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.file)['snippet.php']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiFileSnippetPhpQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.file)['snippet.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiFileSnippetPhpQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.file['snippet.php'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiFileThumbnailPhpQueryKey(
  options: Parameters<(typeof client.api.file)['thumbnail.php']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/file/thumbnail.php', keyArgs] as const
}

export function getApiFileThumbnailPhpQueryOptions(
  options: Parameters<(typeof client.api.file)['thumbnail.php']['get']>[0],
) {
  return {
    queryKey: getApiFileThumbnailPhpQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.file['thumbnail.php'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiFileThumbnailPhp<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.file)['thumbnail.php']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.file)['thumbnail.php']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.file)['thumbnail.php']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.file)['thumbnail.php']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiFileThumbnailPhpQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.file)['thumbnail.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiFileThumbnailPhpQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.file['thumbnail.php'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiFileZipStatusPhpQueryKey(
  options: Parameters<(typeof client.api.file)['zipStatus.php']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/file/zipStatus.php', keyArgs] as const
}

export function getApiFileZipStatusPhpQueryOptions(
  options: Parameters<(typeof client.api.file)['zipStatus.php']['get']>[0],
) {
  return {
    queryKey: getApiFileZipStatusPhpQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.file['zipStatus.php'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiFileZipStatusPhp<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.file)['zipStatus.php']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.file)['zipStatus.php']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.file)['zipStatus.php']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.file)['zipStatus.php']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiFileZipStatusPhpQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.file)['zipStatus.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiFileZipStatusPhpQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.file['zipStatus.php'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiFolderCapabilitiesPhpQueryKey(
  options?: Parameters<(typeof client.api.folder)['capabilities.php']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/folder/capabilities.php', keyArgs] as const
}

export function getApiFolderCapabilitiesPhpQueryOptions(
  options?: Parameters<(typeof client.api.folder)['capabilities.php']['get']>[0],
) {
  return {
    queryKey: getApiFolderCapabilitiesPhpQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.folder['capabilities.php'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiFolderCapabilitiesPhp<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.folder)['capabilities.php']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.folder)['capabilities.php']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.folder)['capabilities.php']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.folder)['capabilities.php']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiFolderCapabilitiesPhpQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.folder)['capabilities.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiFolderCapabilitiesPhpQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.folder['capabilities.php'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiFolderCreateFolderPhpMutationKey() {
  return ['api', '/api/folder/createFolder.php', 'POST'] as const
}

export function getPostApiFolderCreateFolderPhpMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.folder)['createFolder.php']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.folder)['createFolder.php']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.folder)['createFolder.php']['post']>[0]
      options: Parameters<(typeof client.api.folder)['createFolder.php']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiFolderCreateFolderPhpMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.folder['createFolder.php'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiFolderCreateFolderPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.folder)['createFolder.php']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.folder)['createFolder.php']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.folder)['createFolder.php']['post']>[0]
            options: Parameters<(typeof client.api.folder)['createFolder.php']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiFolderCreateFolderPhpMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiFolderCreateShareFolderLinkPhpMutationKey() {
  return ['api', '/api/folder/createShareFolderLink.php', 'POST'] as const
}

export function getPostApiFolderCreateShareFolderLinkPhpMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.folder)['createShareFolderLink.php']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.folder)['createShareFolderLink.php']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.folder)['createShareFolderLink.php']['post']>[0]
      options: Parameters<(typeof client.api.folder)['createShareFolderLink.php']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiFolderCreateShareFolderLinkPhpMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.folder['createShareFolderLink.php'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostApiFolderCreateShareFolderLinkPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.folder)['createShareFolderLink.php']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.folder)['createShareFolderLink.php']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.folder)['createShareFolderLink.php']['post']>[0]
            options: Parameters<(typeof client.api.folder)['createShareFolderLink.php']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiFolderCreateShareFolderLinkPhpMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiFolderDeleteFolderPhpMutationKey() {
  return ['api', '/api/folder/deleteFolder.php', 'POST'] as const
}

export function getPostApiFolderDeleteFolderPhpMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.folder)['deleteFolder.php']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.folder)['deleteFolder.php']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.folder)['deleteFolder.php']['post']>[0]
      options: Parameters<(typeof client.api.folder)['deleteFolder.php']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiFolderDeleteFolderPhpMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.folder['deleteFolder.php'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiFolderDeleteFolderPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.folder)['deleteFolder.php']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.folder)['deleteFolder.php']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.folder)['deleteFolder.php']['post']>[0]
            options: Parameters<(typeof client.api.folder)['deleteFolder.php']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiFolderDeleteFolderPhpMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiFolderDeleteShareFolderLinkPhpMutationKey() {
  return ['api', '/api/folder/deleteShareFolderLink.php', 'POST'] as const
}

export function getPostApiFolderDeleteShareFolderLinkPhpMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.folder)['deleteShareFolderLink.php']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.folder)['deleteShareFolderLink.php']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.folder)['deleteShareFolderLink.php']['post']>[0]
      options: Parameters<(typeof client.api.folder)['deleteShareFolderLink.php']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiFolderDeleteShareFolderLinkPhpMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.folder['deleteShareFolderLink.php'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostApiFolderDeleteShareFolderLinkPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.folder)['deleteShareFolderLink.php']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.folder)['deleteShareFolderLink.php']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.folder)['deleteShareFolderLink.php']['post']>[0]
            options: Parameters<(typeof client.api.folder)['deleteShareFolderLink.php']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiFolderDeleteShareFolderLinkPhpMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiFolderDownloadSharedFilePhpQueryKey(
  options: Parameters<(typeof client.api.folder)['downloadSharedFile.php']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/folder/downloadSharedFile.php', keyArgs] as const
}

export function getApiFolderDownloadSharedFilePhpQueryOptions(
  options: Parameters<(typeof client.api.folder)['downloadSharedFile.php']['get']>[0],
) {
  return {
    queryKey: getApiFolderDownloadSharedFilePhpQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.folder['downloadSharedFile.php'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiFolderDownloadSharedFilePhp<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.folder)['downloadSharedFile.php']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.folder)['downloadSharedFile.php']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.folder)['downloadSharedFile.php']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.folder)['downloadSharedFile.php']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiFolderDownloadSharedFilePhpQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.folder)['downloadSharedFile.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiFolderDownloadSharedFilePhpQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.folder['downloadSharedFile.php'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiFolderDownloadSharedFolderPhpQueryKey(
  options: Parameters<(typeof client.api.folder)['downloadSharedFolder.php']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/folder/downloadSharedFolder.php', keyArgs] as const
}

export function getApiFolderDownloadSharedFolderPhpQueryOptions(
  options: Parameters<(typeof client.api.folder)['downloadSharedFolder.php']['get']>[0],
) {
  return {
    queryKey: getApiFolderDownloadSharedFolderPhpQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.folder['downloadSharedFolder.php'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiFolderDownloadSharedFolderPhp<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.folder)['downloadSharedFolder.php']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.folder)['downloadSharedFolder.php']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.folder)['downloadSharedFolder.php']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.folder)['downloadSharedFolder.php']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiFolderDownloadSharedFolderPhpQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.folder)['downloadSharedFolder.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiFolderDownloadSharedFolderPhpQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.folder['downloadSharedFolder.php'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiFolderEncryptionJobStartPhpMutationKey() {
  return ['api', '/api/folder/encryptionJobStart.php', 'POST'] as const
}

export function getPostApiFolderEncryptionJobStartPhpMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.folder)['encryptionJobStart.php']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.folder)['encryptionJobStart.php']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.folder)['encryptionJobStart.php']['post']>[0]
      options: Parameters<(typeof client.api.folder)['encryptionJobStart.php']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiFolderEncryptionJobStartPhpMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.folder['encryptionJobStart.php'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiFolderEncryptionJobStartPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.folder)['encryptionJobStart.php']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.folder)['encryptionJobStart.php']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.folder)['encryptionJobStart.php']['post']>[0]
            options: Parameters<(typeof client.api.folder)['encryptionJobStart.php']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiFolderEncryptionJobStartPhpMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiFolderEncryptionJobStatusPhpQueryKey(
  options: Parameters<(typeof client.api.folder)['encryptionJobStatus.php']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/folder/encryptionJobStatus.php', keyArgs] as const
}

export function getApiFolderEncryptionJobStatusPhpQueryOptions(
  options: Parameters<(typeof client.api.folder)['encryptionJobStatus.php']['get']>[0],
) {
  return {
    queryKey: getApiFolderEncryptionJobStatusPhpQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.folder['encryptionJobStatus.php'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiFolderEncryptionJobStatusPhp<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.folder)['encryptionJobStatus.php']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.folder)['encryptionJobStatus.php']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.folder)['encryptionJobStatus.php']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.folder)['encryptionJobStatus.php']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiFolderEncryptionJobStatusPhpQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.folder)['encryptionJobStatus.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiFolderEncryptionJobStatusPhpQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.folder['encryptionJobStatus.php'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiFolderEncryptionJobTickPhpMutationKey() {
  return ['api', '/api/folder/encryptionJobTick.php', 'POST'] as const
}

export function getPostApiFolderEncryptionJobTickPhpMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.folder)['encryptionJobTick.php']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.folder)['encryptionJobTick.php']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.folder)['encryptionJobTick.php']['post']>[0]
      options: Parameters<(typeof client.api.folder)['encryptionJobTick.php']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiFolderEncryptionJobTickPhpMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.folder['encryptionJobTick.php'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiFolderEncryptionJobTickPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.folder)['encryptionJobTick.php']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.folder)['encryptionJobTick.php']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.folder)['encryptionJobTick.php']['post']>[0]
            options: Parameters<(typeof client.api.folder)['encryptionJobTick.php']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiFolderEncryptionJobTickPhpMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiFolderEncryptionPlanPhpQueryKey(
  options?: Parameters<(typeof client.api.folder)['encryptionPlan.php']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/folder/encryptionPlan.php', keyArgs] as const
}

export function getApiFolderEncryptionPlanPhpQueryOptions(
  options?: Parameters<(typeof client.api.folder)['encryptionPlan.php']['get']>[0],
) {
  return {
    queryKey: getApiFolderEncryptionPlanPhpQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.folder['encryptionPlan.php'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiFolderEncryptionPlanPhp<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.folder)['encryptionPlan.php']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.folder)['encryptionPlan.php']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.folder)['encryptionPlan.php']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.folder)['encryptionPlan.php']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiFolderEncryptionPlanPhpQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.folder)['encryptionPlan.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiFolderEncryptionPlanPhpQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.folder['encryptionPlan.php'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiFolderGetFolderColorsPhpQueryKey() {
  return ['api', '/api/folder/getFolderColors.php'] as const
}

export function getApiFolderGetFolderColorsPhpQueryOptions(
  options?: Parameters<(typeof client.api.folder)['getFolderColors.php']['get']>[0],
) {
  return {
    queryKey: getApiFolderGetFolderColorsPhpQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.folder['getFolderColors.php'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiFolderGetFolderColorsPhp<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.folder)['getFolderColors.php']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.folder)['getFolderColors.php']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.folder)['getFolderColors.php']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.folder)['getFolderColors.php']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiFolderGetFolderColorsPhpQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.folder)['getFolderColors.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiFolderGetFolderColorsPhpQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.folder['getFolderColors.php'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiFolderGetFolderEncryptionPhpQueryKey(
  options?: Parameters<(typeof client.api.folder)['getFolderEncryption.php']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/folder/getFolderEncryption.php', keyArgs] as const
}

export function getApiFolderGetFolderEncryptionPhpQueryOptions(
  options?: Parameters<(typeof client.api.folder)['getFolderEncryption.php']['get']>[0],
) {
  return {
    queryKey: getApiFolderGetFolderEncryptionPhpQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.folder['getFolderEncryption.php'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiFolderGetFolderEncryptionPhp<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.folder)['getFolderEncryption.php']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.folder)['getFolderEncryption.php']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.folder)['getFolderEncryption.php']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.folder)['getFolderEncryption.php']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiFolderGetFolderEncryptionPhpQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.folder)['getFolderEncryption.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiFolderGetFolderEncryptionPhpQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.folder['getFolderEncryption.php'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiFolderGetFolderListPhpQueryKey(
  options?: Parameters<(typeof client.api.folder)['getFolderList.php']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/folder/getFolderList.php', keyArgs] as const
}

export function getApiFolderGetFolderListPhpQueryOptions(
  options?: Parameters<(typeof client.api.folder)['getFolderList.php']['get']>[0],
) {
  return {
    queryKey: getApiFolderGetFolderListPhpQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.folder['getFolderList.php'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiFolderGetFolderListPhp<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.folder)['getFolderList.php']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.folder)['getFolderList.php']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.folder)['getFolderList.php']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.folder)['getFolderList.php']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiFolderGetFolderListPhpQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.folder)['getFolderList.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiFolderGetFolderListPhpQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.folder['getFolderList.php'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiFolderGetShareFolderLinksPhpQueryKey() {
  return ['api', '/api/folder/getShareFolderLinks.php'] as const
}

export function getApiFolderGetShareFolderLinksPhpQueryOptions(
  options?: Parameters<(typeof client.api.folder)['getShareFolderLinks.php']['get']>[0],
) {
  return {
    queryKey: getApiFolderGetShareFolderLinksPhpQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.folder['getShareFolderLinks.php'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiFolderGetShareFolderLinksPhp<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.folder)['getShareFolderLinks.php']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.folder)['getShareFolderLinks.php']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.folder)['getShareFolderLinks.php']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.folder)['getShareFolderLinks.php']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiFolderGetShareFolderLinksPhpQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.folder)['getShareFolderLinks.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiFolderGetShareFolderLinksPhpQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.folder['getShareFolderLinks.php'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiFolderIsEmptyPhpQueryKey(
  options?: Parameters<(typeof client.api.folder)['isEmpty.php']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/folder/isEmpty.php', keyArgs] as const
}

export function getApiFolderIsEmptyPhpQueryOptions(
  options?: Parameters<(typeof client.api.folder)['isEmpty.php']['get']>[0],
) {
  return {
    queryKey: getApiFolderIsEmptyPhpQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.folder['isEmpty.php'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiFolderIsEmptyPhp<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.folder)['isEmpty.php']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.folder)['isEmpty.php']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.folder)['isEmpty.php']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.folder)['isEmpty.php']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiFolderIsEmptyPhpQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.folder)['isEmpty.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiFolderIsEmptyPhpQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.folder['isEmpty.php'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiFolderListChildrenPhpQueryKey(
  options?: Parameters<(typeof client.api.folder)['listChildren.php']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/folder/listChildren.php', keyArgs] as const
}

export function getApiFolderListChildrenPhpQueryOptions(
  options?: Parameters<(typeof client.api.folder)['listChildren.php']['get']>[0],
) {
  return {
    queryKey: getApiFolderListChildrenPhpQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.folder['listChildren.php'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiFolderListChildrenPhp<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.folder)['listChildren.php']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.folder)['listChildren.php']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.folder)['listChildren.php']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.folder)['listChildren.php']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiFolderListChildrenPhpQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.folder)['listChildren.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiFolderListChildrenPhpQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.folder['listChildren.php'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiFolderMoveFolderPhpMutationKey() {
  return ['api', '/api/folder/moveFolder.php', 'POST'] as const
}

export function getPostApiFolderMoveFolderPhpMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.folder)['moveFolder.php']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.folder)['moveFolder.php']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.folder)['moveFolder.php']['post']>[0]
      options: Parameters<(typeof client.api.folder)['moveFolder.php']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiFolderMoveFolderPhpMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.folder['moveFolder.php'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiFolderMoveFolderPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.folder)['moveFolder.php']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.folder)['moveFolder.php']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.folder)['moveFolder.php']['post']>[0]
            options: Parameters<(typeof client.api.folder)['moveFolder.php']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiFolderMoveFolderPhpMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiFolderRenameFolderPhpMutationKey() {
  return ['api', '/api/folder/renameFolder.php', 'POST'] as const
}

export function getPostApiFolderRenameFolderPhpMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.folder)['renameFolder.php']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.folder)['renameFolder.php']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.folder)['renameFolder.php']['post']>[0]
      options: Parameters<(typeof client.api.folder)['renameFolder.php']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiFolderRenameFolderPhpMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.folder['renameFolder.php'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiFolderRenameFolderPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.folder)['renameFolder.php']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.folder)['renameFolder.php']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.folder)['renameFolder.php']['post']>[0]
            options: Parameters<(typeof client.api.folder)['renameFolder.php']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiFolderRenameFolderPhpMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiFolderSaveFolderColorPhpMutationKey() {
  return ['api', '/api/folder/saveFolderColor.php', 'POST'] as const
}

export function getPostApiFolderSaveFolderColorPhpMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.folder)['saveFolderColor.php']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.folder)['saveFolderColor.php']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.folder)['saveFolderColor.php']['post']>[0]
      options: Parameters<(typeof client.api.folder)['saveFolderColor.php']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiFolderSaveFolderColorPhpMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.folder['saveFolderColor.php'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiFolderSaveFolderColorPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.folder)['saveFolderColor.php']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.folder)['saveFolderColor.php']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.folder)['saveFolderColor.php']['post']>[0]
            options: Parameters<(typeof client.api.folder)['saveFolderColor.php']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiFolderSaveFolderColorPhpMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiFolderSetFolderEncryptionPhpMutationKey() {
  return ['api', '/api/folder/setFolderEncryption.php', 'POST'] as const
}

export function getPostApiFolderSetFolderEncryptionPhpMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.folder)['setFolderEncryption.php']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.folder)['setFolderEncryption.php']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.folder)['setFolderEncryption.php']['post']>[0]
      options: Parameters<(typeof client.api.folder)['setFolderEncryption.php']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiFolderSetFolderEncryptionPhpMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.folder['setFolderEncryption.php'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiFolderSetFolderEncryptionPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.folder)['setFolderEncryption.php']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.folder)['setFolderEncryption.php']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.folder)['setFolderEncryption.php']['post']>[0]
            options: Parameters<(typeof client.api.folder)['setFolderEncryption.php']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiFolderSetFolderEncryptionPhpMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiFolderShareFolderPhpQueryKey(
  options: Parameters<(typeof client.api.folder)['shareFolder.php']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/folder/shareFolder.php', keyArgs] as const
}

export function getApiFolderShareFolderPhpQueryOptions(
  options: Parameters<(typeof client.api.folder)['shareFolder.php']['get']>[0],
) {
  return {
    queryKey: getApiFolderShareFolderPhpQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.folder['shareFolder.php'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiFolderShareFolderPhp<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.folder)['shareFolder.php']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.folder)['shareFolder.php']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.folder)['shareFolder.php']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.folder)['shareFolder.php']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiFolderShareFolderPhpQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.folder)['shareFolder.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiFolderShareFolderPhpQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.folder['shareFolder.php'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiFolderUploadToSharedFolderPhpMutationKey() {
  return ['api', '/api/folder/uploadToSharedFolder.php', 'POST'] as const
}

export function getPostApiFolderUploadToSharedFolderPhpMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.folder)['uploadToSharedFolder.php']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.folder)['uploadToSharedFolder.php']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.folder)['uploadToSharedFolder.php']['post']>[0]
      options?: Parameters<(typeof client.api.folder)['uploadToSharedFolder.php']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiFolderUploadToSharedFolderPhpMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.folder['uploadToSharedFolder.php'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostApiFolderUploadToSharedFolderPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.folder)['uploadToSharedFolder.php']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.folder)['uploadToSharedFolder.php']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.folder)['uploadToSharedFolder.php']['post']>[0]
            options?: Parameters<(typeof client.api.folder)['uploadToSharedFolder.php']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiFolderUploadToSharedFolderPhpMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiMediaGetProgressPhpQueryKey(
  options: Parameters<(typeof client.api.media)['getProgress.php']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/media/getProgress.php', keyArgs] as const
}

export function getApiMediaGetProgressPhpQueryOptions(
  options: Parameters<(typeof client.api.media)['getProgress.php']['get']>[0],
) {
  return {
    queryKey: getApiMediaGetProgressPhpQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.media['getProgress.php'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiMediaGetProgressPhp<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.media)['getProgress.php']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.media)['getProgress.php']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.media)['getProgress.php']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.media)['getProgress.php']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiMediaGetProgressPhpQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.media)['getProgress.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiMediaGetProgressPhpQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.media['getProgress.php'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiMediaGetViewedMapPhpQueryKey(
  options?: Parameters<(typeof client.api.media)['getViewedMap.php']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/media/getViewedMap.php', keyArgs] as const
}

export function getApiMediaGetViewedMapPhpQueryOptions(
  options?: Parameters<(typeof client.api.media)['getViewedMap.php']['get']>[0],
) {
  return {
    queryKey: getApiMediaGetViewedMapPhpQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.media['getViewedMap.php'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiMediaGetViewedMapPhp<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.media)['getViewedMap.php']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.media)['getViewedMap.php']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.media)['getViewedMap.php']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.media)['getViewedMap.php']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiMediaGetViewedMapPhpQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.media)['getViewedMap.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiMediaGetViewedMapPhpQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.media['getViewedMap.php'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiMediaUpdateProgressPhpMutationKey() {
  return ['api', '/api/media/updateProgress.php', 'POST'] as const
}

export function getPostApiMediaUpdateProgressPhpMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.media)['updateProgress.php']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.media)['updateProgress.php']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.media)['updateProgress.php']['post']>[0]
      options: Parameters<(typeof client.api.media)['updateProgress.php']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiMediaUpdateProgressPhpMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.media['updateProgress.php'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiMediaUpdateProgressPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.media)['updateProgress.php']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.media)['updateProgress.php']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.media)['updateProgress.php']['post']>[0]
            options: Parameters<(typeof client.api.media)['updateProgress.php']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiMediaUpdateProgressPhpMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiOnlyofficeCallbackPhpMutationKey() {
  return ['api', '/api/onlyoffice/callback.php', 'POST'] as const
}

export function getPostApiOnlyofficeCallbackPhpMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.onlyoffice)['callback.php']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.onlyoffice)['callback.php']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.api.onlyoffice)['callback.php']['post']>[0]
      options?: Parameters<(typeof client.api.onlyoffice)['callback.php']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiOnlyofficeCallbackPhpMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.onlyoffice['callback.php'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiOnlyofficeCallbackPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.onlyoffice)['callback.php']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.onlyoffice)['callback.php']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<(typeof client.api.onlyoffice)['callback.php']['post']>[0]
            options?: Parameters<(typeof client.api.onlyoffice)['callback.php']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiOnlyofficeCallbackPhpMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiOnlyofficeConfigPhpQueryKey(
  options?: Parameters<(typeof client.api.onlyoffice)['config.php']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/onlyoffice/config.php', keyArgs] as const
}

export function getApiOnlyofficeConfigPhpQueryOptions(
  options?: Parameters<(typeof client.api.onlyoffice)['config.php']['get']>[0],
) {
  return {
    queryKey: getApiOnlyofficeConfigPhpQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.onlyoffice['config.php'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiOnlyofficeConfigPhp<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.onlyoffice)['config.php']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.onlyoffice)['config.php']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.onlyoffice)['config.php']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.onlyoffice)['config.php']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiOnlyofficeConfigPhpQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.onlyoffice)['config.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiOnlyofficeConfigPhpQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.onlyoffice['config.php'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiOnlyofficeSignedDownloadPhpQueryKey(
  options: Parameters<(typeof client.api.onlyoffice)['signed-download.php']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/onlyoffice/signed-download.php', keyArgs] as const
}

export function getApiOnlyofficeSignedDownloadPhpQueryOptions(
  options: Parameters<(typeof client.api.onlyoffice)['signed-download.php']['get']>[0],
) {
  return {
    queryKey: getApiOnlyofficeSignedDownloadPhpQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.onlyoffice['signed-download.php'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiOnlyofficeSignedDownloadPhp<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.onlyoffice)['signed-download.php']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.onlyoffice)['signed-download.php']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.onlyoffice)['signed-download.php']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.onlyoffice)['signed-download.php']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiOnlyofficeSignedDownloadPhpQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.onlyoffice)['signed-download.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiOnlyofficeSignedDownloadPhpQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.onlyoffice['signed-download.php'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiOnlyofficeStatusPhpQueryKey() {
  return ['api', '/api/onlyoffice/status.php'] as const
}

export function getApiOnlyofficeStatusPhpQueryOptions(
  options?: Parameters<(typeof client.api.onlyoffice)['status.php']['get']>[0],
) {
  return {
    queryKey: getApiOnlyofficeStatusPhpQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.onlyoffice['status.php'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiOnlyofficeStatusPhp<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.onlyoffice)['status.php']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.onlyoffice)['status.php']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.onlyoffice)['status.php']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.onlyoffice)['status.php']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiOnlyofficeStatusPhpQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.onlyoffice)['status.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiOnlyofficeStatusPhpQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.onlyoffice['status.php'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiProAuditExportCsvPhpQueryKey(
  options?: Parameters<(typeof client.api.pro.audit)['exportCsv.php']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/pro/audit/exportCsv.php', keyArgs] as const
}

export function getApiProAuditExportCsvPhpQueryOptions(
  options?: Parameters<(typeof client.api.pro.audit)['exportCsv.php']['get']>[0],
) {
  return {
    queryKey: getApiProAuditExportCsvPhpQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.pro.audit['exportCsv.php'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiProAuditExportCsvPhp<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.pro.audit)['exportCsv.php']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.pro.audit)['exportCsv.php']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.pro.audit)['exportCsv.php']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.pro.audit)['exportCsv.php']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiProAuditExportCsvPhpQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.pro.audit)['exportCsv.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiProAuditExportCsvPhpQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.pro.audit['exportCsv.php'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiProAuditListPhpQueryKey(
  options?: Parameters<(typeof client.api.pro.audit)['list.php']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/pro/audit/list.php', keyArgs] as const
}

export function getApiProAuditListPhpQueryOptions(
  options?: Parameters<(typeof client.api.pro.audit)['list.php']['get']>[0],
) {
  return {
    queryKey: getApiProAuditListPhpQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.pro.audit['list.php'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiProAuditListPhp<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.pro.audit)['list.php']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.pro.audit)['list.php']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.pro.audit)['list.php']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.pro.audit)['list.php']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiProAuditListPhpQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.pro.audit)['list.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiProAuditListPhpQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.pro.audit['list.php'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiProDiskUsageChildrenPhpQueryKey(
  options?: Parameters<(typeof client.api.pro)['diskUsageChildren.php']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/pro/diskUsageChildren.php', keyArgs] as const
}

export function getApiProDiskUsageChildrenPhpQueryOptions(
  options?: Parameters<(typeof client.api.pro)['diskUsageChildren.php']['get']>[0],
) {
  return {
    queryKey: getApiProDiskUsageChildrenPhpQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.pro['diskUsageChildren.php'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiProDiskUsageChildrenPhp<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.pro)['diskUsageChildren.php']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.pro)['diskUsageChildren.php']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.pro)['diskUsageChildren.php']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.pro)['diskUsageChildren.php']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiProDiskUsageChildrenPhpQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.pro)['diskUsageChildren.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiProDiskUsageChildrenPhpQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.pro['diskUsageChildren.php'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiProDiskUsageDeleteFilePermanentPhpMutationKey() {
  return ['api', '/api/pro/diskUsageDeleteFilePermanent.php', 'POST'] as const
}

export function getPostApiProDiskUsageDeleteFilePermanentPhpMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.pro)['diskUsageDeleteFilePermanent.php']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.pro)['diskUsageDeleteFilePermanent.php']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.pro)['diskUsageDeleteFilePermanent.php']['post']>[0]
      options: Parameters<(typeof client.api.pro)['diskUsageDeleteFilePermanent.php']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiProDiskUsageDeleteFilePermanentPhpMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.pro['diskUsageDeleteFilePermanent.php'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostApiProDiskUsageDeleteFilePermanentPhp<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.pro)['diskUsageDeleteFilePermanent.php']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.api.pro)['diskUsageDeleteFilePermanent.php']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.pro)['diskUsageDeleteFilePermanent.php']['post']>[0]
            options: Parameters<
              (typeof client.api.pro)['diskUsageDeleteFilePermanent.php']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiProDiskUsageDeleteFilePermanentPhpMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiProDiskUsageDeleteFolderRecursivePhpMutationKey() {
  return ['api', '/api/pro/diskUsageDeleteFolderRecursive.php', 'POST'] as const
}

export function getPostApiProDiskUsageDeleteFolderRecursivePhpMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.pro)['diskUsageDeleteFolderRecursive.php']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.pro)['diskUsageDeleteFolderRecursive.php']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.pro)['diskUsageDeleteFolderRecursive.php']['post']>[0]
      options: Parameters<(typeof client.api.pro)['diskUsageDeleteFolderRecursive.php']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiProDiskUsageDeleteFolderRecursivePhpMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.pro['diskUsageDeleteFolderRecursive.php'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostApiProDiskUsageDeleteFolderRecursivePhp<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.pro)['diskUsageDeleteFolderRecursive.php']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.api.pro)['diskUsageDeleteFolderRecursive.php']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.api.pro)['diskUsageDeleteFolderRecursive.php']['post']
            >[0]
            options: Parameters<
              (typeof client.api.pro)['diskUsageDeleteFolderRecursive.php']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiProDiskUsageDeleteFolderRecursivePhpMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiProDiskUsageTopFilesPhpQueryKey(
  options?: Parameters<(typeof client.api.pro)['diskUsageTopFiles.php']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/pro/diskUsageTopFiles.php', keyArgs] as const
}

export function getApiProDiskUsageTopFilesPhpQueryOptions(
  options?: Parameters<(typeof client.api.pro)['diskUsageTopFiles.php']['get']>[0],
) {
  return {
    queryKey: getApiProDiskUsageTopFilesPhpQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.pro['diskUsageTopFiles.php'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiProDiskUsageTopFilesPhp<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.pro)['diskUsageTopFiles.php']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.pro)['diskUsageTopFiles.php']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.pro)['diskUsageTopFiles.php']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.pro)['diskUsageTopFiles.php']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiProDiskUsageTopFilesPhpQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.pro)['diskUsageTopFiles.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiProDiskUsageTopFilesPhpQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.pro['diskUsageTopFiles.php'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiProGroupsListPhpQueryKey() {
  return ['api', '/api/pro/groups/list.php'] as const
}

export function getApiProGroupsListPhpQueryOptions(
  options?: Parameters<(typeof client.api.pro.groups)['list.php']['get']>[0],
) {
  return {
    queryKey: getApiProGroupsListPhpQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.pro.groups['list.php'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiProGroupsListPhp<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.pro.groups)['list.php']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.pro.groups)['list.php']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.pro.groups)['list.php']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.pro.groups)['list.php']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiProGroupsListPhpQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.pro.groups)['list.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiProGroupsListPhpQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.pro.groups['list.php'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiProGroupsSavePhpMutationKey() {
  return ['api', '/api/pro/groups/save.php', 'POST'] as const
}

export function getPostApiProGroupsSavePhpMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.pro.groups)['save.php']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.pro.groups)['save.php']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.pro.groups)['save.php']['post']>[0]
      options: Parameters<(typeof client.api.pro.groups)['save.php']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiProGroupsSavePhpMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.pro.groups['save.php'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiProGroupsSavePhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.pro.groups)['save.php']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.pro.groups)['save.php']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.pro.groups)['save.php']['post']>[0]
            options: Parameters<(typeof client.api.pro.groups)['save.php']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiProGroupsSavePhpMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiProPortalsGetPhpQueryKey(
  options: Parameters<(typeof client.api.pro.portals)['get.php']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/pro/portals/get.php', keyArgs] as const
}

export function getApiProPortalsGetPhpQueryOptions(
  options: Parameters<(typeof client.api.pro.portals)['get.php']['get']>[0],
) {
  return {
    queryKey: getApiProPortalsGetPhpQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.pro.portals['get.php'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiProPortalsGetPhp<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.pro.portals)['get.php']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.pro.portals)['get.php']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.pro.portals)['get.php']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.pro.portals)['get.php']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiProPortalsGetPhpQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.pro.portals)['get.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiProPortalsGetPhpQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.pro.portals['get.php'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiProPortalsListPhpQueryKey() {
  return ['api', '/api/pro/portals/list.php'] as const
}

export function getApiProPortalsListPhpQueryOptions(
  options?: Parameters<(typeof client.api.pro.portals)['list.php']['get']>[0],
) {
  return {
    queryKey: getApiProPortalsListPhpQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.pro.portals['list.php'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiProPortalsListPhp<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.pro.portals)['list.php']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.pro.portals)['list.php']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.pro.portals)['list.php']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.pro.portals)['list.php']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiProPortalsListPhpQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.pro.portals)['list.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiProPortalsListPhpQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.pro.portals['list.php'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiProPortalsPublicMetaPhpQueryKey(
  options: Parameters<(typeof client.api.pro.portals)['publicMeta.php']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/pro/portals/publicMeta.php', keyArgs] as const
}

export function getApiProPortalsPublicMetaPhpQueryOptions(
  options: Parameters<(typeof client.api.pro.portals)['publicMeta.php']['get']>[0],
) {
  return {
    queryKey: getApiProPortalsPublicMetaPhpQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.pro.portals['publicMeta.php'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiProPortalsPublicMetaPhp<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.pro.portals)['publicMeta.php']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.pro.portals)['publicMeta.php']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.pro.portals)['publicMeta.php']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.pro.portals)['publicMeta.php']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiProPortalsPublicMetaPhpQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.pro.portals)['publicMeta.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiProPortalsPublicMetaPhpQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.pro.portals['publicMeta.php'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiProPortalsSavePhpMutationKey() {
  return ['api', '/api/pro/portals/save.php', 'POST'] as const
}

export function getPostApiProPortalsSavePhpMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.pro.portals)['save.php']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.pro.portals)['save.php']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.pro.portals)['save.php']['post']>[0]
      options: Parameters<(typeof client.api.pro.portals)['save.php']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiProPortalsSavePhpMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.pro.portals['save.php'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiProPortalsSavePhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.pro.portals)['save.php']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.pro.portals)['save.php']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.pro.portals)['save.php']['post']>[0]
            options: Parameters<(typeof client.api.pro.portals)['save.php']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiProPortalsSavePhpMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiProPortalsSubmissionsPhpQueryKey(
  options: Parameters<(typeof client.api.pro.portals)['submissions.php']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/pro/portals/submissions.php', keyArgs] as const
}

export function getApiProPortalsSubmissionsPhpQueryOptions(
  options: Parameters<(typeof client.api.pro.portals)['submissions.php']['get']>[0],
) {
  return {
    queryKey: getApiProPortalsSubmissionsPhpQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.pro.portals['submissions.php'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiProPortalsSubmissionsPhp<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.pro.portals)['submissions.php']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.pro.portals)['submissions.php']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.pro.portals)['submissions.php']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.pro.portals)['submissions.php']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiProPortalsSubmissionsPhpQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.pro.portals)['submissions.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiProPortalsSubmissionsPhpQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.pro.portals['submissions.php'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiProPortalsSubmitFormPhpMutationKey() {
  return ['api', '/api/pro/portals/submitForm.php', 'POST'] as const
}

export function getPostApiProPortalsSubmitFormPhpMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.pro.portals)['submitForm.php']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.pro.portals)['submitForm.php']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.pro.portals)['submitForm.php']['post']>[0]
      options: Parameters<(typeof client.api.pro.portals)['submitForm.php']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiProPortalsSubmitFormPhpMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.pro.portals['submitForm.php'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiProPortalsSubmitFormPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.pro.portals)['submitForm.php']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.pro.portals)['submitForm.php']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.pro.portals)['submitForm.php']['post']>[0]
            options: Parameters<(typeof client.api.pro.portals)['submitForm.php']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiProPortalsSubmitFormPhpMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiProPortalsUploadLogoPhpMutationKey() {
  return ['api', '/api/pro/portals/uploadLogo.php', 'POST'] as const
}

export function getPostApiProPortalsUploadLogoPhpMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.pro.portals)['uploadLogo.php']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.pro.portals)['uploadLogo.php']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.pro.portals)['uploadLogo.php']['post']>[0]
      options: Parameters<(typeof client.api.pro.portals)['uploadLogo.php']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiProPortalsUploadLogoPhpMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.pro.portals['uploadLogo.php'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiProPortalsUploadLogoPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.pro.portals)['uploadLogo.php']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.pro.portals)['uploadLogo.php']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.pro.portals)['uploadLogo.php']['post']>[0]
            options: Parameters<(typeof client.api.pro.portals)['uploadLogo.php']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiProPortalsUploadLogoPhpMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiProSearchQueryPhpQueryKey(
  options?: Parameters<(typeof client.api.pro.search)['query.php']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/pro/search/query.php', keyArgs] as const
}

export function getApiProSearchQueryPhpQueryOptions(
  options?: Parameters<(typeof client.api.pro.search)['query.php']['get']>[0],
) {
  return {
    queryKey: getApiProSearchQueryPhpQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.pro.search['query.php'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiProSearchQueryPhp<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.pro.search)['query.php']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.pro.search)['query.php']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.pro.search)['query.php']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.pro.search)['query.php']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiProSearchQueryPhpQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.pro.search)['query.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiProSearchQueryPhpQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.pro.search['query.php'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiProUploadBrandLogoPhpMutationKey() {
  return ['api', '/api/pro/uploadBrandLogo.php', 'POST'] as const
}

export function getPostApiProUploadBrandLogoPhpMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.pro)['uploadBrandLogo.php']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.pro)['uploadBrandLogo.php']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.pro)['uploadBrandLogo.php']['post']>[0]
      options: Parameters<(typeof client.api.pro)['uploadBrandLogo.php']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiProUploadBrandLogoPhpMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.pro['uploadBrandLogo.php'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiProUploadBrandLogoPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.pro)['uploadBrandLogo.php']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.pro)['uploadBrandLogo.php']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.pro)['uploadBrandLogo.php']['post']>[0]
            options: Parameters<(typeof client.api.pro)['uploadBrandLogo.php']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiProUploadBrandLogoPhpMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiProfileChangePasswordPhpMutationKey() {
  return ['api', '/api/profile/changePassword.php', 'POST'] as const
}

export function getPostApiProfileChangePasswordPhpMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.profile)['changePassword.php']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.profile)['changePassword.php']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.profile)['changePassword.php']['post']>[0]
      options: Parameters<(typeof client.api.profile)['changePassword.php']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiProfileChangePasswordPhpMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.profile['changePassword.php'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiProfileChangePasswordPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.profile)['changePassword.php']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.profile)['changePassword.php']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.profile)['changePassword.php']['post']>[0]
            options: Parameters<(typeof client.api.profile)['changePassword.php']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiProfileChangePasswordPhpMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiProfileGetCurrentUserPhpQueryKey() {
  return ['api', '/api/profile/getCurrentUser.php'] as const
}

export function getApiProfileGetCurrentUserPhpQueryOptions(
  options?: Parameters<(typeof client.api.profile)['getCurrentUser.php']['get']>[0],
) {
  return {
    queryKey: getApiProfileGetCurrentUserPhpQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.profile['getCurrentUser.php'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiProfileGetCurrentUserPhp<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.profile)['getCurrentUser.php']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.profile)['getCurrentUser.php']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.profile)['getCurrentUser.php']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.profile)['getCurrentUser.php']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiProfileGetCurrentUserPhpQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.profile)['getCurrentUser.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiProfileGetCurrentUserPhpQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.profile['getCurrentUser.php'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiProfileGetUserPermissionsPhpQueryKey() {
  return ['api', '/api/profile/getUserPermissions.php'] as const
}

export function getApiProfileGetUserPermissionsPhpQueryOptions(
  options?: Parameters<(typeof client.api.profile)['getUserPermissions.php']['get']>[0],
) {
  return {
    queryKey: getApiProfileGetUserPermissionsPhpQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.profile['getUserPermissions.php'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiProfileGetUserPermissionsPhp<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.profile)['getUserPermissions.php']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.profile)['getUserPermissions.php']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.profile)['getUserPermissions.php']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.profile)['getUserPermissions.php']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiProfileGetUserPermissionsPhpQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.profile)['getUserPermissions.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiProfileGetUserPermissionsPhpQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.profile['getUserPermissions.php'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiProfileTotpDisablePhpMutationKey() {
  return ['api', '/api/profile/totp_disable.php', 'PUT'] as const
}

export function getPutApiProfileTotpDisablePhpMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.profile)['totp_disable.php']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.profile)['totp_disable.php']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.api.profile)['totp_disable.php']['put']>[0]
      options: Parameters<(typeof client.api.profile)['totp_disable.php']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiProfileTotpDisablePhpMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.profile['totp_disable.php'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiProfileTotpDisablePhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.profile)['totp_disable.php']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.profile)['totp_disable.php']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<(typeof client.api.profile)['totp_disable.php']['put']>[0]
            options: Parameters<(typeof client.api.profile)['totp_disable.php']['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiProfileTotpDisablePhpMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiProfileTotpRecoverPhpMutationKey() {
  return ['api', '/api/profile/totp_recover.php', 'POST'] as const
}

export function getPostApiProfileTotpRecoverPhpMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.profile)['totp_recover.php']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.profile)['totp_recover.php']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.profile)['totp_recover.php']['post']>[0]
      options: Parameters<(typeof client.api.profile)['totp_recover.php']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiProfileTotpRecoverPhpMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.profile['totp_recover.php'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiProfileTotpRecoverPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.profile)['totp_recover.php']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.profile)['totp_recover.php']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.profile)['totp_recover.php']['post']>[0]
            options: Parameters<(typeof client.api.profile)['totp_recover.php']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiProfileTotpRecoverPhpMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiProfileTotpSaveCodePhpMutationKey() {
  return ['api', '/api/profile/totp_saveCode.php', 'POST'] as const
}

export function getPostApiProfileTotpSaveCodePhpMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.profile)['totp_saveCode.php']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.profile)['totp_saveCode.php']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.api.profile)['totp_saveCode.php']['post']>[0]
      options: Parameters<(typeof client.api.profile)['totp_saveCode.php']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiProfileTotpSaveCodePhpMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.profile['totp_saveCode.php'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiProfileTotpSaveCodePhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.profile)['totp_saveCode.php']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.profile)['totp_saveCode.php']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<(typeof client.api.profile)['totp_saveCode.php']['post']>[0]
            options: Parameters<(typeof client.api.profile)['totp_saveCode.php']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiProfileTotpSaveCodePhpMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiProfileTotpSetupPhpQueryKey() {
  return ['api', '/api/profile/totp_setup.php'] as const
}

export function getApiProfileTotpSetupPhpQueryOptions(
  options: Parameters<(typeof client.api.profile)['totp_setup.php']['get']>[0],
) {
  return {
    queryKey: getApiProfileTotpSetupPhpQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.profile['totp_setup.php'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiProfileTotpSetupPhp<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.profile)['totp_setup.php']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.profile)['totp_setup.php']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.profile)['totp_setup.php']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.profile)['totp_setup.php']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiProfileTotpSetupPhpQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.profile)['totp_setup.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiProfileTotpSetupPhpQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.profile['totp_setup.php'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiProfileTotpVerifyPhpMutationKey() {
  return ['api', '/api/profile/totp_verify.php', 'POST'] as const
}

export function getPostApiProfileTotpVerifyPhpMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.profile)['totp_verify.php']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.profile)['totp_verify.php']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.profile)['totp_verify.php']['post']>[0]
      options: Parameters<(typeof client.api.profile)['totp_verify.php']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiProfileTotpVerifyPhpMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.profile['totp_verify.php'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiProfileTotpVerifyPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.profile)['totp_verify.php']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.profile)['totp_verify.php']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.profile)['totp_verify.php']['post']>[0]
            options: Parameters<(typeof client.api.profile)['totp_verify.php']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiProfileTotpVerifyPhpMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutApiProfileUpdateUserPanelPhpMutationKey() {
  return ['api', '/api/profile/updateUserPanel.php', 'PUT'] as const
}

export function getPutApiProfileUpdateUserPanelPhpMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.profile)['updateUserPanel.php']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.profile)['updateUserPanel.php']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.profile)['updateUserPanel.php']['put']>[0]
      options: Parameters<(typeof client.api.profile)['updateUserPanel.php']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiProfileUpdateUserPanelPhpMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.profile['updateUserPanel.php'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiProfileUpdateUserPanelPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.profile)['updateUserPanel.php']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.profile)['updateUserPanel.php']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.profile)['updateUserPanel.php']['put']>[0]
            options: Parameters<(typeof client.api.profile)['updateUserPanel.php']['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiProfileUpdateUserPanelPhpMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiProfileUploadPicturePhpMutationKey() {
  return ['api', '/api/profile/uploadPicture.php', 'POST'] as const
}

export function getPostApiProfileUploadPicturePhpMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.profile)['uploadPicture.php']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.profile)['uploadPicture.php']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.profile)['uploadPicture.php']['post']>[0]
      options: Parameters<(typeof client.api.profile)['uploadPicture.php']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiProfileUploadPicturePhpMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.profile['uploadPicture.php'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiProfileUploadPicturePhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.profile)['uploadPicture.php']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.profile)['uploadPicture.php']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.profile)['uploadPicture.php']['post']>[0]
            options: Parameters<(typeof client.api.profile)['uploadPicture.php']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiProfileUploadPicturePhpMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiPublicSiteConfigPhpQueryKey() {
  return ['api', '/api/public/siteConfig.php'] as const
}

export function getApiPublicSiteConfigPhpQueryOptions(
  options?: Parameters<(typeof client.api.public)['siteConfig.php']['get']>[0],
) {
  return {
    queryKey: getApiPublicSiteConfigPhpQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.public['siteConfig.php'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiPublicSiteConfigPhp<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.public)['siteConfig.php']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.public)['siteConfig.php']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.public)['siteConfig.php']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.public)['siteConfig.php']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPublicSiteConfigPhpQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.public)['siteConfig.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiPublicSiteConfigPhpQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.public['siteConfig.php'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiUploadCheckExistingPhpMutationKey() {
  return ['api', '/api/upload/checkExisting.php', 'POST'] as const
}

export function getPostApiUploadCheckExistingPhpMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.upload)['checkExisting.php']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.upload)['checkExisting.php']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.upload)['checkExisting.php']['post']>[0]
      options?: Parameters<(typeof client.api.upload)['checkExisting.php']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiUploadCheckExistingPhpMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.upload['checkExisting.php'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiUploadCheckExistingPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.upload)['checkExisting.php']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.upload)['checkExisting.php']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.upload)['checkExisting.php']['post']>[0]
            options?: Parameters<(typeof client.api.upload)['checkExisting.php']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiUploadCheckExistingPhpMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiUploadRemoveChunksPhpMutationKey() {
  return ['api', '/api/upload/removeChunks.php', 'POST'] as const
}

export function getPostApiUploadRemoveChunksPhpMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.upload)['removeChunks.php']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.upload)['removeChunks.php']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.upload)['removeChunks.php']['post']>[0]
      options?: Parameters<(typeof client.api.upload)['removeChunks.php']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiUploadRemoveChunksPhpMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.upload['removeChunks.php'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiUploadRemoveChunksPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.upload)['removeChunks.php']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.upload)['removeChunks.php']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.upload)['removeChunks.php']['post']>[0]
            options?: Parameters<(typeof client.api.upload)['removeChunks.php']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiUploadRemoveChunksPhpMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiUploadUploadPhpMutationKey() {
  return ['api', '/api/upload/upload.php', 'POST'] as const
}

export function getPostApiUploadUploadPhpMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.upload)['upload.php']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.upload)['upload.php']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.upload)['upload.php']['post']>[0]
      options?: Parameters<(typeof client.api.upload)['upload.php']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiUploadUploadPhpMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.upload['upload.php'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiUploadUploadPhp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.upload)['upload.php']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.upload)['upload.php']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.upload)['upload.php']['post']>[0]
            options?: Parameters<(typeof client.api.upload)['upload.php']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiUploadUploadPhpMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
