import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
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

export function createBackupPlansIndex<
  TData = Extract<Awaited<ReturnType<typeof client.backup.plans.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.backup.plans.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.backup.plans.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getBackupPlansIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.backup.plans.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getBackupPlansIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPutBackupPlansIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.backup.plans.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.backup.plans.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.backup.plans.put>[0]
            options?: Parameters<typeof client.backup.plans.put>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutBackupPlansIndexMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createBackupPlansBackupPlanIdSelectionsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.backup.plans>['selections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.backup.plans>['selections']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.backup.plans>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.backup.plans>['selections']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBackupPlansBackupPlanIdSelectionsIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.backup.plans>['selections']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBackupPlansBackupPlanIdSelectionsIndexQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createPutBackupPlansBackupPlanIdSelectionsIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.backup.plans>['selections']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.backup.plans>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutBackupPlansBackupPlanIdSelectionsIndexMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createBackupVaultsBackupVaultName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['backup-vaults']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['backup-vaults']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['backup-vaults']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['backup-vaults']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBackupVaultsBackupVaultNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['backup-vaults']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBackupVaultsBackupVaultNameQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPutBackupVaultsBackupVaultName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['backup-vaults']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['backup-vaults']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutBackupVaultsBackupVaultNameMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteBackupVaultsBackupVaultName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['backup-vaults']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['backup-vaults']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteBackupVaultsBackupVaultNameMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createAuditFrameworks<
  TData = Extract<Awaited<ReturnType<typeof client.audit.frameworks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.audit.frameworks.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.audit.frameworks.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getAuditFrameworksQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.audit.frameworks.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAuditFrameworksQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostAuditFrameworks<
  TError = Exclude<Awaited<ReturnType<typeof client.audit.frameworks.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.audit.frameworks.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.audit.frameworks.post>[0]
            options?: Parameters<typeof client.audit.frameworks.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAuditFrameworksMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createLegalHoldsIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['legal-holds']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['legal-holds']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['legal-holds']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getLegalHoldsIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['legal-holds']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getLegalHoldsIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostLegalHoldsIndex<
  TError = Exclude<Awaited<ReturnType<(typeof client)['legal-holds']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostLegalHoldsIndexMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createAuditReportPlans<
  TData = Extract<
    Awaited<ReturnType<(typeof client.audit)['report-plans']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.audit)['report-plans']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.audit)['report-plans']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAuditReportPlansQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.audit)['report-plans']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAuditReportPlansQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostAuditReportPlans<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.audit)['report-plans']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAuditReportPlansMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostBackupPlansBackupPlanId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.backup.plans>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.backup.plans>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostBackupPlansBackupPlanIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteBackupPlansBackupPlanId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.backup.plans>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.backup.plans>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteBackupPlansBackupPlanIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createBackupPlansBackupPlanIdSelectionsSelectionId<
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
  params: () => Parameters<typeof client.backup.plans>[0],
  params2: () => Parameters<ReturnType<typeof client.backup.plans>['selections']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.backup.plans>['selections']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBackupPlansBackupPlanIdSelectionsSelectionIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.backup.plans>['selections']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBackupPlansBackupPlanIdSelectionsSelectionIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createDeleteBackupPlansBackupPlanIdSelectionsSelectionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.backup.plans>['selections']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.backup.plans>[0],
  params2: () => Parameters<ReturnType<typeof client.backup.plans>['selections']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteBackupPlansBackupPlanIdSelectionsSelectionIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createBackupVaultsBackupVaultNameAccessPolicy<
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
  params: () => Parameters<(typeof client)['backup-vaults']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['backup-vaults']>['access-policy']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBackupVaultsBackupVaultNameAccessPolicyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['backup-vaults']>['access-policy']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBackupVaultsBackupVaultNameAccessPolicyQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createPutBackupVaultsBackupVaultNameAccessPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['backup-vaults']>['access-policy']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['backup-vaults']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['backup-vaults']>['access-policy']['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client)['backup-vaults']>['access-policy']['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['backup-vaults']>['access-policy']['put']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutBackupVaultsBackupVaultNameAccessPolicyMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteBackupVaultsBackupVaultNameAccessPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['backup-vaults']>['access-policy']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['backup-vaults']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteBackupVaultsBackupVaultNameAccessPolicyMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPutBackupVaultsBackupVaultNameVaultLock<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['backup-vaults']>['vault-lock']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['backup-vaults']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['backup-vaults']>['vault-lock']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client)['backup-vaults']>['vault-lock']['put']>[0]
            options?: Parameters<
              ReturnType<(typeof client)['backup-vaults']>['vault-lock']['put']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutBackupVaultsBackupVaultNameVaultLockMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteBackupVaultsBackupVaultNameVaultLock<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['backup-vaults']>['vault-lock']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['backup-vaults']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['backup-vaults']>['vault-lock']['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client)['backup-vaults']>['vault-lock']['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['backup-vaults']>['vault-lock']['delete']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteBackupVaultsBackupVaultNameVaultLockMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createBackupVaultsBackupVaultNameNotificationConfiguration<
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
  params: () => Parameters<(typeof client)['backup-vaults']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['backup-vaults']>['notification-configuration']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBackupVaultsBackupVaultNameNotificationConfigurationQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createPutBackupVaultsBackupVaultNameNotificationConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['backup-vaults']>['notification-configuration']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['backup-vaults']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPutBackupVaultsBackupVaultNameNotificationConfigurationMutationOptions<
        TError,
        TOnMutateResult
      >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteBackupVaultsBackupVaultNameNotificationConfiguration<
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
  params: () => Parameters<(typeof client)['backup-vaults']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getDeleteBackupVaultsBackupVaultNameNotificationConfigurationMutationOptions<
        TError,
        TOnMutateResult
      >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createAuditFrameworksFrameworkName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.audit.frameworks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.audit.frameworks>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.audit.frameworks>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.audit.frameworks>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAuditFrameworksFrameworkNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.audit.frameworks>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAuditFrameworksFrameworkNameQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPutAuditFrameworksFrameworkName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.audit.frameworks>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.audit.frameworks>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutAuditFrameworksFrameworkNameMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteAuditFrameworksFrameworkName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.audit.frameworks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.audit.frameworks>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAuditFrameworksFrameworkNameMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createBackupVaultsBackupVaultNameRecoveryPointsRecoveryPointArn<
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
  params: () => Parameters<(typeof client)['backup-vaults']>[0],
  params2: () => Parameters<ReturnType<(typeof client)['backup-vaults']>['recovery-points']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['backup-vaults']>['recovery-points']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBackupVaultsBackupVaultNameRecoveryPointsRecoveryPointArnQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createPostBackupVaultsBackupVaultNameRecoveryPointsRecoveryPointArn<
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
  params: () => Parameters<(typeof client)['backup-vaults']>[0],
  params2: () => Parameters<ReturnType<(typeof client)['backup-vaults']>['recovery-points']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostBackupVaultsBackupVaultNameRecoveryPointsRecoveryPointArnMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteBackupVaultsBackupVaultNameRecoveryPointsRecoveryPointArn<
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
  params: () => Parameters<(typeof client)['backup-vaults']>[0],
  params2: () => Parameters<ReturnType<(typeof client)['backup-vaults']>['recovery-points']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client)['backup-vaults']>['recovery-points']
                >['delete']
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getDeleteBackupVaultsBackupVaultNameRecoveryPointsRecoveryPointArnMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createAuditReportPlansReportPlanName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.audit)['report-plans']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.audit)['report-plans']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.audit)['report-plans']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.audit)['report-plans']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAuditReportPlansReportPlanNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.audit)['report-plans']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAuditReportPlansReportPlanNameQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPutAuditReportPlansReportPlanName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.audit)['report-plans']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.audit)['report-plans']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutAuditReportPlansReportPlanNameMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteAuditReportPlansReportPlanName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.audit)['report-plans']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.audit)['report-plans']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAuditReportPlansReportPlanNameMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createBackupJobsBackupJobId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['backup-jobs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['backup-jobs']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['backup-jobs']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['backup-jobs']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBackupJobsBackupJobIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['backup-jobs']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBackupJobsBackupJobIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostBackupJobsBackupJobId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['backup-jobs']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['backup-jobs']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostBackupJobsBackupJobIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createCopyJobsCopyJobId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['copy-jobs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['copy-jobs']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['copy-jobs']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['copy-jobs']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCopyJobsCopyJobIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['copy-jobs']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCopyJobsCopyJobIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createGlobalSettings<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['global-settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['global-settings']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['global-settings']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGlobalSettingsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['global-settings']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getGlobalSettingsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPutGlobalSettings<
  TError = Exclude<Awaited<ReturnType<(typeof client)['global-settings']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutGlobalSettingsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createResourcesResourceArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.resources>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.resources>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.resources>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.resources>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getResourcesResourceArnQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.resources>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getResourcesResourceArnQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createAccountSettings<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['account-settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['account-settings']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['account-settings']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAccountSettingsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['account-settings']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAccountSettingsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPutAccountSettings<
  TError = Exclude<Awaited<ReturnType<(typeof client)['account-settings']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutAccountSettingsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createAuditReportJobsReportJobId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.audit)['report-jobs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.audit)['report-jobs']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.audit)['report-jobs']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.audit)['report-jobs']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAuditReportJobsReportJobIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.audit)['report-jobs']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAuditReportJobsReportJobIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRestoreJobsRestoreJobId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['restore-jobs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['restore-jobs']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['restore-jobs']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['restore-jobs']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRestoreJobsRestoreJobIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['restore-jobs']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRestoreJobsRestoreJobIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostBackupVaultsBackupVaultNameRecoveryPointsRecoveryPointArnDisassociate<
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
  params: () => Parameters<(typeof client)['backup-vaults']>[0],
  params2: () => Parameters<ReturnType<(typeof client)['backup-vaults']>['recovery-points']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostBackupVaultsBackupVaultNameRecoveryPointsRecoveryPointArnDisassociateMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteBackupVaultsBackupVaultNameRecoveryPointsRecoveryPointArnParentAssociation<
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
  params: () => Parameters<(typeof client)['backup-vaults']>[0],
  params2: () => Parameters<ReturnType<(typeof client)['backup-vaults']>['recovery-points']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getDeleteBackupVaultsBackupVaultNameRecoveryPointsRecoveryPointArnParentAssociationMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createBackupPlansBackupPlanIdToTemplateIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.backup.plans>['toTemplate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.backup.plans>['toTemplate']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.backup.plans>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.backup.plans>['toTemplate']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBackupPlansBackupPlanIdToTemplateIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.backup.plans>['toTemplate']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBackupPlansBackupPlanIdToTemplateIndexQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createBackupPlansBackupPlanIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.backup.plans>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.backup.plans>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.backup.plans>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.backup.plans>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBackupPlansBackupPlanIdIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.backup.plans>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBackupPlansBackupPlanIdIndexQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostBackupTemplateJsonToPlan<
  TError = Exclude<
    Awaited<ReturnType<typeof client.backup.template.json.toPlan.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostBackupTemplateJsonToPlanMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createBackupTemplatePlansTemplateIdToPlan<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.backup.template.plans>['toPlan']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.backup.template.plans>['toPlan']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.backup.template.plans>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.backup.template.plans>['toPlan']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBackupTemplatePlansTemplateIdToPlanQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.backup.template.plans>['toPlan']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBackupTemplatePlansTemplateIdToPlanQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createLegalHoldsLegalHoldIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['legal-holds']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['legal-holds']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['legal-holds']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['legal-holds']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getLegalHoldsLegalHoldIdIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['legal-holds']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getLegalHoldsLegalHoldIdIndexQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createBackupVaultsBackupVaultNameRecoveryPointsRecoveryPointArnRestoreMetadata<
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
  params: () => Parameters<(typeof client)['backup-vaults']>[0],
  params2: () => Parameters<ReturnType<(typeof client)['backup-vaults']>['recovery-points']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBackupVaultsBackupVaultNameRecoveryPointsRecoveryPointArnRestoreMetadataQueryOptions<
        TData,
        TError
      >(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createSupportedResourceTypes<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['supported-resource-types']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['supported-resource-types']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['supported-resource-types']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSupportedResourceTypesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['supported-resource-types']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSupportedResourceTypesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createBackupJobsIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['backup-jobs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['backup-jobs']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['backup-jobs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBackupJobsIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['backup-jobs']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getBackupJobsIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createBackupTemplatePlans<
  TData = Extract<
    Awaited<ReturnType<typeof client.backup.template.plans.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.backup.template.plans.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.backup.template.plans.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBackupTemplatePlansQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.backup.template.plans.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getBackupTemplatePlansQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createBackupPlansBackupPlanIdVersionsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.backup.plans>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.backup.plans>['versions']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.backup.plans>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.backup.plans>['versions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBackupPlansBackupPlanIdVersionsIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.backup.plans>['versions']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBackupPlansBackupPlanIdVersionsIndexQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createBackupVaultsIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['backup-vaults']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['backup-vaults']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['backup-vaults']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBackupVaultsIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['backup-vaults']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getBackupVaultsIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createCopyJobsIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['copy-jobs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['copy-jobs']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['copy-jobs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCopyJobsIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['copy-jobs']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCopyJobsIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createResourcesIndex<
  TData = Extract<Awaited<ReturnType<typeof client.resources.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.resources.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.resources.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getResourcesIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.resources.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getResourcesIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createBackupVaultsBackupVaultNameRecoveryPointsIndex<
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
  params: () => Parameters<(typeof client)['backup-vaults']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['backup-vaults']>['recovery-points']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBackupVaultsBackupVaultNameRecoveryPointsIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['backup-vaults']>['recovery-points']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBackupVaultsBackupVaultNameRecoveryPointsIndexQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createLegalHoldsLegalHoldIdRecoveryPoints<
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
  params: () => Parameters<(typeof client)['legal-holds']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['legal-holds']>['recovery-points']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getLegalHoldsLegalHoldIdRecoveryPointsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['legal-holds']>['recovery-points']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getLegalHoldsLegalHoldIdRecoveryPointsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createResourcesResourceArnRecoveryPointsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.resources>['recovery-points']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.resources>['recovery-points']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.resources>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.resources>['recovery-points']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getResourcesResourceArnRecoveryPointsIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.resources>['recovery-points']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getResourcesResourceArnRecoveryPointsIndexQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createAuditReportJobs<
  TData = Extract<
    Awaited<ReturnType<(typeof client.audit)['report-jobs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.audit)['report-jobs']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.audit)['report-jobs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAuditReportJobsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.audit)['report-jobs']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAuditReportJobsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createRestoreJobsIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['restore-jobs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['restore-jobs']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['restore-jobs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRestoreJobsIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['restore-jobs']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRestoreJobsIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createTagsResourceArnIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.tags>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTagsResourceArnIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getTagsResourceArnIndexQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPutBackupJobs<
  TError = Exclude<Awaited<ReturnType<(typeof client)['backup-jobs']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutBackupJobsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPutCopyJobs<
  TError = Exclude<Awaited<ReturnType<(typeof client)['copy-jobs']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['copy-jobs']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['copy-jobs']['put']>[0]
            options?: Parameters<(typeof client)['copy-jobs']['put']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutCopyJobsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostAuditReportJobsReportPlanName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.audit)['report-jobs']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.audit)['report-jobs']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAuditReportJobsReportPlanNameMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPutRestoreJobs<
  TError = Exclude<Awaited<ReturnType<(typeof client)['restore-jobs']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutRestoreJobsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.tags>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostTagsResourceArnMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostUntagResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.untag>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.untag>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostUntagResourceArnMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
