import {
  useQuery,
  useSuspenseQuery,
  useMutation,
  queryOptions,
  mutationOptions,
} from '@tanstack/preact-query'
import type {
  UseQueryOptions,
  UseSuspenseQueryOptions,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/preact-query'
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

export function getApiAdminAclGetGrantsPhpQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.admin.acl)['getGrants.php']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin.acl)['getGrants.php']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api.admin.acl)['getGrants.php']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.admin.acl)['getGrants.php']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAdminAclGetGrantsPhpQueryKey>
  >({
    queryKey: getApiAdminAclGetGrantsPhpQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.admin.acl['getGrants.php'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.admin.acl)['getGrants.php']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiAdminAclGetGrantsPhpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.admin.acl)['getGrants.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiAdminAclGetGrantsPhpQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiAdminAclGetGrantsPhp<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.admin.acl)['getGrants.php']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiAdminAclGetGrantsPhpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.admin.acl)['getGrants.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiAdminAclGetGrantsPhpQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
      UseMutationOptions<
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

export function getApiAdminDiskUsageSummaryPhpQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.admin)['diskUsageSummary.php']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['diskUsageSummary.php']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.admin)['diskUsageSummary.php']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.admin)['diskUsageSummary.php']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAdminDiskUsageSummaryPhpQueryKey>
  >({
    queryKey: getApiAdminDiskUsageSummaryPhpQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.admin['diskUsageSummary.php'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.admin)['diskUsageSummary.php']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiAdminDiskUsageSummaryPhpQueryKey>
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
      ...getApiAdminDiskUsageSummaryPhpQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiAdminDiskUsageSummaryPhp<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.admin)['diskUsageSummary.php']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiAdminDiskUsageSummaryPhpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.admin)['diskUsageSummary.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiAdminDiskUsageSummaryPhpQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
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

export function getApiAdminGetConfigPhpQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.admin)['getConfig.php']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['getConfig.php']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.admin)['getConfig.php']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.admin)['getConfig.php']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAdminGetConfigPhpQueryKey>
  >({
    queryKey: getApiAdminGetConfigPhpQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.admin['getConfig.php'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.admin)['getConfig.php']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiAdminGetConfigPhpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.admin)['getConfig.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiAdminGetConfigPhpQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiAdminGetConfigPhp<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.admin)['getConfig.php']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiAdminGetConfigPhpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.admin)['getConfig.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiAdminGetConfigPhpQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiAdminGetUsersPhpQueryKey() {
  return ['api', '/api/admin/getUsers.php'] as const
}

export function getApiAdminGetUsersPhpQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.admin)['getUsers.php']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['getUsers.php']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.admin)['getUsers.php']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.admin)['getUsers.php']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAdminGetUsersPhpQueryKey>
  >({
    queryKey: getApiAdminGetUsersPhpQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.admin['getUsers.php'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.admin)['getUsers.php']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiAdminGetUsersPhpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.admin)['getUsers.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiAdminGetUsersPhpQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiAdminGetUsersPhp<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.admin)['getUsers.php']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiAdminGetUsersPhpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.admin)['getUsers.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiAdminGetUsersPhpQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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

export function getApiAdminOidcDebugInfoPhpQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.admin)['oidcDebugInfo.php']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['oidcDebugInfo.php']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.admin)['oidcDebugInfo.php']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.admin)['oidcDebugInfo.php']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAdminOidcDebugInfoPhpQueryKey>
  >({
    queryKey: getApiAdminOidcDebugInfoPhpQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.admin['oidcDebugInfo.php'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.admin)['oidcDebugInfo.php']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiAdminOidcDebugInfoPhpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.admin)['oidcDebugInfo.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiAdminOidcDebugInfoPhpQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiAdminOidcDebugInfoPhp<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.admin)['oidcDebugInfo.php']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiAdminOidcDebugInfoPhpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.admin)['oidcDebugInfo.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiAdminOidcDebugInfoPhpQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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

export function getApiAdminReadMetadataPhpQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.admin)['readMetadata.php']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['readMetadata.php']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api.admin)['readMetadata.php']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.admin)['readMetadata.php']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAdminReadMetadataPhpQueryKey>
  >({
    queryKey: getApiAdminReadMetadataPhpQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.admin['readMetadata.php'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.admin)['readMetadata.php']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiAdminReadMetadataPhpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.admin)['readMetadata.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiAdminReadMetadataPhpQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiAdminReadMetadataPhp<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.admin)['readMetadata.php']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiAdminReadMetadataPhpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.admin)['readMetadata.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiAdminReadMetadataPhpQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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

export function getApiAdminVirusLogPhpQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.admin)['virusLog.php']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['virusLog.php']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.admin)['virusLog.php']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.admin)['virusLog.php']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAdminVirusLogPhpQueryKey>
  >({
    queryKey: getApiAdminVirusLogPhpQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.admin['virusLog.php'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.admin)['virusLog.php']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiAdminVirusLogPhpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.admin)['virusLog.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiAdminVirusLogPhpQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiAdminVirusLogPhp<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.admin)['virusLog.php']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiAdminVirusLogPhpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.admin)['virusLog.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiAdminVirusLogPhpQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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

export function getApiAuthCheckAuthPhpQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.auth)['checkAuth.php']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.auth)['checkAuth.php']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.auth)['checkAuth.php']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.auth)['checkAuth.php']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAuthCheckAuthPhpQueryKey>
  >({
    queryKey: getApiAuthCheckAuthPhpQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.auth['checkAuth.php'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.auth)['checkAuth.php']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiAuthCheckAuthPhpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.auth)['checkAuth.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiAuthCheckAuthPhpQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiAuthCheckAuthPhp<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.auth)['checkAuth.php']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiAuthCheckAuthPhpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.auth)['checkAuth.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiAuthCheckAuthPhpQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiAuthLoginBasicPhpQueryKey() {
  return ['api', '/api/auth/login_basic.php'] as const
}

export function getApiAuthLoginBasicPhpQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.auth)['login_basic.php']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.auth)['login_basic.php']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.auth)['login_basic.php']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.auth)['login_basic.php']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAuthLoginBasicPhpQueryKey>
  >({
    queryKey: getApiAuthLoginBasicPhpQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.auth['login_basic.php'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.auth)['login_basic.php']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiAuthLoginBasicPhpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.auth)['login_basic.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiAuthLoginBasicPhpQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiAuthLoginBasicPhp<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.auth)['login_basic.php']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiAuthLoginBasicPhpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.auth)['login_basic.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiAuthLoginBasicPhpQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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

export function getApiAuthTokenPhpQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.auth)['token.php']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.auth)['token.php']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.auth)['token.php']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.auth)['token.php']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAuthTokenPhpQueryKey>
  >({
    queryKey: getApiAuthTokenPhpQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.auth['token.php'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.auth)['token.php']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiAuthTokenPhpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.auth)['token.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiAuthTokenPhpQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiAuthTokenPhp<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.auth)['token.php']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiAuthTokenPhpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.auth)['token.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiAuthTokenPhpQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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

export function getApiFileDownloadPhpQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.file)['download.php']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.file)['download.php']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api.file)['download.php']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.file)['download.php']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiFileDownloadPhpQueryKey>
  >({
    queryKey: getApiFileDownloadPhpQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.file['download.php'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.file)['download.php']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiFileDownloadPhpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.file)['download.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiFileDownloadPhpQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiFileDownloadPhp<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.file)['download.php']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiFileDownloadPhpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.file)['download.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiFileDownloadPhpQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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

export function getApiFileDownloadZipFilePhpQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.file)['downloadZipFile.php']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.file)['downloadZipFile.php']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api.file)['downloadZipFile.php']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.file)['downloadZipFile.php']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiFileDownloadZipFilePhpQueryKey>
  >({
    queryKey: getApiFileDownloadZipFilePhpQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.file['downloadZipFile.php'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.file)['downloadZipFile.php']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiFileDownloadZipFilePhpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.file)['downloadZipFile.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiFileDownloadZipFilePhpQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiFileDownloadZipFilePhp<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.file)['downloadZipFile.php']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiFileDownloadZipFilePhpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.file)['downloadZipFile.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiFileDownloadZipFilePhpQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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

export function getApiFileGetFileListPhpQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.file)['getFileList.php']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.file)['getFileList.php']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api.file)['getFileList.php']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.file)['getFileList.php']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiFileGetFileListPhpQueryKey>
  >({
    queryKey: getApiFileGetFileListPhpQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.file['getFileList.php'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.file)['getFileList.php']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiFileGetFileListPhpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.file)['getFileList.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiFileGetFileListPhpQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiFileGetFileListPhp<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.file)['getFileList.php']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiFileGetFileListPhpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.file)['getFileList.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiFileGetFileListPhpQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiFileGetFileTagPhpQueryKey(
  options?: Parameters<(typeof client.api.file)['getFileTag.php']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/file/getFileTag.php', keyArgs] as const
}

export function getApiFileGetFileTagPhpQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.file)['getFileTag.php']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.file)['getFileTag.php']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.file)['getFileTag.php']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.file)['getFileTag.php']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiFileGetFileTagPhpQueryKey>
  >({
    queryKey: getApiFileGetFileTagPhpQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.file['getFileTag.php'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.file)['getFileTag.php']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiFileGetFileTagPhpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.file)['getFileTag.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiFileGetFileTagPhpQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiFileGetFileTagPhp<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.file)['getFileTag.php']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiFileGetFileTagPhpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.file)['getFileTag.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiFileGetFileTagPhpQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiFileGetShareLinksPhpQueryKey() {
  return ['api', '/api/file/getShareLinks.php'] as const
}

export function getApiFileGetShareLinksPhpQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.file)['getShareLinks.php']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.file)['getShareLinks.php']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.file)['getShareLinks.php']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.file)['getShareLinks.php']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiFileGetShareLinksPhpQueryKey>
  >({
    queryKey: getApiFileGetShareLinksPhpQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.file['getShareLinks.php'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.file)['getShareLinks.php']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiFileGetShareLinksPhpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.file)['getShareLinks.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiFileGetShareLinksPhpQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiFileGetShareLinksPhp<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.file)['getShareLinks.php']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiFileGetShareLinksPhpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.file)['getShareLinks.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiFileGetShareLinksPhpQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiFileGetTrashItemsPhpQueryKey() {
  return ['api', '/api/file/getTrashItems.php'] as const
}

export function getApiFileGetTrashItemsPhpQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.file)['getTrashItems.php']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.file)['getTrashItems.php']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.file)['getTrashItems.php']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.file)['getTrashItems.php']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiFileGetTrashItemsPhpQueryKey>
  >({
    queryKey: getApiFileGetTrashItemsPhpQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.file['getTrashItems.php'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.file)['getTrashItems.php']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiFileGetTrashItemsPhpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.file)['getTrashItems.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiFileGetTrashItemsPhpQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiFileGetTrashItemsPhp<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.file)['getTrashItems.php']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiFileGetTrashItemsPhpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.file)['getTrashItems.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiFileGetTrashItemsPhpQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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

export function getApiFileSharePhpQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.file)['share.php']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.file)['share.php']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api.file)['share.php']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.file)['share.php']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiFileSharePhpQueryKey>
  >({
    queryKey: getApiFileSharePhpQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.file['share.php'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.file)['share.php']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiFileSharePhpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.file)['share.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiFileSharePhpQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiFileSharePhp<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.file)['share.php']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiFileSharePhpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.file)['share.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiFileSharePhpQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiFileSnippetPhpQueryKey(
  options: Parameters<(typeof client.api.file)['snippet.php']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/file/snippet.php', keyArgs] as const
}

export function getApiFileSnippetPhpQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.file)['snippet.php']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.file)['snippet.php']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api.file)['snippet.php']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.file)['snippet.php']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiFileSnippetPhpQueryKey>
  >({
    queryKey: getApiFileSnippetPhpQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.file['snippet.php'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.file)['snippet.php']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiFileSnippetPhpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.file)['snippet.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiFileSnippetPhpQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiFileSnippetPhp<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.file)['snippet.php']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiFileSnippetPhpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.file)['snippet.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiFileSnippetPhpQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiFileThumbnailPhpQueryKey(
  options: Parameters<(typeof client.api.file)['thumbnail.php']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/file/thumbnail.php', keyArgs] as const
}

export function getApiFileThumbnailPhpQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.file)['thumbnail.php']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.file)['thumbnail.php']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api.file)['thumbnail.php']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.file)['thumbnail.php']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiFileThumbnailPhpQueryKey>
  >({
    queryKey: getApiFileThumbnailPhpQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.file['thumbnail.php'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.file)['thumbnail.php']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiFileThumbnailPhpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.file)['thumbnail.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiFileThumbnailPhpQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiFileThumbnailPhp<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.file)['thumbnail.php']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiFileThumbnailPhpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.file)['thumbnail.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiFileThumbnailPhpQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiFileZipStatusPhpQueryKey(
  options: Parameters<(typeof client.api.file)['zipStatus.php']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/file/zipStatus.php', keyArgs] as const
}

export function getApiFileZipStatusPhpQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.file)['zipStatus.php']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.file)['zipStatus.php']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api.file)['zipStatus.php']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.file)['zipStatus.php']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiFileZipStatusPhpQueryKey>
  >({
    queryKey: getApiFileZipStatusPhpQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.file['zipStatus.php'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.file)['zipStatus.php']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiFileZipStatusPhpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.file)['zipStatus.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiFileZipStatusPhpQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiFileZipStatusPhp<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.file)['zipStatus.php']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiFileZipStatusPhpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.file)['zipStatus.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiFileZipStatusPhpQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiFolderCapabilitiesPhpQueryKey(
  options?: Parameters<(typeof client.api.folder)['capabilities.php']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/folder/capabilities.php', keyArgs] as const
}

export function getApiFolderCapabilitiesPhpQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.folder)['capabilities.php']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.folder)['capabilities.php']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.folder)['capabilities.php']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.folder)['capabilities.php']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiFolderCapabilitiesPhpQueryKey>
  >({
    queryKey: getApiFolderCapabilitiesPhpQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.folder['capabilities.php'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.folder)['capabilities.php']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiFolderCapabilitiesPhpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.folder)['capabilities.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiFolderCapabilitiesPhpQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiFolderCapabilitiesPhp<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.folder)['capabilities.php']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiFolderCapabilitiesPhpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.folder)['capabilities.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiFolderCapabilitiesPhpQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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

export function getApiFolderDownloadSharedFilePhpQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.folder)['downloadSharedFile.php']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.folder)['downloadSharedFile.php']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api.folder)['downloadSharedFile.php']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.folder)['downloadSharedFile.php']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiFolderDownloadSharedFilePhpQueryKey>
  >({
    queryKey: getApiFolderDownloadSharedFilePhpQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.folder['downloadSharedFile.php'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.folder)['downloadSharedFile.php']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiFolderDownloadSharedFilePhpQueryKey>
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
      ...getApiFolderDownloadSharedFilePhpQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiFolderDownloadSharedFilePhp<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.folder)['downloadSharedFile.php']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiFolderDownloadSharedFilePhpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.folder)['downloadSharedFile.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiFolderDownloadSharedFilePhpQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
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

export function getApiFolderDownloadSharedFolderPhpQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.folder)['downloadSharedFolder.php']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.folder)['downloadSharedFolder.php']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api.folder)['downloadSharedFolder.php']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.folder)['downloadSharedFolder.php']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiFolderDownloadSharedFolderPhpQueryKey>
  >({
    queryKey: getApiFolderDownloadSharedFolderPhpQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.folder['downloadSharedFolder.php'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.folder)['downloadSharedFolder.php']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiFolderDownloadSharedFolderPhpQueryKey>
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
      ...getApiFolderDownloadSharedFolderPhpQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiFolderDownloadSharedFolderPhp<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.folder)['downloadSharedFolder.php']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiFolderDownloadSharedFolderPhpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.folder)['downloadSharedFolder.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiFolderDownloadSharedFolderPhpQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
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

export function getApiFolderEncryptionJobStatusPhpQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.folder)['encryptionJobStatus.php']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.folder)['encryptionJobStatus.php']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api.folder)['encryptionJobStatus.php']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.folder)['encryptionJobStatus.php']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiFolderEncryptionJobStatusPhpQueryKey>
  >({
    queryKey: getApiFolderEncryptionJobStatusPhpQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.folder['encryptionJobStatus.php'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.folder)['encryptionJobStatus.php']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiFolderEncryptionJobStatusPhpQueryKey>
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
      ...getApiFolderEncryptionJobStatusPhpQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiFolderEncryptionJobStatusPhp<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.folder)['encryptionJobStatus.php']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiFolderEncryptionJobStatusPhpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.folder)['encryptionJobStatus.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiFolderEncryptionJobStatusPhpQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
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

export function getApiFolderEncryptionPlanPhpQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.folder)['encryptionPlan.php']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.folder)['encryptionPlan.php']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.folder)['encryptionPlan.php']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.folder)['encryptionPlan.php']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiFolderEncryptionPlanPhpQueryKey>
  >({
    queryKey: getApiFolderEncryptionPlanPhpQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.folder['encryptionPlan.php'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.folder)['encryptionPlan.php']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiFolderEncryptionPlanPhpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.folder)['encryptionPlan.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiFolderEncryptionPlanPhpQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiFolderEncryptionPlanPhp<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.folder)['encryptionPlan.php']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiFolderEncryptionPlanPhpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.folder)['encryptionPlan.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiFolderEncryptionPlanPhpQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiFolderGetFolderColorsPhpQueryKey() {
  return ['api', '/api/folder/getFolderColors.php'] as const
}

export function getApiFolderGetFolderColorsPhpQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.folder)['getFolderColors.php']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.folder)['getFolderColors.php']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.folder)['getFolderColors.php']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.folder)['getFolderColors.php']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiFolderGetFolderColorsPhpQueryKey>
  >({
    queryKey: getApiFolderGetFolderColorsPhpQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.folder['getFolderColors.php'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.folder)['getFolderColors.php']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiFolderGetFolderColorsPhpQueryKey>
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
      ...getApiFolderGetFolderColorsPhpQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiFolderGetFolderColorsPhp<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.folder)['getFolderColors.php']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiFolderGetFolderColorsPhpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.folder)['getFolderColors.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiFolderGetFolderColorsPhpQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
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

export function getApiFolderGetFolderEncryptionPhpQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.folder)['getFolderEncryption.php']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.folder)['getFolderEncryption.php']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.folder)['getFolderEncryption.php']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.folder)['getFolderEncryption.php']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiFolderGetFolderEncryptionPhpQueryKey>
  >({
    queryKey: getApiFolderGetFolderEncryptionPhpQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.folder['getFolderEncryption.php'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.folder)['getFolderEncryption.php']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiFolderGetFolderEncryptionPhpQueryKey>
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
      ...getApiFolderGetFolderEncryptionPhpQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiFolderGetFolderEncryptionPhp<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.folder)['getFolderEncryption.php']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiFolderGetFolderEncryptionPhpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.folder)['getFolderEncryption.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiFolderGetFolderEncryptionPhpQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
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

export function getApiFolderGetFolderListPhpQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.folder)['getFolderList.php']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.folder)['getFolderList.php']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.folder)['getFolderList.php']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.folder)['getFolderList.php']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiFolderGetFolderListPhpQueryKey>
  >({
    queryKey: getApiFolderGetFolderListPhpQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.folder['getFolderList.php'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.folder)['getFolderList.php']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiFolderGetFolderListPhpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.folder)['getFolderList.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiFolderGetFolderListPhpQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiFolderGetFolderListPhp<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.folder)['getFolderList.php']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiFolderGetFolderListPhpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.folder)['getFolderList.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiFolderGetFolderListPhpQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiFolderGetShareFolderLinksPhpQueryKey() {
  return ['api', '/api/folder/getShareFolderLinks.php'] as const
}

export function getApiFolderGetShareFolderLinksPhpQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.folder)['getShareFolderLinks.php']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.folder)['getShareFolderLinks.php']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.folder)['getShareFolderLinks.php']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.folder)['getShareFolderLinks.php']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiFolderGetShareFolderLinksPhpQueryKey>
  >({
    queryKey: getApiFolderGetShareFolderLinksPhpQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.folder['getShareFolderLinks.php'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.folder)['getShareFolderLinks.php']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiFolderGetShareFolderLinksPhpQueryKey>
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
      ...getApiFolderGetShareFolderLinksPhpQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiFolderGetShareFolderLinksPhp<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.folder)['getShareFolderLinks.php']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiFolderGetShareFolderLinksPhpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.folder)['getShareFolderLinks.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiFolderGetShareFolderLinksPhpQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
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

export function getApiFolderIsEmptyPhpQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.folder)['isEmpty.php']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.folder)['isEmpty.php']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.folder)['isEmpty.php']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.folder)['isEmpty.php']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiFolderIsEmptyPhpQueryKey>
  >({
    queryKey: getApiFolderIsEmptyPhpQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.folder['isEmpty.php'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.folder)['isEmpty.php']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiFolderIsEmptyPhpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.folder)['isEmpty.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiFolderIsEmptyPhpQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiFolderIsEmptyPhp<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.folder)['isEmpty.php']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiFolderIsEmptyPhpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.folder)['isEmpty.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiFolderIsEmptyPhpQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiFolderListChildrenPhpQueryKey(
  options?: Parameters<(typeof client.api.folder)['listChildren.php']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/folder/listChildren.php', keyArgs] as const
}

export function getApiFolderListChildrenPhpQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.folder)['listChildren.php']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.folder)['listChildren.php']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.folder)['listChildren.php']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.folder)['listChildren.php']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiFolderListChildrenPhpQueryKey>
  >({
    queryKey: getApiFolderListChildrenPhpQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.folder['listChildren.php'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.folder)['listChildren.php']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiFolderListChildrenPhpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.folder)['listChildren.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiFolderListChildrenPhpQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiFolderListChildrenPhp<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.folder)['listChildren.php']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiFolderListChildrenPhpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.folder)['listChildren.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiFolderListChildrenPhpQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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

export function getApiFolderShareFolderPhpQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.folder)['shareFolder.php']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.folder)['shareFolder.php']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api.folder)['shareFolder.php']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.folder)['shareFolder.php']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiFolderShareFolderPhpQueryKey>
  >({
    queryKey: getApiFolderShareFolderPhpQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.folder['shareFolder.php'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.folder)['shareFolder.php']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiFolderShareFolderPhpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.folder)['shareFolder.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiFolderShareFolderPhpQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiFolderShareFolderPhp<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.folder)['shareFolder.php']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiFolderShareFolderPhpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.folder)['shareFolder.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiFolderShareFolderPhpQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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

export function getApiMediaGetProgressPhpQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.media)['getProgress.php']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.media)['getProgress.php']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api.media)['getProgress.php']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.media)['getProgress.php']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiMediaGetProgressPhpQueryKey>
  >({
    queryKey: getApiMediaGetProgressPhpQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.media['getProgress.php'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.media)['getProgress.php']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiMediaGetProgressPhpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.media)['getProgress.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiMediaGetProgressPhpQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiMediaGetProgressPhp<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.media)['getProgress.php']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiMediaGetProgressPhpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.media)['getProgress.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiMediaGetProgressPhpQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiMediaGetViewedMapPhpQueryKey(
  options?: Parameters<(typeof client.api.media)['getViewedMap.php']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/media/getViewedMap.php', keyArgs] as const
}

export function getApiMediaGetViewedMapPhpQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.media)['getViewedMap.php']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.media)['getViewedMap.php']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.media)['getViewedMap.php']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.media)['getViewedMap.php']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiMediaGetViewedMapPhpQueryKey>
  >({
    queryKey: getApiMediaGetViewedMapPhpQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.media['getViewedMap.php'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.media)['getViewedMap.php']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiMediaGetViewedMapPhpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.media)['getViewedMap.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiMediaGetViewedMapPhpQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiMediaGetViewedMapPhp<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.media)['getViewedMap.php']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiMediaGetViewedMapPhpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.media)['getViewedMap.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiMediaGetViewedMapPhpQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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

export function getApiOnlyofficeConfigPhpQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.onlyoffice)['config.php']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.onlyoffice)['config.php']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.onlyoffice)['config.php']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.onlyoffice)['config.php']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiOnlyofficeConfigPhpQueryKey>
  >({
    queryKey: getApiOnlyofficeConfigPhpQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.onlyoffice['config.php'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.onlyoffice)['config.php']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiOnlyofficeConfigPhpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.onlyoffice)['config.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiOnlyofficeConfigPhpQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiOnlyofficeConfigPhp<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.onlyoffice)['config.php']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiOnlyofficeConfigPhpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.onlyoffice)['config.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiOnlyofficeConfigPhpQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiOnlyofficeSignedDownloadPhpQueryKey(
  options: Parameters<(typeof client.api.onlyoffice)['signed-download.php']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/onlyoffice/signed-download.php', keyArgs] as const
}

export function getApiOnlyofficeSignedDownloadPhpQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.onlyoffice)['signed-download.php']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.onlyoffice)['signed-download.php']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api.onlyoffice)['signed-download.php']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.onlyoffice)['signed-download.php']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiOnlyofficeSignedDownloadPhpQueryKey>
  >({
    queryKey: getApiOnlyofficeSignedDownloadPhpQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.onlyoffice['signed-download.php'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.onlyoffice)['signed-download.php']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiOnlyofficeSignedDownloadPhpQueryKey>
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
      ...getApiOnlyofficeSignedDownloadPhpQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiOnlyofficeSignedDownloadPhp<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.onlyoffice)['signed-download.php']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiOnlyofficeSignedDownloadPhpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.onlyoffice)['signed-download.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiOnlyofficeSignedDownloadPhpQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiOnlyofficeStatusPhpQueryKey() {
  return ['api', '/api/onlyoffice/status.php'] as const
}

export function getApiOnlyofficeStatusPhpQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.onlyoffice)['status.php']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.onlyoffice)['status.php']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.onlyoffice)['status.php']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.onlyoffice)['status.php']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiOnlyofficeStatusPhpQueryKey>
  >({
    queryKey: getApiOnlyofficeStatusPhpQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.onlyoffice['status.php'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.onlyoffice)['status.php']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiOnlyofficeStatusPhpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.onlyoffice)['status.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiOnlyofficeStatusPhpQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiOnlyofficeStatusPhp<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.onlyoffice)['status.php']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiOnlyofficeStatusPhpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.onlyoffice)['status.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiOnlyofficeStatusPhpQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiProAuditExportCsvPhpQueryKey(
  options?: Parameters<(typeof client.api.pro.audit)['exportCsv.php']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/pro/audit/exportCsv.php', keyArgs] as const
}

export function getApiProAuditExportCsvPhpQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.pro.audit)['exportCsv.php']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.pro.audit)['exportCsv.php']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.pro.audit)['exportCsv.php']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.pro.audit)['exportCsv.php']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiProAuditExportCsvPhpQueryKey>
  >({
    queryKey: getApiProAuditExportCsvPhpQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.pro.audit['exportCsv.php'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.pro.audit)['exportCsv.php']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiProAuditExportCsvPhpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.pro.audit)['exportCsv.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiProAuditExportCsvPhpQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiProAuditExportCsvPhp<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.pro.audit)['exportCsv.php']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiProAuditExportCsvPhpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.pro.audit)['exportCsv.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiProAuditExportCsvPhpQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiProAuditListPhpQueryKey(
  options?: Parameters<(typeof client.api.pro.audit)['list.php']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/pro/audit/list.php', keyArgs] as const
}

export function getApiProAuditListPhpQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.pro.audit)['list.php']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.pro.audit)['list.php']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.pro.audit)['list.php']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.pro.audit)['list.php']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiProAuditListPhpQueryKey>
  >({
    queryKey: getApiProAuditListPhpQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.pro.audit['list.php'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.pro.audit)['list.php']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiProAuditListPhpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.pro.audit)['list.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiProAuditListPhpQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiProAuditListPhp<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.pro.audit)['list.php']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiProAuditListPhpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.pro.audit)['list.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiProAuditListPhpQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiProDiskUsageChildrenPhpQueryKey(
  options?: Parameters<(typeof client.api.pro)['diskUsageChildren.php']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/pro/diskUsageChildren.php', keyArgs] as const
}

export function getApiProDiskUsageChildrenPhpQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.pro)['diskUsageChildren.php']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.pro)['diskUsageChildren.php']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.pro)['diskUsageChildren.php']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.pro)['diskUsageChildren.php']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiProDiskUsageChildrenPhpQueryKey>
  >({
    queryKey: getApiProDiskUsageChildrenPhpQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.pro['diskUsageChildren.php'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.pro)['diskUsageChildren.php']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiProDiskUsageChildrenPhpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.pro)['diskUsageChildren.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiProDiskUsageChildrenPhpQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiProDiskUsageChildrenPhp<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.pro)['diskUsageChildren.php']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiProDiskUsageChildrenPhpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.pro)['diskUsageChildren.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiProDiskUsageChildrenPhpQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.pro)['diskUsageDeleteFilePermanent.php']['post']>>,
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
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.api.pro)['diskUsageDeleteFolderRecursive.php']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.pro)['diskUsageDeleteFolderRecursive.php']['post']>[0]
          options: Parameters<
            (typeof client.api.pro)['diskUsageDeleteFolderRecursive.php']['post']
          >[1]
        },
        TOnMutateResult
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

export function getApiProDiskUsageTopFilesPhpQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.pro)['diskUsageTopFiles.php']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.pro)['diskUsageTopFiles.php']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.pro)['diskUsageTopFiles.php']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.pro)['diskUsageTopFiles.php']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiProDiskUsageTopFilesPhpQueryKey>
  >({
    queryKey: getApiProDiskUsageTopFilesPhpQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.pro['diskUsageTopFiles.php'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.pro)['diskUsageTopFiles.php']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiProDiskUsageTopFilesPhpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.pro)['diskUsageTopFiles.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiProDiskUsageTopFilesPhpQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiProDiskUsageTopFilesPhp<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.pro)['diskUsageTopFiles.php']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiProDiskUsageTopFilesPhpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.pro)['diskUsageTopFiles.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiProDiskUsageTopFilesPhpQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiProGroupsListPhpQueryKey() {
  return ['api', '/api/pro/groups/list.php'] as const
}

export function getApiProGroupsListPhpQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.pro.groups)['list.php']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.pro.groups)['list.php']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.pro.groups)['list.php']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.pro.groups)['list.php']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiProGroupsListPhpQueryKey>
  >({
    queryKey: getApiProGroupsListPhpQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.pro.groups['list.php'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.pro.groups)['list.php']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiProGroupsListPhpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.pro.groups)['list.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiProGroupsListPhpQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiProGroupsListPhp<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.pro.groups)['list.php']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiProGroupsListPhpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.pro.groups)['list.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiProGroupsListPhpQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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

export function getApiProPortalsGetPhpQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.pro.portals)['get.php']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.pro.portals)['get.php']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api.pro.portals)['get.php']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.pro.portals)['get.php']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiProPortalsGetPhpQueryKey>
  >({
    queryKey: getApiProPortalsGetPhpQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.pro.portals['get.php'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.pro.portals)['get.php']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiProPortalsGetPhpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.pro.portals)['get.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiProPortalsGetPhpQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiProPortalsGetPhp<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.pro.portals)['get.php']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiProPortalsGetPhpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.pro.portals)['get.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiProPortalsGetPhpQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiProPortalsListPhpQueryKey() {
  return ['api', '/api/pro/portals/list.php'] as const
}

export function getApiProPortalsListPhpQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.pro.portals)['list.php']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.pro.portals)['list.php']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.pro.portals)['list.php']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.pro.portals)['list.php']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiProPortalsListPhpQueryKey>
  >({
    queryKey: getApiProPortalsListPhpQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.pro.portals['list.php'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.pro.portals)['list.php']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiProPortalsListPhpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.pro.portals)['list.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiProPortalsListPhpQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiProPortalsListPhp<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.pro.portals)['list.php']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiProPortalsListPhpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.pro.portals)['list.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiProPortalsListPhpQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiProPortalsPublicMetaPhpQueryKey(
  options: Parameters<(typeof client.api.pro.portals)['publicMeta.php']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/pro/portals/publicMeta.php', keyArgs] as const
}

export function getApiProPortalsPublicMetaPhpQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.pro.portals)['publicMeta.php']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.pro.portals)['publicMeta.php']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api.pro.portals)['publicMeta.php']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.pro.portals)['publicMeta.php']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiProPortalsPublicMetaPhpQueryKey>
  >({
    queryKey: getApiProPortalsPublicMetaPhpQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.pro.portals['publicMeta.php'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.pro.portals)['publicMeta.php']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiProPortalsPublicMetaPhpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.pro.portals)['publicMeta.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiProPortalsPublicMetaPhpQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiProPortalsPublicMetaPhp<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.pro.portals)['publicMeta.php']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiProPortalsPublicMetaPhpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.pro.portals)['publicMeta.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiProPortalsPublicMetaPhpQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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

export function getApiProPortalsSubmissionsPhpQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.pro.portals)['submissions.php']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.pro.portals)['submissions.php']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api.pro.portals)['submissions.php']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.pro.portals)['submissions.php']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiProPortalsSubmissionsPhpQueryKey>
  >({
    queryKey: getApiProPortalsSubmissionsPhpQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.pro.portals['submissions.php'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.pro.portals)['submissions.php']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiProPortalsSubmissionsPhpQueryKey>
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
      ...getApiProPortalsSubmissionsPhpQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiProPortalsSubmissionsPhp<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.pro.portals)['submissions.php']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiProPortalsSubmissionsPhpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.pro.portals)['submissions.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiProPortalsSubmissionsPhpQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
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

export function getApiProSearchQueryPhpQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.pro.search)['query.php']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.pro.search)['query.php']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.pro.search)['query.php']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.pro.search)['query.php']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiProSearchQueryPhpQueryKey>
  >({
    queryKey: getApiProSearchQueryPhpQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.pro.search['query.php'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.pro.search)['query.php']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiProSearchQueryPhpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.pro.search)['query.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiProSearchQueryPhpQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiProSearchQueryPhp<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.pro.search)['query.php']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiProSearchQueryPhpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.pro.search)['query.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiProSearchQueryPhpQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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

export function getApiProfileGetCurrentUserPhpQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.profile)['getCurrentUser.php']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.profile)['getCurrentUser.php']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.profile)['getCurrentUser.php']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.profile)['getCurrentUser.php']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiProfileGetCurrentUserPhpQueryKey>
  >({
    queryKey: getApiProfileGetCurrentUserPhpQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.profile['getCurrentUser.php'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.profile)['getCurrentUser.php']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiProfileGetCurrentUserPhpQueryKey>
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
      ...getApiProfileGetCurrentUserPhpQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiProfileGetCurrentUserPhp<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.profile)['getCurrentUser.php']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiProfileGetCurrentUserPhpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.profile)['getCurrentUser.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiProfileGetCurrentUserPhpQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiProfileGetUserPermissionsPhpQueryKey() {
  return ['api', '/api/profile/getUserPermissions.php'] as const
}

export function getApiProfileGetUserPermissionsPhpQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.profile)['getUserPermissions.php']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.profile)['getUserPermissions.php']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.profile)['getUserPermissions.php']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.profile)['getUserPermissions.php']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiProfileGetUserPermissionsPhpQueryKey>
  >({
    queryKey: getApiProfileGetUserPermissionsPhpQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.profile['getUserPermissions.php'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.profile)['getUserPermissions.php']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiProfileGetUserPermissionsPhpQueryKey>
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
      ...getApiProfileGetUserPermissionsPhpQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiProfileGetUserPermissionsPhp<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.profile)['getUserPermissions.php']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiProfileGetUserPermissionsPhpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.profile)['getUserPermissions.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiProfileGetUserPermissionsPhpQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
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

export function getApiProfileTotpSetupPhpQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.profile)['totp_setup.php']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.profile)['totp_setup.php']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api.profile)['totp_setup.php']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.profile)['totp_setup.php']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiProfileTotpSetupPhpQueryKey>
  >({
    queryKey: getApiProfileTotpSetupPhpQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.profile['totp_setup.php'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.profile)['totp_setup.php']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiProfileTotpSetupPhpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.profile)['totp_setup.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiProfileTotpSetupPhpQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiProfileTotpSetupPhp<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.profile)['totp_setup.php']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiProfileTotpSetupPhpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.profile)['totp_setup.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiProfileTotpSetupPhpQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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

export function getApiPublicSiteConfigPhpQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.public)['siteConfig.php']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.public)['siteConfig.php']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.public)['siteConfig.php']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.public)['siteConfig.php']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiPublicSiteConfigPhpQueryKey>
  >({
    queryKey: getApiPublicSiteConfigPhpQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.public['siteConfig.php'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.public)['siteConfig.php']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPublicSiteConfigPhpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.public)['siteConfig.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiPublicSiteConfigPhpQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiPublicSiteConfigPhp<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.public)['siteConfig.php']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPublicSiteConfigPhpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.public)['siteConfig.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiPublicSiteConfigPhpQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
