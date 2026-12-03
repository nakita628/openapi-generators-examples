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

export function getAccountSettingsKey() {
  return ['account-settings'] as const
}

export function getAuditKey() {
  return ['audit'] as const
}

export function getBackupKey() {
  return ['backup'] as const
}

export function getBackupJobsKey() {
  return ['backup-jobs'] as const
}

export function getBackupVaultsKey() {
  return ['backup-vaults'] as const
}

export function getCopyJobsKey() {
  return ['copy-jobs'] as const
}

export function getGlobalSettingsKey() {
  return ['global-settings'] as const
}

export function getLegalHoldsKey() {
  return ['legal-holds'] as const
}

export function getResourcesKey() {
  return ['resources'] as const
}

export function getRestoreJobsKey() {
  return ['restore-jobs'] as const
}

export function getSupportedResourceTypesKey() {
  return ['supported-resource-types'] as const
}

export function getTagsKey() {
  return ['tags'] as const
}

export function getUntagKey() {
  return ['untag'] as const
}

export function getBackupPlansIndexQueryKey(
  options?: Parameters<typeof client.backup.plans.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['backup', '/backup/plans/', keyArgs] as const
}

export function getBackupPlansIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.backup.plans.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.backup.plans.get>>['error'], null>,
>(options?: Parameters<typeof client.backup.plans.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.backup.plans.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBackupPlansIndexQueryKey>
  >({
    queryKey: getBackupPlansIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.backup.plans.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useBackupPlansIndex<
  TData = Extract<Awaited<ReturnType<typeof client.backup.plans.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.backup.plans.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.backup.plans.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBackupPlansIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.backup.plans.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getBackupPlansIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBackupPlansIndex<
  TData = Extract<Awaited<ReturnType<typeof client.backup.plans.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.backup.plans.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.backup.plans.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBackupPlansIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.backup.plans.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getBackupPlansIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutBackupPlansIndexMutationKey() {
  return ['backup', '/backup/plans/', 'PUT'] as const
}

export function getPutBackupPlansIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.backup.plans.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.backup.plans.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.backup.plans.put>[0]
      options?: Parameters<typeof client.backup.plans.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutBackupPlansIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.backup.plans.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutBackupPlansIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.backup.plans.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.backup.plans.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.backup.plans.put>[0]
          options?: Parameters<typeof client.backup.plans.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutBackupPlansIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getBackupPlansBackupPlanIdSelectionsIndexQueryKey(
  params: Parameters<typeof client.backup.plans>[0],
  options?: Parameters<ReturnType<typeof client.backup.plans>['selections']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['backup', '/backup/plans/{backupPlanId}/selections/', params, keyArgs] as const
}

export function getBackupPlansBackupPlanIdSelectionsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.backup.plans>['selections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.backup.plans>['selections']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.backup.plans>[0],
  options?: Parameters<ReturnType<typeof client.backup.plans>['selections']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.backup.plans>['selections']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBackupPlansBackupPlanIdSelectionsIndexQueryKey>
  >({
    queryKey: getBackupPlansBackupPlanIdSelectionsIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.backup
        .plans(params)
        .selections.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBackupPlansBackupPlanIdSelectionsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.backup.plans>['selections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.backup.plans>['selections']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.backup.plans>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.backup.plans>['selections']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBackupPlansBackupPlanIdSelectionsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.backup.plans>['selections']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBackupPlansBackupPlanIdSelectionsIndexQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBackupPlansBackupPlanIdSelectionsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.backup.plans>['selections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.backup.plans>['selections']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.backup.plans>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.backup.plans>['selections']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBackupPlansBackupPlanIdSelectionsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.backup.plans>['selections']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBackupPlansBackupPlanIdSelectionsIndexQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutBackupPlansBackupPlanIdSelectionsIndexMutationKey() {
  return ['backup', '/backup/plans/{backupPlanId}/selections/', 'PUT'] as const
}

export function getPutBackupPlansBackupPlanIdSelectionsIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.backup.plans>['selections']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.backup.plans>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.backup.plans>['selections']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.backup.plans>['selections']['put']>[0]
      options?: Parameters<ReturnType<typeof client.backup.plans>['selections']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutBackupPlansBackupPlanIdSelectionsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.backup.plans(params).selections.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutBackupPlansBackupPlanIdSelectionsIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.backup.plans>['selections']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.backup.plans>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.backup.plans>['selections']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.backup.plans>['selections']['put']>[0]
          options?: Parameters<ReturnType<typeof client.backup.plans>['selections']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutBackupPlansBackupPlanIdSelectionsIndexMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getBackupVaultsBackupVaultNameQueryKey(
  params: Parameters<(typeof client)['backup-vaults']>[0],
) {
  return ['backup-vaults', '/backup-vaults/{backupVaultName}', params] as const
}

export function getBackupVaultsBackupVaultNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['backup-vaults']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['backup-vaults']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['backup-vaults']>[0],
  options?: Parameters<ReturnType<(typeof client)['backup-vaults']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['backup-vaults']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBackupVaultsBackupVaultNameQueryKey>
  >({
    queryKey: getBackupVaultsBackupVaultNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['backup-vaults'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useBackupVaultsBackupVaultName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['backup-vaults']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['backup-vaults']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['backup-vaults']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['backup-vaults']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBackupVaultsBackupVaultNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['backup-vaults']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBackupVaultsBackupVaultNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBackupVaultsBackupVaultName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['backup-vaults']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['backup-vaults']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['backup-vaults']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['backup-vaults']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBackupVaultsBackupVaultNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['backup-vaults']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBackupVaultsBackupVaultNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutBackupVaultsBackupVaultNameMutationKey() {
  return ['backup-vaults', '/backup-vaults/{backupVaultName}', 'PUT'] as const
}

export function getPutBackupVaultsBackupVaultNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['backup-vaults']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['backup-vaults']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['backup-vaults']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['backup-vaults']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['backup-vaults']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutBackupVaultsBackupVaultNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['backup-vaults'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutBackupVaultsBackupVaultName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['backup-vaults']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['backup-vaults']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['backup-vaults']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['backup-vaults']>['put']>[0]
          options?: Parameters<ReturnType<(typeof client)['backup-vaults']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutBackupVaultsBackupVaultNameMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteBackupVaultsBackupVaultNameMutationKey() {
  return ['backup-vaults', '/backup-vaults/{backupVaultName}', 'DELETE'] as const
}

export function getDeleteBackupVaultsBackupVaultNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['backup-vaults']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['backup-vaults']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['backup-vaults']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['backup-vaults']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['backup-vaults']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteBackupVaultsBackupVaultNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['backup-vaults'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteBackupVaultsBackupVaultName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['backup-vaults']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['backup-vaults']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['backup-vaults']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['backup-vaults']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client)['backup-vaults']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteBackupVaultsBackupVaultNameMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAuditFrameworksQueryKey(
  options?: Parameters<typeof client.audit.frameworks.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['audit', '/audit/frameworks', keyArgs] as const
}

export function getAuditFrameworksQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.audit.frameworks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.audit.frameworks.get>>['error'], null>,
>(options?: Parameters<typeof client.audit.frameworks.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.audit.frameworks.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAuditFrameworksQueryKey>
  >({
    queryKey: getAuditFrameworksQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.audit.frameworks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAuditFrameworks<
  TData = Extract<Awaited<ReturnType<typeof client.audit.frameworks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.audit.frameworks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.audit.frameworks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAuditFrameworksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.audit.frameworks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAuditFrameworksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAuditFrameworks<
  TData = Extract<Awaited<ReturnType<typeof client.audit.frameworks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.audit.frameworks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.audit.frameworks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAuditFrameworksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.audit.frameworks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAuditFrameworksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostAuditFrameworksMutationKey() {
  return ['audit', '/audit/frameworks', 'POST'] as const
}

export function getPostAuditFrameworksMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.audit.frameworks.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.audit.frameworks.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.audit.frameworks.post>[0]
      options?: Parameters<typeof client.audit.frameworks.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuditFrameworksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.audit.frameworks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAuditFrameworks<
  TError = Exclude<Awaited<ReturnType<typeof client.audit.frameworks.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.audit.frameworks.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.audit.frameworks.post>[0]
          options?: Parameters<typeof client.audit.frameworks.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAuditFrameworksMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getLegalHoldsIndexQueryKey(
  options?: Parameters<(typeof client)['legal-holds']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['legal-holds', '/legal-holds/', keyArgs] as const
}

export function getLegalHoldsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['legal-holds']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['legal-holds']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['legal-holds']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['legal-holds']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLegalHoldsIndexQueryKey>
  >({
    queryKey: getLegalHoldsIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['legal-holds'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useLegalHoldsIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['legal-holds']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['legal-holds']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['legal-holds']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLegalHoldsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['legal-holds']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getLegalHoldsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseLegalHoldsIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['legal-holds']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['legal-holds']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['legal-holds']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLegalHoldsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['legal-holds']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getLegalHoldsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostLegalHoldsIndexMutationKey() {
  return ['legal-holds', '/legal-holds/', 'POST'] as const
}

export function getPostLegalHoldsIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['legal-holds']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['legal-holds']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['legal-holds']['post']>[0]
      options?: Parameters<(typeof client)['legal-holds']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLegalHoldsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['legal-holds'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostLegalHoldsIndex<
  TError = Exclude<Awaited<ReturnType<(typeof client)['legal-holds']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['legal-holds']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['legal-holds']['post']>[0]
          options?: Parameters<(typeof client)['legal-holds']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostLegalHoldsIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAuditReportPlansQueryKey(
  options?: Parameters<(typeof client.audit)['report-plans']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['audit', '/audit/report-plans', keyArgs] as const
}

export function getAuditReportPlansQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.audit)['report-plans']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.audit)['report-plans']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.audit)['report-plans']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.audit)['report-plans']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAuditReportPlansQueryKey>
  >({
    queryKey: getAuditReportPlansQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.audit['report-plans'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAuditReportPlans<
  TData = Extract<
    Awaited<ReturnType<(typeof client.audit)['report-plans']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.audit)['report-plans']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.audit)['report-plans']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAuditReportPlansQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.audit)['report-plans']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAuditReportPlansQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAuditReportPlans<
  TData = Extract<
    Awaited<ReturnType<(typeof client.audit)['report-plans']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.audit)['report-plans']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.audit)['report-plans']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAuditReportPlansQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.audit)['report-plans']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAuditReportPlansQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostAuditReportPlansMutationKey() {
  return ['audit', '/audit/report-plans', 'POST'] as const
}

export function getPostAuditReportPlansMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.audit)['report-plans']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.audit)['report-plans']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.audit)['report-plans']['post']>[0]
      options?: Parameters<(typeof client.audit)['report-plans']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuditReportPlansMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.audit['report-plans'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAuditReportPlans<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.audit)['report-plans']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.audit)['report-plans']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.audit)['report-plans']['post']>[0]
          options?: Parameters<(typeof client.audit)['report-plans']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAuditReportPlansMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostBackupPlansBackupPlanIdMutationKey() {
  return ['backup', '/backup/plans/{backupPlanId}', 'POST'] as const
}

export function getPostBackupPlansBackupPlanIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.backup.plans>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.backup.plans>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.backup.plans>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.backup.plans>['post']>[0]
      options?: Parameters<ReturnType<typeof client.backup.plans>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBackupPlansBackupPlanIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.backup.plans(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBackupPlansBackupPlanId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.backup.plans>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.backup.plans>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.backup.plans>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.backup.plans>['post']>[0]
          options?: Parameters<ReturnType<typeof client.backup.plans>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBackupPlansBackupPlanIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteBackupPlansBackupPlanIdMutationKey() {
  return ['backup', '/backup/plans/{backupPlanId}', 'DELETE'] as const
}

export function getDeleteBackupPlansBackupPlanIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.backup.plans>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.backup.plans>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.backup.plans>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.backup.plans>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.backup.plans>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteBackupPlansBackupPlanIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.backup.plans(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteBackupPlansBackupPlanId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.backup.plans>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.backup.plans>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.backup.plans>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.backup.plans>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.backup.plans>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteBackupPlansBackupPlanIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getBackupPlansBackupPlanIdSelectionsSelectionIdQueryKey(
  params: Parameters<typeof client.backup.plans>[0],
  params2: Parameters<ReturnType<typeof client.backup.plans>['selections']>[0],
) {
  return [
    'backup',
    '/backup/plans/{backupPlanId}/selections/{selectionId}',
    params,
    params2,
  ] as const
}

export function getBackupPlansBackupPlanIdSelectionsSelectionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.backup.plans>['selections']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.backup.plans>['selections']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.backup.plans>[0],
  params2: Parameters<ReturnType<typeof client.backup.plans>['selections']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.backup.plans>['selections']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.backup.plans>['selections']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBackupPlansBackupPlanIdSelectionsSelectionIdQueryKey>
  >({
    queryKey: getBackupPlansBackupPlanIdSelectionsSelectionIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.backup
        .plans(params)
        .selections(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBackupPlansBackupPlanIdSelectionsSelectionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.backup.plans>['selections']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.backup.plans>['selections']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.backup.plans>[0],
  params2: Parameters<ReturnType<typeof client.backup.plans>['selections']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.backup.plans>['selections']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBackupPlansBackupPlanIdSelectionsSelectionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.backup.plans>['selections']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBackupPlansBackupPlanIdSelectionsSelectionIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBackupPlansBackupPlanIdSelectionsSelectionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.backup.plans>['selections']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.backup.plans>['selections']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.backup.plans>[0],
  params2: Parameters<ReturnType<typeof client.backup.plans>['selections']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.backup.plans>['selections']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBackupPlansBackupPlanIdSelectionsSelectionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.backup.plans>['selections']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBackupPlansBackupPlanIdSelectionsSelectionIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteBackupPlansBackupPlanIdSelectionsSelectionIdMutationKey() {
  return ['backup', '/backup/plans/{backupPlanId}/selections/{selectionId}', 'DELETE'] as const
}

export function getDeleteBackupPlansBackupPlanIdSelectionsSelectionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.backup.plans>['selections']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.backup.plans>[0],
  params2: Parameters<ReturnType<typeof client.backup.plans>['selections']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.backup.plans>['selections']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.backup.plans>['selections']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.backup.plans>['selections']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteBackupPlansBackupPlanIdSelectionsSelectionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.backup
        .plans(params)
        .selections(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteBackupPlansBackupPlanIdSelectionsSelectionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.backup.plans>['selections']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.backup.plans>[0],
  params2: Parameters<ReturnType<typeof client.backup.plans>['selections']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.backup.plans>['selections']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.backup.plans>['selections']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.backup.plans>['selections']>['delete']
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
  const mutationDefaults = getDeleteBackupPlansBackupPlanIdSelectionsSelectionIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getBackupVaultsBackupVaultNameAccessPolicyQueryKey(
  params: Parameters<(typeof client)['backup-vaults']>[0],
) {
  return ['backup-vaults', '/backup-vaults/{backupVaultName}/access-policy', params] as const
}

export function getBackupVaultsBackupVaultNameAccessPolicyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['backup-vaults']>['access-policy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['backup-vaults']>['access-policy']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['backup-vaults']>[0],
  options?: Parameters<ReturnType<(typeof client)['backup-vaults']>['access-policy']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['backup-vaults']>['access-policy']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBackupVaultsBackupVaultNameAccessPolicyQueryKey>
  >({
    queryKey: getBackupVaultsBackupVaultNameAccessPolicyQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['backup-vaults'](params)['access-policy'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useBackupVaultsBackupVaultNameAccessPolicy<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['backup-vaults']>['access-policy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['backup-vaults']>['access-policy']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['backup-vaults']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['backup-vaults']>['access-policy']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBackupVaultsBackupVaultNameAccessPolicyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['backup-vaults']>['access-policy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBackupVaultsBackupVaultNameAccessPolicyQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBackupVaultsBackupVaultNameAccessPolicy<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['backup-vaults']>['access-policy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['backup-vaults']>['access-policy']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['backup-vaults']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['backup-vaults']>['access-policy']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBackupVaultsBackupVaultNameAccessPolicyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['backup-vaults']>['access-policy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBackupVaultsBackupVaultNameAccessPolicyQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutBackupVaultsBackupVaultNameAccessPolicyMutationKey() {
  return ['backup-vaults', '/backup-vaults/{backupVaultName}/access-policy', 'PUT'] as const
}

export function getPutBackupVaultsBackupVaultNameAccessPolicyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['backup-vaults']>['access-policy']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['backup-vaults']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['backup-vaults']>['access-policy']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['backup-vaults']>['access-policy']['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['backup-vaults']>['access-policy']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutBackupVaultsBackupVaultNameAccessPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['backup-vaults'](params)['access-policy'].put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutBackupVaultsBackupVaultNameAccessPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['backup-vaults']>['access-policy']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['backup-vaults']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['backup-vaults']>['access-policy']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['backup-vaults']>['access-policy']['put']>[0]
          options?: Parameters<
            ReturnType<(typeof client)['backup-vaults']>['access-policy']['put']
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
  const mutationDefaults = getPutBackupVaultsBackupVaultNameAccessPolicyMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteBackupVaultsBackupVaultNameAccessPolicyMutationKey() {
  return ['backup-vaults', '/backup-vaults/{backupVaultName}/access-policy', 'DELETE'] as const
}

export function getDeleteBackupVaultsBackupVaultNameAccessPolicyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['backup-vaults']>['access-policy']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['backup-vaults']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['backup-vaults']>['access-policy']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['backup-vaults']>['access-policy']['delete']>[0]
      options?: Parameters<
        ReturnType<(typeof client)['backup-vaults']>['access-policy']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteBackupVaultsBackupVaultNameAccessPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['backup-vaults'](params)['access-policy'].delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteBackupVaultsBackupVaultNameAccessPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['backup-vaults']>['access-policy']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['backup-vaults']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['backup-vaults']>['access-policy']['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client)['backup-vaults']>['access-policy']['delete']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['backup-vaults']>['access-policy']['delete']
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
  const mutationDefaults = getDeleteBackupVaultsBackupVaultNameAccessPolicyMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutBackupVaultsBackupVaultNameVaultLockMutationKey() {
  return ['backup-vaults', '/backup-vaults/{backupVaultName}/vault-lock', 'PUT'] as const
}

export function getPutBackupVaultsBackupVaultNameVaultLockMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['backup-vaults']>['vault-lock']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['backup-vaults']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['backup-vaults']>['vault-lock']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['backup-vaults']>['vault-lock']['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['backup-vaults']>['vault-lock']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutBackupVaultsBackupVaultNameVaultLockMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['backup-vaults'](params)['vault-lock'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutBackupVaultsBackupVaultNameVaultLock<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['backup-vaults']>['vault-lock']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['backup-vaults']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['backup-vaults']>['vault-lock']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['backup-vaults']>['vault-lock']['put']>[0]
          options?: Parameters<ReturnType<(typeof client)['backup-vaults']>['vault-lock']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutBackupVaultsBackupVaultNameVaultLockMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteBackupVaultsBackupVaultNameVaultLockMutationKey() {
  return ['backup-vaults', '/backup-vaults/{backupVaultName}/vault-lock', 'DELETE'] as const
}

export function getDeleteBackupVaultsBackupVaultNameVaultLockMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['backup-vaults']>['vault-lock']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['backup-vaults']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['backup-vaults']>['vault-lock']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['backup-vaults']>['vault-lock']['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['backup-vaults']>['vault-lock']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteBackupVaultsBackupVaultNameVaultLockMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['backup-vaults'](params)['vault-lock'].delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteBackupVaultsBackupVaultNameVaultLock<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['backup-vaults']>['vault-lock']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['backup-vaults']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['backup-vaults']>['vault-lock']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['backup-vaults']>['vault-lock']['delete']>[0]
          options?: Parameters<
            ReturnType<(typeof client)['backup-vaults']>['vault-lock']['delete']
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
  const mutationDefaults = getDeleteBackupVaultsBackupVaultNameVaultLockMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getBackupVaultsBackupVaultNameNotificationConfigurationQueryKey(
  params: Parameters<(typeof client)['backup-vaults']>[0],
) {
  return [
    'backup-vaults',
    '/backup-vaults/{backupVaultName}/notification-configuration',
    params,
  ] as const
}

export function getBackupVaultsBackupVaultNameNotificationConfigurationQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['backup-vaults']>['notification-configuration']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['backup-vaults']>['notification-configuration']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['backup-vaults']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['backup-vaults']>['notification-configuration']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['backup-vaults']>['notification-configuration']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBackupVaultsBackupVaultNameNotificationConfigurationQueryKey>
  >({
    queryKey: getBackupVaultsBackupVaultNameNotificationConfigurationQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['backup-vaults'](params)[
        'notification-configuration'
      ].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBackupVaultsBackupVaultNameNotificationConfiguration<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['backup-vaults']>['notification-configuration']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['backup-vaults']>['notification-configuration']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['backup-vaults']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['backup-vaults']>['notification-configuration']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBackupVaultsBackupVaultNameNotificationConfigurationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['backup-vaults']>['notification-configuration']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBackupVaultsBackupVaultNameNotificationConfigurationQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBackupVaultsBackupVaultNameNotificationConfiguration<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['backup-vaults']>['notification-configuration']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['backup-vaults']>['notification-configuration']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['backup-vaults']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['backup-vaults']>['notification-configuration']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBackupVaultsBackupVaultNameNotificationConfigurationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['backup-vaults']>['notification-configuration']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBackupVaultsBackupVaultNameNotificationConfigurationQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutBackupVaultsBackupVaultNameNotificationConfigurationMutationKey() {
  return [
    'backup-vaults',
    '/backup-vaults/{backupVaultName}/notification-configuration',
    'PUT',
  ] as const
}

export function getPutBackupVaultsBackupVaultNameNotificationConfigurationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['backup-vaults']>['notification-configuration']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['backup-vaults']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['backup-vaults']>['notification-configuration']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['backup-vaults']>['notification-configuration']['put']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['backup-vaults']>['notification-configuration']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutBackupVaultsBackupVaultNameNotificationConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['backup-vaults'](params)[
        'notification-configuration'
      ].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutBackupVaultsBackupVaultNameNotificationConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['backup-vaults']>['notification-configuration']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['backup-vaults']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['backup-vaults']>['notification-configuration']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client)['backup-vaults']>['notification-configuration']['put']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['backup-vaults']>['notification-configuration']['put']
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
  const mutationDefaults =
    getPutBackupVaultsBackupVaultNameNotificationConfigurationMutationOptions<
      TError,
      TOnMutateResult
    >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteBackupVaultsBackupVaultNameNotificationConfigurationMutationKey() {
  return [
    'backup-vaults',
    '/backup-vaults/{backupVaultName}/notification-configuration',
    'DELETE',
  ] as const
}

export function getDeleteBackupVaultsBackupVaultNameNotificationConfigurationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['backup-vaults']>['notification-configuration']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['backup-vaults']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['backup-vaults']>['notification-configuration']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client)['backup-vaults']>['notification-configuration']['delete']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['backup-vaults']>['notification-configuration']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteBackupVaultsBackupVaultNameNotificationConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['backup-vaults'](params)[
        'notification-configuration'
      ].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteBackupVaultsBackupVaultNameNotificationConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['backup-vaults']>['notification-configuration']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['backup-vaults']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['backup-vaults']>['notification-configuration']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client)['backup-vaults']>['notification-configuration']['delete']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['backup-vaults']>['notification-configuration']['delete']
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
  const mutationDefaults =
    getDeleteBackupVaultsBackupVaultNameNotificationConfigurationMutationOptions<
      TError,
      TOnMutateResult
    >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAuditFrameworksFrameworkNameQueryKey(
  params: Parameters<typeof client.audit.frameworks>[0],
) {
  return ['audit', '/audit/frameworks/{frameworkName}', params] as const
}

export function getAuditFrameworksFrameworkNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.audit.frameworks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.audit.frameworks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.audit.frameworks>[0],
  options?: Parameters<ReturnType<typeof client.audit.frameworks>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.audit.frameworks>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAuditFrameworksFrameworkNameQueryKey>
  >({
    queryKey: getAuditFrameworksFrameworkNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.audit
        .frameworks(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAuditFrameworksFrameworkName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.audit.frameworks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.audit.frameworks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.audit.frameworks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.audit.frameworks>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAuditFrameworksFrameworkNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.audit.frameworks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAuditFrameworksFrameworkNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAuditFrameworksFrameworkName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.audit.frameworks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.audit.frameworks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.audit.frameworks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.audit.frameworks>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAuditFrameworksFrameworkNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.audit.frameworks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAuditFrameworksFrameworkNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutAuditFrameworksFrameworkNameMutationKey() {
  return ['audit', '/audit/frameworks/{frameworkName}', 'PUT'] as const
}

export function getPutAuditFrameworksFrameworkNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.audit.frameworks>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.audit.frameworks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.audit.frameworks>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.audit.frameworks>['put']>[0]
      options?: Parameters<ReturnType<typeof client.audit.frameworks>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAuditFrameworksFrameworkNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.audit.frameworks(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAuditFrameworksFrameworkName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.audit.frameworks>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.audit.frameworks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.audit.frameworks>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.audit.frameworks>['put']>[0]
          options?: Parameters<ReturnType<typeof client.audit.frameworks>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAuditFrameworksFrameworkNameMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteAuditFrameworksFrameworkNameMutationKey() {
  return ['audit', '/audit/frameworks/{frameworkName}', 'DELETE'] as const
}

export function getDeleteAuditFrameworksFrameworkNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.audit.frameworks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.audit.frameworks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.audit.frameworks>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.audit.frameworks>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.audit.frameworks>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAuditFrameworksFrameworkNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.audit.frameworks(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAuditFrameworksFrameworkName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.audit.frameworks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.audit.frameworks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.audit.frameworks>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.audit.frameworks>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.audit.frameworks>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAuditFrameworksFrameworkNameMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getBackupVaultsBackupVaultNameRecoveryPointsRecoveryPointArnQueryKey(
  params: Parameters<(typeof client)['backup-vaults']>[0],
  params2: Parameters<ReturnType<(typeof client)['backup-vaults']>['recovery-points']>[0],
) {
  return [
    'backup-vaults',
    '/backup-vaults/{backupVaultName}/recovery-points/{recoveryPointArn}',
    params,
    params2,
  ] as const
}

export function getBackupVaultsBackupVaultNameRecoveryPointsRecoveryPointArnQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['backup-vaults']>['recovery-points']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['backup-vaults']>['recovery-points']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['backup-vaults']>[0],
  params2: Parameters<ReturnType<(typeof client)['backup-vaults']>['recovery-points']>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['backup-vaults']>['recovery-points']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['backup-vaults']>['recovery-points']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBackupVaultsBackupVaultNameRecoveryPointsRecoveryPointArnQueryKey>
  >({
    queryKey: getBackupVaultsBackupVaultNameRecoveryPointsRecoveryPointArnQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['backup-vaults'](params)
        ['recovery-points'](params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBackupVaultsBackupVaultNameRecoveryPointsRecoveryPointArn<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['backup-vaults']>['recovery-points']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['backup-vaults']>['recovery-points']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['backup-vaults']>[0],
  params2: Parameters<ReturnType<(typeof client)['backup-vaults']>['recovery-points']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client)['backup-vaults']>['recovery-points']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBackupVaultsBackupVaultNameRecoveryPointsRecoveryPointArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['backup-vaults']>['recovery-points']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBackupVaultsBackupVaultNameRecoveryPointsRecoveryPointArnQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBackupVaultsBackupVaultNameRecoveryPointsRecoveryPointArn<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['backup-vaults']>['recovery-points']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['backup-vaults']>['recovery-points']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['backup-vaults']>[0],
  params2: Parameters<ReturnType<(typeof client)['backup-vaults']>['recovery-points']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client)['backup-vaults']>['recovery-points']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBackupVaultsBackupVaultNameRecoveryPointsRecoveryPointArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['backup-vaults']>['recovery-points']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBackupVaultsBackupVaultNameRecoveryPointsRecoveryPointArnQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostBackupVaultsBackupVaultNameRecoveryPointsRecoveryPointArnMutationKey() {
  return [
    'backup-vaults',
    '/backup-vaults/{backupVaultName}/recovery-points/{recoveryPointArn}',
    'POST',
  ] as const
}

export function getPostBackupVaultsBackupVaultNameRecoveryPointsRecoveryPointArnMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['backup-vaults']>['recovery-points']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['backup-vaults']>[0],
  params2: Parameters<ReturnType<(typeof client)['backup-vaults']>['recovery-points']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['backup-vaults']>['recovery-points']>['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<(typeof client)['backup-vaults']>['recovery-points']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['backup-vaults']>['recovery-points']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBackupVaultsBackupVaultNameRecoveryPointsRecoveryPointArnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['backup-vaults'](params)
        ['recovery-points'](params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBackupVaultsBackupVaultNameRecoveryPointsRecoveryPointArn<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['backup-vaults']>['recovery-points']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['backup-vaults']>[0],
  params2: Parameters<ReturnType<(typeof client)['backup-vaults']>['recovery-points']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client)['backup-vaults']>['recovery-points']>['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<(typeof client)['backup-vaults']>['recovery-points']>['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client)['backup-vaults']>['recovery-points']>['post']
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
  const mutationDefaults =
    getPostBackupVaultsBackupVaultNameRecoveryPointsRecoveryPointArnMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteBackupVaultsBackupVaultNameRecoveryPointsRecoveryPointArnMutationKey() {
  return [
    'backup-vaults',
    '/backup-vaults/{backupVaultName}/recovery-points/{recoveryPointArn}',
    'DELETE',
  ] as const
}

export function getDeleteBackupVaultsBackupVaultNameRecoveryPointsRecoveryPointArnMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['backup-vaults']>['recovery-points']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['backup-vaults']>[0],
  params2: Parameters<ReturnType<(typeof client)['backup-vaults']>['recovery-points']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['backup-vaults']>['recovery-points']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client)['backup-vaults']>['recovery-points']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['backup-vaults']>['recovery-points']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteBackupVaultsBackupVaultNameRecoveryPointsRecoveryPointArnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['backup-vaults'](params)
        ['recovery-points'](params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteBackupVaultsBackupVaultNameRecoveryPointsRecoveryPointArn<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['backup-vaults']>['recovery-points']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['backup-vaults']>[0],
  params2: Parameters<ReturnType<(typeof client)['backup-vaults']>['recovery-points']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client)['backup-vaults']>['recovery-points']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<(typeof client)['backup-vaults']>['recovery-points']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client)['backup-vaults']>['recovery-points']>['delete']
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
  const mutationDefaults =
    getDeleteBackupVaultsBackupVaultNameRecoveryPointsRecoveryPointArnMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAuditReportPlansReportPlanNameQueryKey(
  params: Parameters<(typeof client.audit)['report-plans']>[0],
) {
  return ['audit', '/audit/report-plans/{reportPlanName}', params] as const
}

export function getAuditReportPlansReportPlanNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.audit)['report-plans']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.audit)['report-plans']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.audit)['report-plans']>[0],
  options?: Parameters<ReturnType<(typeof client.audit)['report-plans']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.audit)['report-plans']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAuditReportPlansReportPlanNameQueryKey>
  >({
    queryKey: getAuditReportPlansReportPlanNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.audit['report-plans'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAuditReportPlansReportPlanName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.audit)['report-plans']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.audit)['report-plans']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.audit)['report-plans']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.audit)['report-plans']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAuditReportPlansReportPlanNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.audit)['report-plans']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAuditReportPlansReportPlanNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAuditReportPlansReportPlanName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.audit)['report-plans']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.audit)['report-plans']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.audit)['report-plans']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.audit)['report-plans']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAuditReportPlansReportPlanNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.audit)['report-plans']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAuditReportPlansReportPlanNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutAuditReportPlansReportPlanNameMutationKey() {
  return ['audit', '/audit/report-plans/{reportPlanName}', 'PUT'] as const
}

export function getPutAuditReportPlansReportPlanNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.audit)['report-plans']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.audit)['report-plans']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.audit)['report-plans']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.audit)['report-plans']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.audit)['report-plans']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAuditReportPlansReportPlanNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.audit['report-plans'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAuditReportPlansReportPlanName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.audit)['report-plans']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.audit)['report-plans']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.audit)['report-plans']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.audit)['report-plans']>['put']>[0]
          options?: Parameters<ReturnType<(typeof client.audit)['report-plans']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAuditReportPlansReportPlanNameMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteAuditReportPlansReportPlanNameMutationKey() {
  return ['audit', '/audit/report-plans/{reportPlanName}', 'DELETE'] as const
}

export function getDeleteAuditReportPlansReportPlanNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.audit)['report-plans']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.audit)['report-plans']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.audit)['report-plans']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.audit)['report-plans']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.audit)['report-plans']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAuditReportPlansReportPlanNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.audit['report-plans'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAuditReportPlansReportPlanName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.audit)['report-plans']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.audit)['report-plans']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.audit)['report-plans']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.audit)['report-plans']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client.audit)['report-plans']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAuditReportPlansReportPlanNameMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getBackupJobsBackupJobIdQueryKey(
  params: Parameters<(typeof client)['backup-jobs']>[0],
) {
  return ['backup-jobs', '/backup-jobs/{backupJobId}', params] as const
}

export function getBackupJobsBackupJobIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['backup-jobs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['backup-jobs']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['backup-jobs']>[0],
  options?: Parameters<ReturnType<(typeof client)['backup-jobs']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['backup-jobs']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBackupJobsBackupJobIdQueryKey>
  >({
    queryKey: getBackupJobsBackupJobIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['backup-jobs'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useBackupJobsBackupJobId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['backup-jobs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['backup-jobs']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['backup-jobs']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['backup-jobs']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBackupJobsBackupJobIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['backup-jobs']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBackupJobsBackupJobIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBackupJobsBackupJobId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['backup-jobs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['backup-jobs']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['backup-jobs']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['backup-jobs']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBackupJobsBackupJobIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['backup-jobs']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBackupJobsBackupJobIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostBackupJobsBackupJobIdMutationKey() {
  return ['backup-jobs', '/backup-jobs/{backupJobId}', 'POST'] as const
}

export function getPostBackupJobsBackupJobIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['backup-jobs']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['backup-jobs']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['backup-jobs']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['backup-jobs']>['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['backup-jobs']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBackupJobsBackupJobIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['backup-jobs'](params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBackupJobsBackupJobId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['backup-jobs']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['backup-jobs']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['backup-jobs']>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['backup-jobs']>['post']>[0]
          options?: Parameters<ReturnType<(typeof client)['backup-jobs']>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBackupJobsBackupJobIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCopyJobsCopyJobIdQueryKey(params: Parameters<(typeof client)['copy-jobs']>[0]) {
  return ['copy-jobs', '/copy-jobs/{copyJobId}', params] as const
}

export function getCopyJobsCopyJobIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['copy-jobs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['copy-jobs']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['copy-jobs']>[0],
  options?: Parameters<ReturnType<(typeof client)['copy-jobs']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['copy-jobs']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCopyJobsCopyJobIdQueryKey>
  >({
    queryKey: getCopyJobsCopyJobIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['copy-jobs'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCopyJobsCopyJobId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['copy-jobs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['copy-jobs']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['copy-jobs']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['copy-jobs']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCopyJobsCopyJobIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['copy-jobs']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCopyJobsCopyJobIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCopyJobsCopyJobId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['copy-jobs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['copy-jobs']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['copy-jobs']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['copy-jobs']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCopyJobsCopyJobIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['copy-jobs']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCopyJobsCopyJobIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getGlobalSettingsQueryKey() {
  return ['global-settings', '/global-settings'] as const
}

export function getGlobalSettingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['global-settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['global-settings']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['global-settings']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['global-settings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGlobalSettingsQueryKey>
  >({
    queryKey: getGlobalSettingsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['global-settings'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useGlobalSettings<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['global-settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['global-settings']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['global-settings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGlobalSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['global-settings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getGlobalSettingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGlobalSettings<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['global-settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['global-settings']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['global-settings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGlobalSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['global-settings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getGlobalSettingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutGlobalSettingsMutationKey() {
  return ['global-settings', '/global-settings', 'PUT'] as const
}

export function getPutGlobalSettingsMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['global-settings']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['global-settings']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['global-settings']['put']>[0]
      options?: Parameters<(typeof client)['global-settings']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutGlobalSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['global-settings'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutGlobalSettings<
  TError = Exclude<Awaited<ReturnType<(typeof client)['global-settings']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['global-settings']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['global-settings']['put']>[0]
          options?: Parameters<(typeof client)['global-settings']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutGlobalSettingsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getResourcesResourceArnQueryKey(params: Parameters<typeof client.resources>[0]) {
  return ['resources', '/resources/{resourceArn}', params] as const
}

export function getResourcesResourceArnQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.resources>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.resources>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.resources>[0],
  options?: Parameters<ReturnType<typeof client.resources>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.resources>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getResourcesResourceArnQueryKey>
  >({
    queryKey: getResourcesResourceArnQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .resources(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useResourcesResourceArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.resources>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.resources>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.resources>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.resources>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getResourcesResourceArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.resources>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getResourcesResourceArnQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseResourcesResourceArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.resources>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.resources>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.resources>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.resources>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getResourcesResourceArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.resources>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getResourcesResourceArnQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAccountSettingsQueryKey() {
  return ['account-settings', '/account-settings'] as const
}

export function getAccountSettingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['account-settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['account-settings']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['account-settings']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['account-settings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountSettingsQueryKey>
  >({
    queryKey: getAccountSettingsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['account-settings'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAccountSettings<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['account-settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['account-settings']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['account-settings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['account-settings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAccountSettingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAccountSettings<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['account-settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['account-settings']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['account-settings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['account-settings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAccountSettingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutAccountSettingsMutationKey() {
  return ['account-settings', '/account-settings', 'PUT'] as const
}

export function getPutAccountSettingsMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['account-settings']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['account-settings']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['account-settings']['put']>[0]
      options?: Parameters<(typeof client)['account-settings']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAccountSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['account-settings'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAccountSettings<
  TError = Exclude<Awaited<ReturnType<(typeof client)['account-settings']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['account-settings']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['account-settings']['put']>[0]
          options?: Parameters<(typeof client)['account-settings']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAccountSettingsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAuditReportJobsReportJobIdQueryKey(
  params: Parameters<(typeof client.audit)['report-jobs']>[0],
) {
  return ['audit', '/audit/report-jobs/{reportJobId}', params] as const
}

export function getAuditReportJobsReportJobIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.audit)['report-jobs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.audit)['report-jobs']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.audit)['report-jobs']>[0],
  options?: Parameters<ReturnType<(typeof client.audit)['report-jobs']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.audit)['report-jobs']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAuditReportJobsReportJobIdQueryKey>
  >({
    queryKey: getAuditReportJobsReportJobIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.audit['report-jobs'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAuditReportJobsReportJobId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.audit)['report-jobs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.audit)['report-jobs']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.audit)['report-jobs']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.audit)['report-jobs']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAuditReportJobsReportJobIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.audit)['report-jobs']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAuditReportJobsReportJobIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAuditReportJobsReportJobId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.audit)['report-jobs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.audit)['report-jobs']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.audit)['report-jobs']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.audit)['report-jobs']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAuditReportJobsReportJobIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.audit)['report-jobs']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAuditReportJobsReportJobIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRestoreJobsRestoreJobIdQueryKey(
  params: Parameters<(typeof client)['restore-jobs']>[0],
) {
  return ['restore-jobs', '/restore-jobs/{restoreJobId}', params] as const
}

export function getRestoreJobsRestoreJobIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['restore-jobs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['restore-jobs']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['restore-jobs']>[0],
  options?: Parameters<ReturnType<(typeof client)['restore-jobs']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['restore-jobs']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRestoreJobsRestoreJobIdQueryKey>
  >({
    queryKey: getRestoreJobsRestoreJobIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['restore-jobs'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRestoreJobsRestoreJobId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['restore-jobs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['restore-jobs']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['restore-jobs']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['restore-jobs']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRestoreJobsRestoreJobIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['restore-jobs']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRestoreJobsRestoreJobIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRestoreJobsRestoreJobId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['restore-jobs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['restore-jobs']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['restore-jobs']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['restore-jobs']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRestoreJobsRestoreJobIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['restore-jobs']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRestoreJobsRestoreJobIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostBackupVaultsBackupVaultNameRecoveryPointsRecoveryPointArnDisassociateMutationKey() {
  return [
    'backup-vaults',
    '/backup-vaults/{backupVaultName}/recovery-points/{recoveryPointArn}/disassociate',
    'POST',
  ] as const
}

export function getPostBackupVaultsBackupVaultNameRecoveryPointsRecoveryPointArnDisassociateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['backup-vaults']>['recovery-points']
        >['disassociate']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['backup-vaults']>[0],
  params2: Parameters<ReturnType<(typeof client)['backup-vaults']>['recovery-points']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['backup-vaults']>['recovery-points']
          >['disassociate']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<(typeof client)['backup-vaults']>['recovery-points']
        >['disassociate']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client)['backup-vaults']>['recovery-points']
        >['disassociate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostBackupVaultsBackupVaultNameRecoveryPointsRecoveryPointArnDisassociateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['backup-vaults'](params)
        ['recovery-points'](params2)
        .disassociate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBackupVaultsBackupVaultNameRecoveryPointsRecoveryPointArnDisassociate<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['backup-vaults']>['recovery-points']
        >['disassociate']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['backup-vaults']>[0],
  params2: Parameters<ReturnType<(typeof client)['backup-vaults']>['recovery-points']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['backup-vaults']>['recovery-points']
              >['disassociate']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<(typeof client)['backup-vaults']>['recovery-points']
            >['disassociate']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<(typeof client)['backup-vaults']>['recovery-points']
            >['disassociate']['post']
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
  const mutationDefaults =
    getPostBackupVaultsBackupVaultNameRecoveryPointsRecoveryPointArnDisassociateMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteBackupVaultsBackupVaultNameRecoveryPointsRecoveryPointArnParentAssociationMutationKey() {
  return [
    'backup-vaults',
    '/backup-vaults/{backupVaultName}/recovery-points/{recoveryPointArn}/parentAssociation',
    'DELETE',
  ] as const
}

export function getDeleteBackupVaultsBackupVaultNameRecoveryPointsRecoveryPointArnParentAssociationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['backup-vaults']>['recovery-points']
        >['parentAssociation']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['backup-vaults']>[0],
  params2: Parameters<ReturnType<(typeof client)['backup-vaults']>['recovery-points']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['backup-vaults']>['recovery-points']
          >['parentAssociation']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<(typeof client)['backup-vaults']>['recovery-points']
        >['parentAssociation']['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client)['backup-vaults']>['recovery-points']
        >['parentAssociation']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteBackupVaultsBackupVaultNameRecoveryPointsRecoveryPointArnParentAssociationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['backup-vaults'](params)
        ['recovery-points'](params2)
        .parentAssociation.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteBackupVaultsBackupVaultNameRecoveryPointsRecoveryPointArnParentAssociation<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['backup-vaults']>['recovery-points']
        >['parentAssociation']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['backup-vaults']>[0],
  params2: Parameters<ReturnType<(typeof client)['backup-vaults']>['recovery-points']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['backup-vaults']>['recovery-points']
              >['parentAssociation']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<(typeof client)['backup-vaults']>['recovery-points']
            >['parentAssociation']['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<(typeof client)['backup-vaults']>['recovery-points']
            >['parentAssociation']['delete']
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
  const mutationDefaults =
    getDeleteBackupVaultsBackupVaultNameRecoveryPointsRecoveryPointArnParentAssociationMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getBackupPlansBackupPlanIdToTemplateIndexQueryKey(
  params: Parameters<typeof client.backup.plans>[0],
) {
  return ['backup', '/backup/plans/{backupPlanId}/toTemplate/', params] as const
}

export function getBackupPlansBackupPlanIdToTemplateIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.backup.plans>['toTemplate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.backup.plans>['toTemplate']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.backup.plans>[0],
  options?: Parameters<ReturnType<typeof client.backup.plans>['toTemplate']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.backup.plans>['toTemplate']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBackupPlansBackupPlanIdToTemplateIndexQueryKey>
  >({
    queryKey: getBackupPlansBackupPlanIdToTemplateIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.backup
        .plans(params)
        .toTemplate.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBackupPlansBackupPlanIdToTemplateIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.backup.plans>['toTemplate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.backup.plans>['toTemplate']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.backup.plans>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.backup.plans>['toTemplate']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBackupPlansBackupPlanIdToTemplateIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.backup.plans>['toTemplate']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBackupPlansBackupPlanIdToTemplateIndexQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBackupPlansBackupPlanIdToTemplateIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.backup.plans>['toTemplate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.backup.plans>['toTemplate']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.backup.plans>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.backup.plans>['toTemplate']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBackupPlansBackupPlanIdToTemplateIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.backup.plans>['toTemplate']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBackupPlansBackupPlanIdToTemplateIndexQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getBackupPlansBackupPlanIdIndexQueryKey(
  params: Parameters<typeof client.backup.plans>[0],
  options?: Parameters<ReturnType<typeof client.backup.plans>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['backup', '/backup/plans/{backupPlanId}/', params, keyArgs] as const
}

export function getBackupPlansBackupPlanIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.backup.plans>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.backup.plans>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.backup.plans>[0],
  options?: Parameters<ReturnType<typeof client.backup.plans>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.backup.plans>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBackupPlansBackupPlanIdIndexQueryKey>
  >({
    queryKey: getBackupPlansBackupPlanIdIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.backup
        .plans(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBackupPlansBackupPlanIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.backup.plans>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.backup.plans>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.backup.plans>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.backup.plans>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBackupPlansBackupPlanIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.backup.plans>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBackupPlansBackupPlanIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBackupPlansBackupPlanIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.backup.plans>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.backup.plans>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.backup.plans>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.backup.plans>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBackupPlansBackupPlanIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.backup.plans>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBackupPlansBackupPlanIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostBackupTemplateJsonToPlanMutationKey() {
  return ['backup', '/backup/template/json/toPlan', 'POST'] as const
}

export function getPostBackupTemplateJsonToPlanMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.backup.template.json.toPlan.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.backup.template.json.toPlan.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.backup.template.json.toPlan.post>[0]
      options?: Parameters<typeof client.backup.template.json.toPlan.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBackupTemplateJsonToPlanMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.backup.template.json.toPlan.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBackupTemplateJsonToPlan<
  TError = Exclude<
    Awaited<ReturnType<typeof client.backup.template.json.toPlan.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.backup.template.json.toPlan.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.backup.template.json.toPlan.post>[0]
          options?: Parameters<typeof client.backup.template.json.toPlan.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBackupTemplateJsonToPlanMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getBackupTemplatePlansTemplateIdToPlanQueryKey(
  params: Parameters<typeof client.backup.template.plans>[0],
) {
  return ['backup', '/backup/template/plans/{templateId}/toPlan', params] as const
}

export function getBackupTemplatePlansTemplateIdToPlanQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.backup.template.plans>['toPlan']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.backup.template.plans>['toPlan']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.backup.template.plans>[0],
  options?: Parameters<ReturnType<typeof client.backup.template.plans>['toPlan']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.backup.template.plans>['toPlan']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBackupTemplatePlansTemplateIdToPlanQueryKey>
  >({
    queryKey: getBackupTemplatePlansTemplateIdToPlanQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.backup.template
        .plans(params)
        .toPlan.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBackupTemplatePlansTemplateIdToPlan<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.backup.template.plans>['toPlan']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.backup.template.plans>['toPlan']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.backup.template.plans>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.backup.template.plans>['toPlan']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBackupTemplatePlansTemplateIdToPlanQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.backup.template.plans>['toPlan']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBackupTemplatePlansTemplateIdToPlanQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBackupTemplatePlansTemplateIdToPlan<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.backup.template.plans>['toPlan']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.backup.template.plans>['toPlan']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.backup.template.plans>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.backup.template.plans>['toPlan']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBackupTemplatePlansTemplateIdToPlanQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.backup.template.plans>['toPlan']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBackupTemplatePlansTemplateIdToPlanQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getLegalHoldsLegalHoldIdIndexQueryKey(
  params: Parameters<(typeof client)['legal-holds']>[0],
) {
  return ['legal-holds', '/legal-holds/{legalHoldId}/', params] as const
}

export function getLegalHoldsLegalHoldIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['legal-holds']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['legal-holds']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['legal-holds']>[0],
  options?: Parameters<ReturnType<(typeof client)['legal-holds']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['legal-holds']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLegalHoldsLegalHoldIdIndexQueryKey>
  >({
    queryKey: getLegalHoldsLegalHoldIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['legal-holds'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useLegalHoldsLegalHoldIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['legal-holds']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['legal-holds']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['legal-holds']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['legal-holds']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLegalHoldsLegalHoldIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['legal-holds']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getLegalHoldsLegalHoldIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseLegalHoldsLegalHoldIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['legal-holds']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['legal-holds']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['legal-holds']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['legal-holds']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLegalHoldsLegalHoldIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['legal-holds']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getLegalHoldsLegalHoldIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getBackupVaultsBackupVaultNameRecoveryPointsRecoveryPointArnRestoreMetadataQueryKey(
  params: Parameters<(typeof client)['backup-vaults']>[0],
  params2: Parameters<ReturnType<(typeof client)['backup-vaults']>['recovery-points']>[0],
) {
  return [
    'backup-vaults',
    '/backup-vaults/{backupVaultName}/recovery-points/{recoveryPointArn}/restore-metadata',
    params,
    params2,
  ] as const
}

export function getBackupVaultsBackupVaultNameRecoveryPointsRecoveryPointArnRestoreMetadataQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['backup-vaults']>['recovery-points']
        >['restore-metadata']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['backup-vaults']>['recovery-points']
        >['restore-metadata']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['backup-vaults']>[0],
  params2: Parameters<ReturnType<(typeof client)['backup-vaults']>['recovery-points']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client)['backup-vaults']>['recovery-points']
    >['restore-metadata']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['backup-vaults']>['recovery-points']
          >['restore-metadata']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getBackupVaultsBackupVaultNameRecoveryPointsRecoveryPointArnRestoreMetadataQueryKey
    >
  >({
    queryKey: getBackupVaultsBackupVaultNameRecoveryPointsRecoveryPointArnRestoreMetadataQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['backup-vaults'](params)
        ['recovery-points'](params2)
        ['restore-metadata'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBackupVaultsBackupVaultNameRecoveryPointsRecoveryPointArnRestoreMetadata<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['backup-vaults']>['recovery-points']
        >['restore-metadata']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['backup-vaults']>['recovery-points']
        >['restore-metadata']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['backup-vaults']>[0],
  params2: Parameters<ReturnType<(typeof client)['backup-vaults']>['recovery-points']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['backup-vaults']>['recovery-points']
              >['restore-metadata']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getBackupVaultsBackupVaultNameRecoveryPointsRecoveryPointArnRestoreMetadataQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['backup-vaults']>['recovery-points']
      >['restore-metadata']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBackupVaultsBackupVaultNameRecoveryPointsRecoveryPointArnRestoreMetadataQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBackupVaultsBackupVaultNameRecoveryPointsRecoveryPointArnRestoreMetadata<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['backup-vaults']>['recovery-points']
        >['restore-metadata']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['backup-vaults']>['recovery-points']
        >['restore-metadata']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['backup-vaults']>[0],
  params2: Parameters<ReturnType<(typeof client)['backup-vaults']>['recovery-points']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['backup-vaults']>['recovery-points']
              >['restore-metadata']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getBackupVaultsBackupVaultNameRecoveryPointsRecoveryPointArnRestoreMetadataQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['backup-vaults']>['recovery-points']
      >['restore-metadata']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBackupVaultsBackupVaultNameRecoveryPointsRecoveryPointArnRestoreMetadataQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSupportedResourceTypesQueryKey() {
  return ['supported-resource-types', '/supported-resource-types'] as const
}

export function getSupportedResourceTypesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['supported-resource-types']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['supported-resource-types']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['supported-resource-types']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['supported-resource-types']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSupportedResourceTypesQueryKey>
  >({
    queryKey: getSupportedResourceTypesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['supported-resource-types'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSupportedResourceTypes<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['supported-resource-types']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['supported-resource-types']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['supported-resource-types']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSupportedResourceTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['supported-resource-types']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSupportedResourceTypesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSupportedResourceTypes<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['supported-resource-types']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['supported-resource-types']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['supported-resource-types']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSupportedResourceTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['supported-resource-types']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSupportedResourceTypesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getBackupJobsIndexQueryKey(
  options?: Parameters<(typeof client)['backup-jobs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['backup-jobs', '/backup-jobs/', keyArgs] as const
}

export function getBackupJobsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['backup-jobs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['backup-jobs']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['backup-jobs']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['backup-jobs']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBackupJobsIndexQueryKey>
  >({
    queryKey: getBackupJobsIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['backup-jobs'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useBackupJobsIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['backup-jobs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['backup-jobs']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['backup-jobs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBackupJobsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['backup-jobs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getBackupJobsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBackupJobsIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['backup-jobs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['backup-jobs']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['backup-jobs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBackupJobsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['backup-jobs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getBackupJobsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getBackupTemplatePlansQueryKey(
  options?: Parameters<typeof client.backup.template.plans.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['backup', '/backup/template/plans', keyArgs] as const
}

export function getBackupTemplatePlansQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.backup.template.plans.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.backup.template.plans.get>>['error'], null>,
>(options?: Parameters<typeof client.backup.template.plans.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.backup.template.plans.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBackupTemplatePlansQueryKey>
  >({
    queryKey: getBackupTemplatePlansQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.backup.template.plans.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useBackupTemplatePlans<
  TData = Extract<
    Awaited<ReturnType<typeof client.backup.template.plans.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.backup.template.plans.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.backup.template.plans.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBackupTemplatePlansQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.backup.template.plans.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getBackupTemplatePlansQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBackupTemplatePlans<
  TData = Extract<
    Awaited<ReturnType<typeof client.backup.template.plans.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.backup.template.plans.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.backup.template.plans.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBackupTemplatePlansQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.backup.template.plans.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getBackupTemplatePlansQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getBackupPlansBackupPlanIdVersionsIndexQueryKey(
  params: Parameters<typeof client.backup.plans>[0],
  options?: Parameters<ReturnType<typeof client.backup.plans>['versions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['backup', '/backup/plans/{backupPlanId}/versions/', params, keyArgs] as const
}

export function getBackupPlansBackupPlanIdVersionsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.backup.plans>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.backup.plans>['versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.backup.plans>[0],
  options?: Parameters<ReturnType<typeof client.backup.plans>['versions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.backup.plans>['versions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBackupPlansBackupPlanIdVersionsIndexQueryKey>
  >({
    queryKey: getBackupPlansBackupPlanIdVersionsIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.backup
        .plans(params)
        .versions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBackupPlansBackupPlanIdVersionsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.backup.plans>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.backup.plans>['versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.backup.plans>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.backup.plans>['versions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBackupPlansBackupPlanIdVersionsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.backup.plans>['versions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBackupPlansBackupPlanIdVersionsIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBackupPlansBackupPlanIdVersionsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.backup.plans>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.backup.plans>['versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.backup.plans>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.backup.plans>['versions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBackupPlansBackupPlanIdVersionsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.backup.plans>['versions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBackupPlansBackupPlanIdVersionsIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getBackupVaultsIndexQueryKey(
  options?: Parameters<(typeof client)['backup-vaults']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['backup-vaults', '/backup-vaults/', keyArgs] as const
}

export function getBackupVaultsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['backup-vaults']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['backup-vaults']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['backup-vaults']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['backup-vaults']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBackupVaultsIndexQueryKey>
  >({
    queryKey: getBackupVaultsIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['backup-vaults'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useBackupVaultsIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['backup-vaults']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['backup-vaults']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['backup-vaults']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBackupVaultsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['backup-vaults']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getBackupVaultsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBackupVaultsIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['backup-vaults']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['backup-vaults']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['backup-vaults']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBackupVaultsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['backup-vaults']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getBackupVaultsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCopyJobsIndexQueryKey(
  options?: Parameters<(typeof client)['copy-jobs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['copy-jobs', '/copy-jobs/', keyArgs] as const
}

export function getCopyJobsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['copy-jobs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['copy-jobs']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['copy-jobs']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['copy-jobs']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCopyJobsIndexQueryKey>
  >({
    queryKey: getCopyJobsIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['copy-jobs'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCopyJobsIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['copy-jobs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['copy-jobs']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client)['copy-jobs']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCopyJobsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['copy-jobs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCopyJobsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCopyJobsIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['copy-jobs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['copy-jobs']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client)['copy-jobs']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCopyJobsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['copy-jobs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCopyJobsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getResourcesIndexQueryKey(options?: Parameters<typeof client.resources.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['resources', '/resources/', keyArgs] as const
}

export function getResourcesIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.resources.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.resources.get>>['error'], null>,
>(options?: Parameters<typeof client.resources.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.resources.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getResourcesIndexQueryKey>
  >({
    queryKey: getResourcesIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.resources.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useResourcesIndex<
  TData = Extract<Awaited<ReturnType<typeof client.resources.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.resources.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.resources.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getResourcesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.resources.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getResourcesIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseResourcesIndex<
  TData = Extract<Awaited<ReturnType<typeof client.resources.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.resources.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.resources.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getResourcesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.resources.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getResourcesIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getBackupVaultsBackupVaultNameRecoveryPointsIndexQueryKey(
  params: Parameters<(typeof client)['backup-vaults']>[0],
  options?: Parameters<ReturnType<(typeof client)['backup-vaults']>['recovery-points']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'backup-vaults',
    '/backup-vaults/{backupVaultName}/recovery-points/',
    params,
    keyArgs,
  ] as const
}

export function getBackupVaultsBackupVaultNameRecoveryPointsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['backup-vaults']>['recovery-points']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['backup-vaults']>['recovery-points']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['backup-vaults']>[0],
  options?: Parameters<ReturnType<(typeof client)['backup-vaults']>['recovery-points']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['backup-vaults']>['recovery-points']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBackupVaultsBackupVaultNameRecoveryPointsIndexQueryKey>
  >({
    queryKey: getBackupVaultsBackupVaultNameRecoveryPointsIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['backup-vaults'](params)['recovery-points'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useBackupVaultsBackupVaultNameRecoveryPointsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['backup-vaults']>['recovery-points']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['backup-vaults']>['recovery-points']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['backup-vaults']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['backup-vaults']>['recovery-points']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBackupVaultsBackupVaultNameRecoveryPointsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['backup-vaults']>['recovery-points']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBackupVaultsBackupVaultNameRecoveryPointsIndexQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBackupVaultsBackupVaultNameRecoveryPointsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['backup-vaults']>['recovery-points']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['backup-vaults']>['recovery-points']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['backup-vaults']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['backup-vaults']>['recovery-points']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBackupVaultsBackupVaultNameRecoveryPointsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['backup-vaults']>['recovery-points']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBackupVaultsBackupVaultNameRecoveryPointsIndexQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getLegalHoldsLegalHoldIdRecoveryPointsQueryKey(
  params: Parameters<(typeof client)['legal-holds']>[0],
  options?: Parameters<ReturnType<(typeof client)['legal-holds']>['recovery-points']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['legal-holds', '/legal-holds/{legalHoldId}/recovery-points', params, keyArgs] as const
}

export function getLegalHoldsLegalHoldIdRecoveryPointsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['legal-holds']>['recovery-points']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['legal-holds']>['recovery-points']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['legal-holds']>[0],
  options?: Parameters<ReturnType<(typeof client)['legal-holds']>['recovery-points']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['legal-holds']>['recovery-points']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLegalHoldsLegalHoldIdRecoveryPointsQueryKey>
  >({
    queryKey: getLegalHoldsLegalHoldIdRecoveryPointsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['legal-holds'](params)['recovery-points'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useLegalHoldsLegalHoldIdRecoveryPoints<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['legal-holds']>['recovery-points']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['legal-holds']>['recovery-points']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['legal-holds']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['legal-holds']>['recovery-points']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLegalHoldsLegalHoldIdRecoveryPointsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['legal-holds']>['recovery-points']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getLegalHoldsLegalHoldIdRecoveryPointsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseLegalHoldsLegalHoldIdRecoveryPoints<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['legal-holds']>['recovery-points']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['legal-holds']>['recovery-points']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['legal-holds']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['legal-holds']>['recovery-points']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLegalHoldsLegalHoldIdRecoveryPointsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['legal-holds']>['recovery-points']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getLegalHoldsLegalHoldIdRecoveryPointsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getResourcesResourceArnRecoveryPointsIndexQueryKey(
  params: Parameters<typeof client.resources>[0],
  options?: Parameters<ReturnType<typeof client.resources>['recovery-points']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['resources', '/resources/{resourceArn}/recovery-points/', params, keyArgs] as const
}

export function getResourcesResourceArnRecoveryPointsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.resources>['recovery-points']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.resources>['recovery-points']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.resources>[0],
  options?: Parameters<ReturnType<typeof client.resources>['recovery-points']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.resources>['recovery-points']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getResourcesResourceArnRecoveryPointsIndexQueryKey>
  >({
    queryKey: getResourcesResourceArnRecoveryPointsIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .resources(params)
        ['recovery-points'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useResourcesResourceArnRecoveryPointsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.resources>['recovery-points']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.resources>['recovery-points']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.resources>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.resources>['recovery-points']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getResourcesResourceArnRecoveryPointsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.resources>['recovery-points']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getResourcesResourceArnRecoveryPointsIndexQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseResourcesResourceArnRecoveryPointsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.resources>['recovery-points']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.resources>['recovery-points']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.resources>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.resources>['recovery-points']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getResourcesResourceArnRecoveryPointsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.resources>['recovery-points']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getResourcesResourceArnRecoveryPointsIndexQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAuditReportJobsQueryKey(
  options?: Parameters<(typeof client.audit)['report-jobs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['audit', '/audit/report-jobs', keyArgs] as const
}

export function getAuditReportJobsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.audit)['report-jobs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.audit)['report-jobs']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.audit)['report-jobs']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.audit)['report-jobs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAuditReportJobsQueryKey>
  >({
    queryKey: getAuditReportJobsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.audit['report-jobs'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAuditReportJobs<
  TData = Extract<
    Awaited<ReturnType<(typeof client.audit)['report-jobs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.audit)['report-jobs']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.audit)['report-jobs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAuditReportJobsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.audit)['report-jobs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAuditReportJobsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAuditReportJobs<
  TData = Extract<
    Awaited<ReturnType<(typeof client.audit)['report-jobs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.audit)['report-jobs']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.audit)['report-jobs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAuditReportJobsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.audit)['report-jobs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAuditReportJobsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getRestoreJobsIndexQueryKey(
  options?: Parameters<(typeof client)['restore-jobs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['restore-jobs', '/restore-jobs/', keyArgs] as const
}

export function getRestoreJobsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['restore-jobs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['restore-jobs']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['restore-jobs']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['restore-jobs']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRestoreJobsIndexQueryKey>
  >({
    queryKey: getRestoreJobsIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['restore-jobs'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRestoreJobsIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['restore-jobs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['restore-jobs']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['restore-jobs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRestoreJobsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['restore-jobs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRestoreJobsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRestoreJobsIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['restore-jobs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['restore-jobs']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['restore-jobs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRestoreJobsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['restore-jobs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRestoreJobsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTagsResourceArnIndexQueryKey(
  params: Parameters<typeof client.tags>[0],
  options?: Parameters<ReturnType<typeof client.tags>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tags', '/tags/{resourceArn}/', params, keyArgs] as const
}

export function getTagsResourceArnIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: Parameters<ReturnType<typeof client.tags>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTagsResourceArnIndexQueryKey>
  >({
    queryKey: getTagsResourceArnIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tags(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTagsResourceArnIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagsResourceArnIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTagsResourceArnIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTagsResourceArnIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagsResourceArnIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTagsResourceArnIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutBackupJobsMutationKey() {
  return ['backup-jobs', '/backup-jobs', 'PUT'] as const
}

export function getPutBackupJobsMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['backup-jobs']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['backup-jobs']['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['backup-jobs']['put']>[0]
      options?: Parameters<(typeof client)['backup-jobs']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutBackupJobsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['backup-jobs'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutBackupJobs<
  TError = Exclude<Awaited<ReturnType<(typeof client)['backup-jobs']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['backup-jobs']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['backup-jobs']['put']>[0]
          options?: Parameters<(typeof client)['backup-jobs']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutBackupJobsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutCopyJobsMutationKey() {
  return ['copy-jobs', '/copy-jobs', 'PUT'] as const
}

export function getPutCopyJobsMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['copy-jobs']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['copy-jobs']['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['copy-jobs']['put']>[0]
      options?: Parameters<(typeof client)['copy-jobs']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCopyJobsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['copy-jobs'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCopyJobs<
  TError = Exclude<Awaited<ReturnType<(typeof client)['copy-jobs']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<(typeof client)['copy-jobs']['put']>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<(typeof client)['copy-jobs']['put']>[0]
          options?: Parameters<(typeof client)['copy-jobs']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutCopyJobsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAuditReportJobsReportPlanNameMutationKey() {
  return ['audit', '/audit/report-jobs/{reportPlanName}', 'POST'] as const
}

export function getPostAuditReportJobsReportPlanNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.audit)['report-jobs']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.audit)['report-jobs']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.audit)['report-jobs']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.audit)['report-jobs']>['post']>[0]
      options?: Parameters<ReturnType<(typeof client.audit)['report-jobs']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuditReportJobsReportPlanNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.audit['report-jobs'](params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAuditReportJobsReportPlanName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.audit)['report-jobs']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.audit)['report-jobs']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.audit)['report-jobs']>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.audit)['report-jobs']>['post']>[0]
          options?: Parameters<ReturnType<(typeof client.audit)['report-jobs']>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAuditReportJobsReportPlanNameMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutRestoreJobsMutationKey() {
  return ['restore-jobs', '/restore-jobs', 'PUT'] as const
}

export function getPutRestoreJobsMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['restore-jobs']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['restore-jobs']['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['restore-jobs']['put']>[0]
      options?: Parameters<(typeof client)['restore-jobs']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutRestoreJobsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['restore-jobs'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutRestoreJobs<
  TError = Exclude<Awaited<ReturnType<(typeof client)['restore-jobs']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['restore-jobs']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['restore-jobs']['put']>[0]
          options?: Parameters<(typeof client)['restore-jobs']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutRestoreJobsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostTagsResourceArnMutationKey() {
  return ['tags', '/tags/{resourceArn}', 'POST'] as const
}

export function getPostTagsResourceArnMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tags>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tags>['post']>[0]
      options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTagsResourceArnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tags(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.tags>['post']>[0]
          options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTagsResourceArnMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostUntagResourceArnMutationKey() {
  return ['untag', '/untag/{resourceArn}', 'POST'] as const
}

export function getPostUntagResourceArnMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.untag>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.untag>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.untag>['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.untag>['post']>[0]
      options?: Parameters<ReturnType<typeof client.untag>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUntagResourceArnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.untag(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUntagResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.untag>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.untag>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.untag>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.untag>['post']>[0]
          options?: Parameters<ReturnType<typeof client.untag>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUntagResourceArnMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
