import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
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

export function getGetBackupPlansIndexKey(options?: Parameters<typeof client.backup.plans.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['backup', '/backup/plans/', keyArgs] as const
}

export function useGetBackupPlansIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.backup.plans.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.backup.plans.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.backup.plans.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBackupPlansIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.backup.plans.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.backup.plans.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBackupPlansIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.backup.plans.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.backup.plans.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.backup.plans.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBackupPlansIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.backup.plans.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.backup.plans.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutBackupPlansIndexKey() {
  return ['backup', '/backup/plans/', 'PUT'] as const
}

export function usePutBackupPlansIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.backup.plans.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.backup.plans.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.backup.plans.put>[0]
      options?: Parameters<typeof client.backup.plans.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutBackupPlansIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.backup.plans.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.backup.plans.put>[0]
        options?: Parameters<typeof client.backup.plans.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.backup.plans.put>[0]
            options?: Parameters<typeof client.backup.plans.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.backup.plans.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBackupPlansBackupPlanIdSelectionsIndexKey(
  params: Parameters<typeof client.backup.plans>[0],
  options?: Parameters<ReturnType<typeof client.backup.plans>['selections']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['backup', '/backup/plans/{backupPlanId}/selections/', params, keyArgs] as const
}

export function useGetBackupPlansBackupPlanIdSelectionsIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.backup.plans>['selections']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.backup.plans>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.backup.plans>['selections']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.backup.plans>['selections']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBackupPlansBackupPlanIdSelectionsIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.backup.plans>['selections']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.backup.plans(params).selections.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBackupPlansBackupPlanIdSelectionsIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.backup.plans>['selections']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.backup.plans>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.backup.plans>['selections']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.backup.plans>['selections']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBackupPlansBackupPlanIdSelectionsIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.backup.plans>['selections']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.backup.plans(params).selections.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutBackupPlansBackupPlanIdSelectionsIndexKey() {
  return ['backup', '/backup/plans/{backupPlanId}/selections/', 'PUT'] as const
}

export function usePutBackupPlansBackupPlanIdSelectionsIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.backup.plans>['selections']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.backup.plans>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.backup.plans>['selections']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.backup.plans>['selections']['put']>[0]
        options?: Parameters<ReturnType<typeof client.backup.plans>['selections']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutBackupPlansBackupPlanIdSelectionsIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.backup.plans>['selections']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.backup.plans>['selections']['put']>[0]
        options?: Parameters<ReturnType<typeof client.backup.plans>['selections']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.backup.plans>['selections']['put']>[0]
            options?: Parameters<ReturnType<typeof client.backup.plans>['selections']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.backup
          .plans(params)
          .selections.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBackupVaultsBackupVaultNameKey(
  params: Parameters<(typeof client)['backup-vaults']>[0],
) {
  return ['backup-vaults', '/backup-vaults/{backupVaultName}', params] as const
}

export function useGetBackupVaultsBackupVaultName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['backup-vaults']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['backup-vaults']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['backup-vaults']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['backup-vaults']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBackupVaultsBackupVaultNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['backup-vaults']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['backup-vaults'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBackupVaultsBackupVaultName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['backup-vaults']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['backup-vaults']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['backup-vaults']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['backup-vaults']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBackupVaultsBackupVaultNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['backup-vaults']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['backup-vaults'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutBackupVaultsBackupVaultNameKey() {
  return ['backup-vaults', '/backup-vaults/{backupVaultName}', 'PUT'] as const
}

export function usePutBackupVaultsBackupVaultName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['backup-vaults']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['backup-vaults']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['backup-vaults']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['backup-vaults']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['backup-vaults']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutBackupVaultsBackupVaultNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['backup-vaults']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['backup-vaults']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['backup-vaults']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['backup-vaults']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client)['backup-vaults']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['backup-vaults'](params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteBackupVaultsBackupVaultNameKey() {
  return ['backup-vaults', '/backup-vaults/{backupVaultName}', 'DELETE'] as const
}

export function useDeleteBackupVaultsBackupVaultName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['backup-vaults']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['backup-vaults']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['backup-vaults']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['backup-vaults']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['backup-vaults']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteBackupVaultsBackupVaultNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['backup-vaults']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['backup-vaults']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['backup-vaults']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client)['backup-vaults']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['backup-vaults']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client['backup-vaults'](params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAuditFrameworksKey(
  options?: Parameters<typeof client.audit.frameworks.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['audit', '/audit/frameworks', keyArgs] as const
}

export function useGetAuditFrameworks<
  TError = Exclude<Awaited<ReturnType<typeof client.audit.frameworks.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.audit.frameworks.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.audit.frameworks.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAuditFrameworksKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.audit.frameworks.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.audit.frameworks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAuditFrameworks<
  TError = Exclude<Awaited<ReturnType<typeof client.audit.frameworks.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.audit.frameworks.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.audit.frameworks.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAuditFrameworksKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.audit.frameworks.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.audit.frameworks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAuditFrameworksKey() {
  return ['audit', '/audit/frameworks', 'POST'] as const
}

export function usePostAuditFrameworks<
  TError = Exclude<Awaited<ReturnType<typeof client.audit.frameworks.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.audit.frameworks.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.audit.frameworks.post>[0]
      options?: Parameters<typeof client.audit.frameworks.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAuditFrameworksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.audit.frameworks.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.audit.frameworks.post>[0]
        options?: Parameters<typeof client.audit.frameworks.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.audit.frameworks.post>[0]
            options?: Parameters<typeof client.audit.frameworks.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.audit.frameworks.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetLegalHoldsIndexKey(
  options?: Parameters<(typeof client)['legal-holds']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['legal-holds', '/legal-holds/', keyArgs] as const
}

export function useGetLegalHoldsIndex<
  TError = Exclude<Awaited<ReturnType<(typeof client)['legal-holds']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['legal-holds']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['legal-holds']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLegalHoldsIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<(typeof client)['legal-holds']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['legal-holds'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLegalHoldsIndex<
  TError = Exclude<Awaited<ReturnType<(typeof client)['legal-holds']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['legal-holds']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['legal-holds']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLegalHoldsIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<(typeof client)['legal-holds']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['legal-holds'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostLegalHoldsIndexKey() {
  return ['legal-holds', '/legal-holds/', 'POST'] as const
}

export function usePostLegalHoldsIndex<
  TError = Exclude<Awaited<ReturnType<(typeof client)['legal-holds']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['legal-holds']['post']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['legal-holds']['post']>[0]
      options?: Parameters<(typeof client)['legal-holds']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostLegalHoldsIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<(typeof client)['legal-holds']['post']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['legal-holds']['post']>[0]
        options?: Parameters<(typeof client)['legal-holds']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['legal-holds']['post']>[0]
            options?: Parameters<(typeof client)['legal-holds']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['legal-holds'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAuditReportPlansKey(
  options?: Parameters<(typeof client.audit)['report-plans']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['audit', '/audit/report-plans', keyArgs] as const
}

export function useGetAuditReportPlans<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.audit)['report-plans']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.audit)['report-plans']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.audit)['report-plans']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAuditReportPlansKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.audit)['report-plans']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.audit['report-plans'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAuditReportPlans<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.audit)['report-plans']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.audit)['report-plans']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.audit)['report-plans']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAuditReportPlansKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.audit)['report-plans']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.audit['report-plans'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAuditReportPlansKey() {
  return ['audit', '/audit/report-plans', 'POST'] as const
}

export function usePostAuditReportPlans<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.audit)['report-plans']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.audit)['report-plans']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.audit)['report-plans']['post']>[0]
      options?: Parameters<(typeof client.audit)['report-plans']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAuditReportPlansKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.audit)['report-plans']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.audit)['report-plans']['post']>[0]
        options?: Parameters<(typeof client.audit)['report-plans']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.audit)['report-plans']['post']>[0]
            options?: Parameters<(typeof client.audit)['report-plans']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.audit['report-plans'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostBackupPlansBackupPlanIdKey() {
  return ['backup', '/backup/plans/{backupPlanId}', 'POST'] as const
}

export function usePostBackupPlansBackupPlanId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.backup.plans>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.backup.plans>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.backup.plans>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.backup.plans>['post']>[0]
        options?: Parameters<ReturnType<typeof client.backup.plans>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBackupPlansBackupPlanIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.backup.plans>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.backup.plans>['post']>[0]
        options?: Parameters<ReturnType<typeof client.backup.plans>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.backup.plans>['post']>[0]
            options?: Parameters<ReturnType<typeof client.backup.plans>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.backup.plans(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteBackupPlansBackupPlanIdKey() {
  return ['backup', '/backup/plans/{backupPlanId}', 'DELETE'] as const
}

export function useDeleteBackupPlansBackupPlanId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.backup.plans>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.backup.plans>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.backup.plans>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.backup.plans>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.backup.plans>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteBackupPlansBackupPlanIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.backup.plans>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.backup.plans>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.backup.plans>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.backup.plans>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.backup.plans>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.backup.plans(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBackupPlansBackupPlanIdSelectionsSelectionIdKey(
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

export function useGetBackupPlansBackupPlanIdSelectionsSelectionId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.backup.plans>['selections']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.backup.plans>['selections']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBackupPlansBackupPlanIdSelectionsSelectionIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.backup.plans>['selections']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.backup
          .plans(params)
          .selections(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBackupPlansBackupPlanIdSelectionsSelectionId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.backup.plans>['selections']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.backup.plans>['selections']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBackupPlansBackupPlanIdSelectionsSelectionIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.backup.plans>['selections']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.backup
          .plans(params)
          .selections(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteBackupPlansBackupPlanIdSelectionsSelectionIdKey() {
  return ['backup', '/backup/plans/{backupPlanId}/selections/{selectionId}', 'DELETE'] as const
}

export function useDeleteBackupPlansBackupPlanIdSelectionsSelectionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.backup.plans>['selections']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.backup.plans>[0],
  params2: Parameters<ReturnType<typeof client.backup.plans>['selections']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.backup.plans>['selections']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.backup.plans>['selections']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.backup.plans>['selections']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteBackupPlansBackupPlanIdSelectionsSelectionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.backup.plans>['selections']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.backup.plans>['selections']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.backup.plans>['selections']>['delete']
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
              ReturnType<ReturnType<typeof client.backup.plans>['selections']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.backup.plans>['selections']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.backup
          .plans(params)
          .selections(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBackupVaultsBackupVaultNameAccessPolicyKey(
  params: Parameters<(typeof client)['backup-vaults']>[0],
) {
  return ['backup-vaults', '/backup-vaults/{backupVaultName}/access-policy', params] as const
}

export function useGetBackupVaultsBackupVaultNameAccessPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['backup-vaults']>['access-policy']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['backup-vaults']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['backup-vaults']>['access-policy']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['backup-vaults']>['access-policy']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBackupVaultsBackupVaultNameAccessPolicyKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['backup-vaults']>['access-policy']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['backup-vaults'](params)['access-policy'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBackupVaultsBackupVaultNameAccessPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['backup-vaults']>['access-policy']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['backup-vaults']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['backup-vaults']>['access-policy']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['backup-vaults']>['access-policy']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBackupVaultsBackupVaultNameAccessPolicyKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['backup-vaults']>['access-policy']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['backup-vaults'](params)['access-policy'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutBackupVaultsBackupVaultNameAccessPolicyKey() {
  return ['backup-vaults', '/backup-vaults/{backupVaultName}/access-policy', 'PUT'] as const
}

export function usePutBackupVaultsBackupVaultNameAccessPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['backup-vaults']>['access-policy']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['backup-vaults']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['backup-vaults']>['access-policy']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['backup-vaults']>['access-policy']['put']>[0]
        options?: Parameters<
          ReturnType<(typeof client)['backup-vaults']>['access-policy']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutBackupVaultsBackupVaultNameAccessPolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['backup-vaults']>['access-policy']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['backup-vaults']>['access-policy']['put']>[0]
        options?: Parameters<
          ReturnType<(typeof client)['backup-vaults']>['access-policy']['put']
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
              ReturnType<(typeof client)['backup-vaults']>['access-policy']['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['backup-vaults']>['access-policy']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['backup-vaults'](params)['access-policy'].put(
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

export function getDeleteBackupVaultsBackupVaultNameAccessPolicyKey() {
  return ['backup-vaults', '/backup-vaults/{backupVaultName}/access-policy', 'DELETE'] as const
}

export function useDeleteBackupVaultsBackupVaultNameAccessPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['backup-vaults']>['access-policy']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['backup-vaults']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['backup-vaults']>['access-policy']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['backup-vaults']>['access-policy']['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['backup-vaults']>['access-policy']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteBackupVaultsBackupVaultNameAccessPolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['backup-vaults']>['access-policy']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['backup-vaults']>['access-policy']['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['backup-vaults']>['access-policy']['delete']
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
              ReturnType<(typeof client)['backup-vaults']>['access-policy']['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['backup-vaults']>['access-policy']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['backup-vaults'](params)['access-policy'].delete(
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

export function getPutBackupVaultsBackupVaultNameVaultLockKey() {
  return ['backup-vaults', '/backup-vaults/{backupVaultName}/vault-lock', 'PUT'] as const
}

export function usePutBackupVaultsBackupVaultNameVaultLock<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['backup-vaults']>['vault-lock']['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['backup-vaults']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['backup-vaults']>['vault-lock']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['backup-vaults']>['vault-lock']['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['backup-vaults']>['vault-lock']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutBackupVaultsBackupVaultNameVaultLockKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['backup-vaults']>['vault-lock']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['backup-vaults']>['vault-lock']['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['backup-vaults']>['vault-lock']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['backup-vaults']>['vault-lock']['put']>[0]
            options?: Parameters<
              ReturnType<(typeof client)['backup-vaults']>['vault-lock']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['backup-vaults'](params)['vault-lock'].put(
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

export function getDeleteBackupVaultsBackupVaultNameVaultLockKey() {
  return ['backup-vaults', '/backup-vaults/{backupVaultName}/vault-lock', 'DELETE'] as const
}

export function useDeleteBackupVaultsBackupVaultNameVaultLock<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['backup-vaults']>['vault-lock']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['backup-vaults']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['backup-vaults']>['vault-lock']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['backup-vaults']>['vault-lock']['delete']>[0]
        options?: Parameters<
          ReturnType<(typeof client)['backup-vaults']>['vault-lock']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteBackupVaultsBackupVaultNameVaultLockKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['backup-vaults']>['vault-lock']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['backup-vaults']>['vault-lock']['delete']>[0]
        options?: Parameters<
          ReturnType<(typeof client)['backup-vaults']>['vault-lock']['delete']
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
              ReturnType<(typeof client)['backup-vaults']>['vault-lock']['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['backup-vaults']>['vault-lock']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['backup-vaults'](params)['vault-lock'].delete(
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

export function getGetBackupVaultsBackupVaultNameNotificationConfigurationKey(
  params: Parameters<(typeof client)['backup-vaults']>[0],
) {
  return [
    'backup-vaults',
    '/backup-vaults/{backupVaultName}/notification-configuration',
    params,
  ] as const
}

export function useGetBackupVaultsBackupVaultNameNotificationConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['backup-vaults']>['notification-configuration']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['backup-vaults']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['backup-vaults']>['notification-configuration']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['backup-vaults']>['notification-configuration']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBackupVaultsBackupVaultNameNotificationConfigurationKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['backup-vaults']>['notification-configuration']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['backup-vaults'](params)['notification-configuration'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBackupVaultsBackupVaultNameNotificationConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['backup-vaults']>['notification-configuration']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['backup-vaults']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['backup-vaults']>['notification-configuration']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['backup-vaults']>['notification-configuration']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBackupVaultsBackupVaultNameNotificationConfigurationKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['backup-vaults']>['notification-configuration']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['backup-vaults'](params)['notification-configuration'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutBackupVaultsBackupVaultNameNotificationConfigurationKey() {
  return [
    'backup-vaults',
    '/backup-vaults/{backupVaultName}/notification-configuration',
    'PUT',
  ] as const
}

export function usePutBackupVaultsBackupVaultNameNotificationConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['backup-vaults']>['notification-configuration']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['backup-vaults']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['backup-vaults']>['notification-configuration']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['backup-vaults']>['notification-configuration']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['backup-vaults']>['notification-configuration']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutBackupVaultsBackupVaultNameNotificationConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['backup-vaults']>['notification-configuration']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['backup-vaults']>['notification-configuration']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['backup-vaults']>['notification-configuration']['put']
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
              ReturnType<(typeof client)['backup-vaults']>['notification-configuration']['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['backup-vaults']>['notification-configuration']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['backup-vaults'](params)[
          'notification-configuration'
        ].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteBackupVaultsBackupVaultNameNotificationConfigurationKey() {
  return [
    'backup-vaults',
    '/backup-vaults/{backupVaultName}/notification-configuration',
    'DELETE',
  ] as const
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
>(
  params: Parameters<(typeof client)['backup-vaults']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['backup-vaults']>['notification-configuration']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['backup-vaults']>['notification-configuration']['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['backup-vaults']>['notification-configuration']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteBackupVaultsBackupVaultNameNotificationConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['backup-vaults']>['notification-configuration']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['backup-vaults']>['notification-configuration']['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['backup-vaults']>['notification-configuration']['delete']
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
              ReturnType<(typeof client)['backup-vaults']>['notification-configuration']['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['backup-vaults']>['notification-configuration']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['backup-vaults'](params)[
          'notification-configuration'
        ].delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAuditFrameworksFrameworkNameKey(
  params: Parameters<typeof client.audit.frameworks>[0],
) {
  return ['audit', '/audit/frameworks/{frameworkName}', params] as const
}

export function useGetAuditFrameworksFrameworkName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.audit.frameworks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.audit.frameworks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.audit.frameworks>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.audit.frameworks>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAuditFrameworksFrameworkNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.audit.frameworks>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.audit.frameworks(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAuditFrameworksFrameworkName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.audit.frameworks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.audit.frameworks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.audit.frameworks>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.audit.frameworks>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAuditFrameworksFrameworkNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.audit.frameworks>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.audit.frameworks(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutAuditFrameworksFrameworkNameKey() {
  return ['audit', '/audit/frameworks/{frameworkName}', 'PUT'] as const
}

export function usePutAuditFrameworksFrameworkName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.audit.frameworks>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.audit.frameworks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.audit.frameworks>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.audit.frameworks>['put']>[0]
        options?: Parameters<ReturnType<typeof client.audit.frameworks>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAuditFrameworksFrameworkNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.audit.frameworks>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.audit.frameworks>['put']>[0]
        options?: Parameters<ReturnType<typeof client.audit.frameworks>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.audit.frameworks>['put']>[0]
            options?: Parameters<ReturnType<typeof client.audit.frameworks>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.audit.frameworks(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAuditFrameworksFrameworkNameKey() {
  return ['audit', '/audit/frameworks/{frameworkName}', 'DELETE'] as const
}

export function useDeleteAuditFrameworksFrameworkName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.audit.frameworks>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.audit.frameworks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.audit.frameworks>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.audit.frameworks>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.audit.frameworks>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAuditFrameworksFrameworkNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.audit.frameworks>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.audit.frameworks>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.audit.frameworks>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.audit.frameworks>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.audit.frameworks>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.audit.frameworks(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBackupVaultsBackupVaultNameRecoveryPointsRecoveryPointArnKey(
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

export function useGetBackupVaultsBackupVaultNameRecoveryPointsRecoveryPointArn<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['backup-vaults']>['recovery-points']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['backup-vaults']>['recovery-points']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBackupVaultsBackupVaultNameRecoveryPointsRecoveryPointArnKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['backup-vaults']>['recovery-points']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['backup-vaults'](params)
          ['recovery-points'](params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBackupVaultsBackupVaultNameRecoveryPointsRecoveryPointArn<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['backup-vaults']>['recovery-points']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['backup-vaults']>['recovery-points']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBackupVaultsBackupVaultNameRecoveryPointsRecoveryPointArnKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['backup-vaults']>['recovery-points']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['backup-vaults'](params)
          ['recovery-points'](params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostBackupVaultsBackupVaultNameRecoveryPointsRecoveryPointArnKey() {
  return [
    'backup-vaults',
    '/backup-vaults/{backupVaultName}/recovery-points/{recoveryPointArn}',
    'POST',
  ] as const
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
>(
  params: Parameters<(typeof client)['backup-vaults']>[0],
  params2: Parameters<ReturnType<(typeof client)['backup-vaults']>['recovery-points']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['backup-vaults']>['recovery-points']>['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client)['backup-vaults']>['recovery-points']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['backup-vaults']>['recovery-points']>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBackupVaultsBackupVaultNameRecoveryPointsRecoveryPointArnKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['backup-vaults']>['recovery-points']>['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client)['backup-vaults']>['recovery-points']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['backup-vaults']>['recovery-points']>['post']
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
              ReturnType<ReturnType<(typeof client)['backup-vaults']>['recovery-points']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['backup-vaults']>['recovery-points']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['backup-vaults'](params)
          ['recovery-points'](params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteBackupVaultsBackupVaultNameRecoveryPointsRecoveryPointArnKey() {
  return [
    'backup-vaults',
    '/backup-vaults/{backupVaultName}/recovery-points/{recoveryPointArn}',
    'DELETE',
  ] as const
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
>(
  params: Parameters<(typeof client)['backup-vaults']>[0],
  params2: Parameters<ReturnType<(typeof client)['backup-vaults']>['recovery-points']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['backup-vaults']>['recovery-points']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client)['backup-vaults']>['recovery-points']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['backup-vaults']>['recovery-points']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteBackupVaultsBackupVaultNameRecoveryPointsRecoveryPointArnKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['backup-vaults']>['recovery-points']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client)['backup-vaults']>['recovery-points']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['backup-vaults']>['recovery-points']>['delete']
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
              ReturnType<ReturnType<(typeof client)['backup-vaults']>['recovery-points']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['backup-vaults']>['recovery-points']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['backup-vaults'](params)
          ['recovery-points'](params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAuditReportPlansReportPlanNameKey(
  params: Parameters<(typeof client.audit)['report-plans']>[0],
) {
  return ['audit', '/audit/report-plans/{reportPlanName}', params] as const
}

export function useGetAuditReportPlansReportPlanName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.audit)['report-plans']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.audit)['report-plans']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.audit)['report-plans']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.audit)['report-plans']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAuditReportPlansReportPlanNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.audit)['report-plans']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.audit['report-plans'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAuditReportPlansReportPlanName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.audit)['report-plans']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.audit)['report-plans']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.audit)['report-plans']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.audit)['report-plans']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAuditReportPlansReportPlanNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.audit)['report-plans']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.audit['report-plans'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutAuditReportPlansReportPlanNameKey() {
  return ['audit', '/audit/report-plans/{reportPlanName}', 'PUT'] as const
}

export function usePutAuditReportPlansReportPlanName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.audit)['report-plans']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.audit)['report-plans']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.audit)['report-plans']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.audit)['report-plans']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.audit)['report-plans']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAuditReportPlansReportPlanNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.audit)['report-plans']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.audit)['report-plans']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.audit)['report-plans']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.audit)['report-plans']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.audit)['report-plans']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.audit['report-plans'](params).put(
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

export function getDeleteAuditReportPlansReportPlanNameKey() {
  return ['audit', '/audit/report-plans/{reportPlanName}', 'DELETE'] as const
}

export function useDeleteAuditReportPlansReportPlanName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.audit)['report-plans']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.audit)['report-plans']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.audit)['report-plans']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.audit)['report-plans']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.audit)['report-plans']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAuditReportPlansReportPlanNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.audit)['report-plans']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.audit)['report-plans']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.audit)['report-plans']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.audit)['report-plans']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.audit)['report-plans']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.audit['report-plans'](params).delete(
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

export function getGetBackupJobsBackupJobIdKey(
  params: Parameters<(typeof client)['backup-jobs']>[0],
) {
  return ['backup-jobs', '/backup-jobs/{backupJobId}', params] as const
}

export function useGetBackupJobsBackupJobId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['backup-jobs']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['backup-jobs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['backup-jobs']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['backup-jobs']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBackupJobsBackupJobIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['backup-jobs']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['backup-jobs'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBackupJobsBackupJobId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['backup-jobs']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['backup-jobs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['backup-jobs']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['backup-jobs']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBackupJobsBackupJobIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['backup-jobs']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['backup-jobs'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostBackupJobsBackupJobIdKey() {
  return ['backup-jobs', '/backup-jobs/{backupJobId}', 'POST'] as const
}

export function usePostBackupJobsBackupJobId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['backup-jobs']>['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['backup-jobs']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['backup-jobs']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['backup-jobs']>['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['backup-jobs']>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBackupJobsBackupJobIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['backup-jobs']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['backup-jobs']>['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['backup-jobs']>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client)['backup-jobs']>['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['backup-jobs']>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['backup-jobs'](params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCopyJobsCopyJobIdKey(params: Parameters<(typeof client)['copy-jobs']>[0]) {
  return ['copy-jobs', '/copy-jobs/{copyJobId}', params] as const
}

export function useGetCopyJobsCopyJobId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['copy-jobs']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['copy-jobs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['copy-jobs']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['copy-jobs']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCopyJobsCopyJobIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['copy-jobs']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['copy-jobs'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCopyJobsCopyJobId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['copy-jobs']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['copy-jobs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['copy-jobs']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['copy-jobs']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCopyJobsCopyJobIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['copy-jobs']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['copy-jobs'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGlobalSettingsKey() {
  return ['global-settings', '/global-settings'] as const
}

export function useGetGlobalSettings<
  TError = Exclude<Awaited<ReturnType<(typeof client)['global-settings']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['global-settings']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['global-settings']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetGlobalSettingsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['global-settings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['global-settings'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGlobalSettings<
  TError = Exclude<Awaited<ReturnType<(typeof client)['global-settings']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['global-settings']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['global-settings']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetGlobalSettingsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['global-settings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['global-settings'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutGlobalSettingsKey() {
  return ['global-settings', '/global-settings', 'PUT'] as const
}

export function usePutGlobalSettings<
  TError = Exclude<Awaited<ReturnType<(typeof client)['global-settings']['put']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['global-settings']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['global-settings']['put']>[0]
      options?: Parameters<(typeof client)['global-settings']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutGlobalSettingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['global-settings']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['global-settings']['put']>[0]
        options?: Parameters<(typeof client)['global-settings']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['global-settings']['put']>[0]
            options?: Parameters<(typeof client)['global-settings']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['global-settings'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetResourcesResourceArnKey(params: Parameters<typeof client.resources>[0]) {
  return ['resources', '/resources/{resourceArn}', params] as const
}

export function useGetResourcesResourceArn<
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
    enabled !== false
      ? customKey === undefined
        ? getGetResourcesResourceArnKey(params)
        : customKey
      : null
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

export function useImmutableGetResourcesResourceArn<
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
    enabled !== false
      ? customKey === undefined
        ? getGetResourcesResourceArnKey(params)
        : customKey
      : null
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

export function getGetAccountSettingsKey() {
  return ['account-settings', '/account-settings'] as const
}

export function useGetAccountSettings<
  TError = Exclude<Awaited<ReturnType<(typeof client)['account-settings']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['account-settings']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['account-settings']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAccountSettingsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['account-settings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['account-settings'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountSettings<
  TError = Exclude<Awaited<ReturnType<(typeof client)['account-settings']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['account-settings']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['account-settings']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAccountSettingsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['account-settings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['account-settings'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutAccountSettingsKey() {
  return ['account-settings', '/account-settings', 'PUT'] as const
}

export function usePutAccountSettings<
  TError = Exclude<Awaited<ReturnType<(typeof client)['account-settings']['put']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['account-settings']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['account-settings']['put']>[0]
      options?: Parameters<(typeof client)['account-settings']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAccountSettingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['account-settings']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['account-settings']['put']>[0]
        options?: Parameters<(typeof client)['account-settings']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['account-settings']['put']>[0]
            options?: Parameters<(typeof client)['account-settings']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['account-settings'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAuditReportJobsReportJobIdKey(
  params: Parameters<(typeof client.audit)['report-jobs']>[0],
) {
  return ['audit', '/audit/report-jobs/{reportJobId}', params] as const
}

export function useGetAuditReportJobsReportJobId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.audit)['report-jobs']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.audit)['report-jobs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.audit)['report-jobs']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.audit)['report-jobs']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAuditReportJobsReportJobIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.audit)['report-jobs']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.audit['report-jobs'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAuditReportJobsReportJobId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.audit)['report-jobs']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.audit)['report-jobs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.audit)['report-jobs']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.audit)['report-jobs']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAuditReportJobsReportJobIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.audit)['report-jobs']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.audit['report-jobs'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetRestoreJobsRestoreJobIdKey(
  params: Parameters<(typeof client)['restore-jobs']>[0],
) {
  return ['restore-jobs', '/restore-jobs/{restoreJobId}', params] as const
}

export function useGetRestoreJobsRestoreJobId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['restore-jobs']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['restore-jobs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['restore-jobs']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['restore-jobs']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestoreJobsRestoreJobIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['restore-jobs']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['restore-jobs'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRestoreJobsRestoreJobId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['restore-jobs']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['restore-jobs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['restore-jobs']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['restore-jobs']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestoreJobsRestoreJobIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['restore-jobs']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['restore-jobs'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostBackupVaultsBackupVaultNameRecoveryPointsRecoveryPointArnDisassociateKey() {
  return [
    'backup-vaults',
    '/backup-vaults/{backupVaultName}/recovery-points/{recoveryPointArn}/disassociate',
    'POST',
  ] as const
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
>(
  params: Parameters<(typeof client)['backup-vaults']>[0],
  params2: Parameters<ReturnType<(typeof client)['backup-vaults']>['recovery-points']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostBackupVaultsBackupVaultNameRecoveryPointsRecoveryPointArnDisassociateKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
                ReturnType<(typeof client)['backup-vaults']>['recovery-points']
              >['disassociate']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client)['backup-vaults']>['recovery-points']
              >['disassociate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['backup-vaults'](params)
          ['recovery-points'](params2)
          .disassociate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteBackupVaultsBackupVaultNameRecoveryPointsRecoveryPointArnParentAssociationKey() {
  return [
    'backup-vaults',
    '/backup-vaults/{backupVaultName}/recovery-points/{recoveryPointArn}/parentAssociation',
    'DELETE',
  ] as const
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
>(
  params: Parameters<(typeof client)['backup-vaults']>[0],
  params2: Parameters<ReturnType<(typeof client)['backup-vaults']>['recovery-points']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getDeleteBackupVaultsBackupVaultNameRecoveryPointsRecoveryPointArnParentAssociationKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
                ReturnType<(typeof client)['backup-vaults']>['recovery-points']
              >['parentAssociation']['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client)['backup-vaults']>['recovery-points']
              >['parentAssociation']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['backup-vaults'](params)
          ['recovery-points'](params2)
          .parentAssociation.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBackupPlansBackupPlanIdToTemplateIndexKey(
  params: Parameters<typeof client.backup.plans>[0],
) {
  return ['backup', '/backup/plans/{backupPlanId}/toTemplate/', params] as const
}

export function useGetBackupPlansBackupPlanIdToTemplateIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.backup.plans>['toTemplate']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.backup.plans>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.backup.plans>['toTemplate']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.backup.plans>['toTemplate']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBackupPlansBackupPlanIdToTemplateIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.backup.plans>['toTemplate']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.backup.plans(params).toTemplate.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBackupPlansBackupPlanIdToTemplateIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.backup.plans>['toTemplate']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.backup.plans>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.backup.plans>['toTemplate']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.backup.plans>['toTemplate']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBackupPlansBackupPlanIdToTemplateIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.backup.plans>['toTemplate']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.backup.plans(params).toTemplate.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBackupPlansBackupPlanIdIndexKey(
  params: Parameters<typeof client.backup.plans>[0],
  options?: Parameters<ReturnType<typeof client.backup.plans>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['backup', '/backup/plans/{backupPlanId}/', params, keyArgs] as const
}

export function useGetBackupPlansBackupPlanIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.backup.plans>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.backup.plans>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.backup.plans>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.backup.plans>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBackupPlansBackupPlanIdIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.backup.plans>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.backup.plans(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBackupPlansBackupPlanIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.backup.plans>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.backup.plans>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.backup.plans>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.backup.plans>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBackupPlansBackupPlanIdIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.backup.plans>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.backup.plans(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostBackupTemplateJsonToPlanKey() {
  return ['backup', '/backup/template/json/toPlan', 'POST'] as const
}

export function usePostBackupTemplateJsonToPlan<
  TError = Exclude<
    Awaited<ReturnType<typeof client.backup.template.json.toPlan.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.backup.template.json.toPlan.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.backup.template.json.toPlan.post>[0]
      options?: Parameters<typeof client.backup.template.json.toPlan.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBackupTemplateJsonToPlanKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.backup.template.json.toPlan.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.backup.template.json.toPlan.post>[0]
        options?: Parameters<typeof client.backup.template.json.toPlan.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.backup.template.json.toPlan.post>[0]
            options?: Parameters<typeof client.backup.template.json.toPlan.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.backup.template.json.toPlan.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBackupTemplatePlansTemplateIdToPlanKey(
  params: Parameters<typeof client.backup.template.plans>[0],
) {
  return ['backup', '/backup/template/plans/{templateId}/toPlan', params] as const
}

export function useGetBackupTemplatePlansTemplateIdToPlan<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.backup.template.plans>['toPlan']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.backup.template.plans>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.backup.template.plans>['toPlan']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.backup.template.plans>['toPlan']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBackupTemplatePlansTemplateIdToPlanKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.backup.template.plans>['toPlan']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.backup.template.plans(params).toPlan.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBackupTemplatePlansTemplateIdToPlan<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.backup.template.plans>['toPlan']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.backup.template.plans>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.backup.template.plans>['toPlan']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.backup.template.plans>['toPlan']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBackupTemplatePlansTemplateIdToPlanKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.backup.template.plans>['toPlan']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.backup.template.plans(params).toPlan.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetLegalHoldsLegalHoldIdIndexKey(
  params: Parameters<(typeof client)['legal-holds']>[0],
) {
  return ['legal-holds', '/legal-holds/{legalHoldId}/', params] as const
}

export function useGetLegalHoldsLegalHoldIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['legal-holds']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['legal-holds']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['legal-holds']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['legal-holds']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLegalHoldsLegalHoldIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['legal-holds']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['legal-holds'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLegalHoldsLegalHoldIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['legal-holds']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['legal-holds']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['legal-holds']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['legal-holds']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLegalHoldsLegalHoldIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['legal-holds']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['legal-holds'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBackupVaultsBackupVaultNameRecoveryPointsRecoveryPointArnRestoreMetadataKey(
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

export function useGetBackupVaultsBackupVaultNameRecoveryPointsRecoveryPointArnRestoreMetadata<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['backup-vaults']>['recovery-points']
      >['restore-metadata']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBackupVaultsBackupVaultNameRecoveryPointsRecoveryPointArnRestoreMetadataKey(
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
              ReturnType<(typeof client)['backup-vaults']>['recovery-points']
            >['restore-metadata']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['backup-vaults'](params)
          ['recovery-points'](params2)
          ['restore-metadata'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBackupVaultsBackupVaultNameRecoveryPointsRecoveryPointArnRestoreMetadata<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['backup-vaults']>['recovery-points']
      >['restore-metadata']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBackupVaultsBackupVaultNameRecoveryPointsRecoveryPointArnRestoreMetadataKey(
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
              ReturnType<(typeof client)['backup-vaults']>['recovery-points']
            >['restore-metadata']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['backup-vaults'](params)
          ['recovery-points'](params2)
          ['restore-metadata'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSupportedResourceTypesKey() {
  return ['supported-resource-types', '/supported-resource-types'] as const
}

export function useGetSupportedResourceTypes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['supported-resource-types']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['supported-resource-types']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['supported-resource-types']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSupportedResourceTypesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['supported-resource-types']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['supported-resource-types'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSupportedResourceTypes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['supported-resource-types']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['supported-resource-types']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['supported-resource-types']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSupportedResourceTypesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['supported-resource-types']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['supported-resource-types'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBackupJobsIndexKey(
  options?: Parameters<(typeof client)['backup-jobs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['backup-jobs', '/backup-jobs/', keyArgs] as const
}

export function useGetBackupJobsIndex<
  TError = Exclude<Awaited<ReturnType<(typeof client)['backup-jobs']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['backup-jobs']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['backup-jobs']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBackupJobsIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<(typeof client)['backup-jobs']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['backup-jobs'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBackupJobsIndex<
  TError = Exclude<Awaited<ReturnType<(typeof client)['backup-jobs']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['backup-jobs']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['backup-jobs']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBackupJobsIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<(typeof client)['backup-jobs']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['backup-jobs'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBackupTemplatePlansKey(
  options?: Parameters<typeof client.backup.template.plans.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['backup', '/backup/template/plans', keyArgs] as const
}

export function useGetBackupTemplatePlans<
  TError = Exclude<Awaited<ReturnType<typeof client.backup.template.plans.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.backup.template.plans.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.backup.template.plans.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBackupTemplatePlansKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.backup.template.plans.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.backup.template.plans.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBackupTemplatePlans<
  TError = Exclude<Awaited<ReturnType<typeof client.backup.template.plans.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.backup.template.plans.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.backup.template.plans.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBackupTemplatePlansKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.backup.template.plans.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.backup.template.plans.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBackupPlansBackupPlanIdVersionsIndexKey(
  params: Parameters<typeof client.backup.plans>[0],
  options?: Parameters<ReturnType<typeof client.backup.plans>['versions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['backup', '/backup/plans/{backupPlanId}/versions/', params, keyArgs] as const
}

export function useGetBackupPlansBackupPlanIdVersionsIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.backup.plans>['versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.backup.plans>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.backup.plans>['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.backup.plans>['versions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBackupPlansBackupPlanIdVersionsIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.backup.plans>['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.backup.plans(params).versions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBackupPlansBackupPlanIdVersionsIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.backup.plans>['versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.backup.plans>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.backup.plans>['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.backup.plans>['versions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBackupPlansBackupPlanIdVersionsIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.backup.plans>['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.backup.plans(params).versions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBackupVaultsIndexKey(
  options?: Parameters<(typeof client)['backup-vaults']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['backup-vaults', '/backup-vaults/', keyArgs] as const
}

export function useGetBackupVaultsIndex<
  TError = Exclude<Awaited<ReturnType<(typeof client)['backup-vaults']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['backup-vaults']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['backup-vaults']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBackupVaultsIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['backup-vaults']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['backup-vaults'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBackupVaultsIndex<
  TError = Exclude<Awaited<ReturnType<(typeof client)['backup-vaults']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['backup-vaults']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['backup-vaults']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBackupVaultsIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['backup-vaults']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['backup-vaults'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCopyJobsIndexKey(
  options?: Parameters<(typeof client)['copy-jobs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['copy-jobs', '/copy-jobs/', keyArgs] as const
}

export function useGetCopyJobsIndex<
  TError = Exclude<Awaited<ReturnType<(typeof client)['copy-jobs']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['copy-jobs']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['copy-jobs']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCopyJobsIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<(typeof client)['copy-jobs']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['copy-jobs'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCopyJobsIndex<
  TError = Exclude<Awaited<ReturnType<(typeof client)['copy-jobs']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['copy-jobs']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['copy-jobs']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCopyJobsIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<(typeof client)['copy-jobs']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['copy-jobs'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetResourcesIndexKey(options?: Parameters<typeof client.resources.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['resources', '/resources/', keyArgs] as const
}

export function useGetResourcesIndex<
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
        ? getGetResourcesIndexKey(clientOptions)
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

export function useImmutableGetResourcesIndex<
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
        ? getGetResourcesIndexKey(clientOptions)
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

export function getGetBackupVaultsBackupVaultNameRecoveryPointsIndexKey(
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

export function useGetBackupVaultsBackupVaultNameRecoveryPointsIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['backup-vaults']>['recovery-points']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['backup-vaults']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['backup-vaults']>['recovery-points']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['backup-vaults']>['recovery-points']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBackupVaultsBackupVaultNameRecoveryPointsIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['backup-vaults']>['recovery-points']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['backup-vaults'](params)['recovery-points'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBackupVaultsBackupVaultNameRecoveryPointsIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['backup-vaults']>['recovery-points']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['backup-vaults']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['backup-vaults']>['recovery-points']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['backup-vaults']>['recovery-points']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBackupVaultsBackupVaultNameRecoveryPointsIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['backup-vaults']>['recovery-points']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['backup-vaults'](params)['recovery-points'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetLegalHoldsLegalHoldIdRecoveryPointsKey(
  params: Parameters<(typeof client)['legal-holds']>[0],
  options?: Parameters<ReturnType<(typeof client)['legal-holds']>['recovery-points']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['legal-holds', '/legal-holds/{legalHoldId}/recovery-points', params, keyArgs] as const
}

export function useGetLegalHoldsLegalHoldIdRecoveryPoints<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['legal-holds']>['recovery-points']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['legal-holds']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['legal-holds']>['recovery-points']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['legal-holds']>['recovery-points']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLegalHoldsLegalHoldIdRecoveryPointsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['legal-holds']>['recovery-points']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['legal-holds'](params)['recovery-points'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLegalHoldsLegalHoldIdRecoveryPoints<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['legal-holds']>['recovery-points']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['legal-holds']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['legal-holds']>['recovery-points']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['legal-holds']>['recovery-points']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLegalHoldsLegalHoldIdRecoveryPointsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['legal-holds']>['recovery-points']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['legal-holds'](params)['recovery-points'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetResourcesResourceArnRecoveryPointsIndexKey(
  params: Parameters<typeof client.resources>[0],
  options?: Parameters<ReturnType<typeof client.resources>['recovery-points']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['resources', '/resources/{resourceArn}/recovery-points/', params, keyArgs] as const
}

export function useGetResourcesResourceArnRecoveryPointsIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.resources>['recovery-points']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.resources>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.resources>['recovery-points']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.resources>['recovery-points']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetResourcesResourceArnRecoveryPointsIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.resources>['recovery-points']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.resources(params)['recovery-points'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetResourcesResourceArnRecoveryPointsIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.resources>['recovery-points']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.resources>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.resources>['recovery-points']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.resources>['recovery-points']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetResourcesResourceArnRecoveryPointsIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.resources>['recovery-points']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.resources(params)['recovery-points'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAuditReportJobsKey(
  options?: Parameters<(typeof client.audit)['report-jobs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['audit', '/audit/report-jobs', keyArgs] as const
}

export function useGetAuditReportJobs<
  TError = Exclude<Awaited<ReturnType<(typeof client.audit)['report-jobs']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.audit)['report-jobs']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.audit)['report-jobs']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAuditReportJobsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.audit)['report-jobs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.audit['report-jobs'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAuditReportJobs<
  TError = Exclude<Awaited<ReturnType<(typeof client.audit)['report-jobs']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.audit)['report-jobs']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.audit)['report-jobs']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAuditReportJobsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.audit)['report-jobs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.audit['report-jobs'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetRestoreJobsIndexKey(
  options?: Parameters<(typeof client)['restore-jobs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['restore-jobs', '/restore-jobs/', keyArgs] as const
}

export function useGetRestoreJobsIndex<
  TError = Exclude<Awaited<ReturnType<(typeof client)['restore-jobs']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['restore-jobs']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['restore-jobs']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestoreJobsIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<(typeof client)['restore-jobs']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['restore-jobs'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRestoreJobsIndex<
  TError = Exclude<Awaited<ReturnType<(typeof client)['restore-jobs']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['restore-jobs']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['restore-jobs']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestoreJobsIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<(typeof client)['restore-jobs']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['restore-jobs'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTagsResourceArnIndexKey(
  params: Parameters<typeof client.tags>[0],
  options?: Parameters<ReturnType<typeof client.tags>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tags', '/tags/{resourceArn}/', params, keyArgs] as const
}

export function useGetTagsResourceArnIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTagsResourceArnIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tags(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTagsResourceArnIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTagsResourceArnIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tags(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutBackupJobsKey() {
  return ['backup-jobs', '/backup-jobs', 'PUT'] as const
}

export function usePutBackupJobs<
  TError = Exclude<Awaited<ReturnType<(typeof client)['backup-jobs']['put']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['backup-jobs']['put']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['backup-jobs']['put']>[0]
      options?: Parameters<(typeof client)['backup-jobs']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutBackupJobsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<(typeof client)['backup-jobs']['put']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['backup-jobs']['put']>[0]
        options?: Parameters<(typeof client)['backup-jobs']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['backup-jobs']['put']>[0]
            options?: Parameters<(typeof client)['backup-jobs']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['backup-jobs'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutCopyJobsKey() {
  return ['copy-jobs', '/copy-jobs', 'PUT'] as const
}

export function usePutCopyJobs<
  TError = Exclude<Awaited<ReturnType<(typeof client)['copy-jobs']['put']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['copy-jobs']['put']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['copy-jobs']['put']>[0]
      options?: Parameters<(typeof client)['copy-jobs']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutCopyJobsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<(typeof client)['copy-jobs']['put']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['copy-jobs']['put']>[0]
        options?: Parameters<(typeof client)['copy-jobs']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['copy-jobs']['put']>[0]
            options?: Parameters<(typeof client)['copy-jobs']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['copy-jobs'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAuditReportJobsReportPlanNameKey() {
  return ['audit', '/audit/report-jobs/{reportPlanName}', 'POST'] as const
}

export function usePostAuditReportJobsReportPlanName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.audit)['report-jobs']>['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.audit)['report-jobs']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.audit)['report-jobs']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.audit)['report-jobs']>['post']>[0]
        options?: Parameters<ReturnType<(typeof client.audit)['report-jobs']>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAuditReportJobsReportPlanNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.audit)['report-jobs']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.audit)['report-jobs']>['post']>[0]
        options?: Parameters<ReturnType<(typeof client.audit)['report-jobs']>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.audit)['report-jobs']>['post']>[0]
            options?: Parameters<ReturnType<(typeof client.audit)['report-jobs']>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.audit['report-jobs'](params).post(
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

export function getPutRestoreJobsKey() {
  return ['restore-jobs', '/restore-jobs', 'PUT'] as const
}

export function usePutRestoreJobs<
  TError = Exclude<Awaited<ReturnType<(typeof client)['restore-jobs']['put']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['restore-jobs']['put']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['restore-jobs']['put']>[0]
      options?: Parameters<(typeof client)['restore-jobs']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutRestoreJobsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<(typeof client)['restore-jobs']['put']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['restore-jobs']['put']>[0]
        options?: Parameters<(typeof client)['restore-jobs']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['restore-jobs']['put']>[0]
            options?: Parameters<(typeof client)['restore-jobs']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['restore-jobs'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTagsResourceArnKey() {
  return ['tags', '/tags/{resourceArn}', 'POST'] as const
}

export function usePostTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tags>['post']>[0]
        options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTagsResourceArnKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tags>['post']>[0]
        options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.tags>['post']>[0]
            options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.tags(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUntagResourceArnKey() {
  return ['untag', '/untag/{resourceArn}', 'POST'] as const
}

export function usePostUntagResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.untag>['post']>>['error'], null>,
>(
  params: Parameters<typeof client.untag>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.untag>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.untag>['post']>[0]
        options?: Parameters<ReturnType<typeof client.untag>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUntagResourceArnKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.untag>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.untag>['post']>[0]
        options?: Parameters<ReturnType<typeof client.untag>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.untag>['post']>[0]
            options?: Parameters<ReturnType<typeof client.untag>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.untag(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
