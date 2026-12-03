import { useQuery, useMutation, mutationOptions } from '@tanstack/vue-query'
import type {
  UseQueryOptions,
  QueryFunctionContext,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import { client } from '../lib'

export function getArchiveApplicationKey() {
  return ['ArchiveApplication'] as const
}

export function getArchiveWaveKey() {
  return ['ArchiveWave'] as const
}

export function getAssociateApplicationsKey() {
  return ['AssociateApplications'] as const
}

export function getAssociateSourceServersKey() {
  return ['AssociateSourceServers'] as const
}

export function getChangeServerLifeCycleStateKey() {
  return ['ChangeServerLifeCycleState'] as const
}

export function getCreateApplicationKey() {
  return ['CreateApplication'] as const
}

export function getCreateLaunchConfigurationTemplateKey() {
  return ['CreateLaunchConfigurationTemplate'] as const
}

export function getCreateReplicationConfigurationTemplateKey() {
  return ['CreateReplicationConfigurationTemplate'] as const
}

export function getCreateWaveKey() {
  return ['CreateWave'] as const
}

export function getDeleteApplicationKey() {
  return ['DeleteApplication'] as const
}

export function getDeleteJobKey() {
  return ['DeleteJob'] as const
}

export function getDeleteLaunchConfigurationTemplateKey() {
  return ['DeleteLaunchConfigurationTemplate'] as const
}

export function getDeleteReplicationConfigurationTemplateKey() {
  return ['DeleteReplicationConfigurationTemplate'] as const
}

export function getDeleteSourceServerKey() {
  return ['DeleteSourceServer'] as const
}

export function getDeleteVcenterClientKey() {
  return ['DeleteVcenterClient'] as const
}

export function getDeleteWaveKey() {
  return ['DeleteWave'] as const
}

export function getDescribeJobLogItemsKey() {
  return ['DescribeJobLogItems'] as const
}

export function getDescribeJobsKey() {
  return ['DescribeJobs'] as const
}

export function getDescribeLaunchConfigurationTemplatesKey() {
  return ['DescribeLaunchConfigurationTemplates'] as const
}

export function getDescribeReplicationConfigurationTemplatesKey() {
  return ['DescribeReplicationConfigurationTemplates'] as const
}

export function getDescribeSourceServersKey() {
  return ['DescribeSourceServers'] as const
}

export function getDescribeVcenterClientsKey() {
  return ['DescribeVcenterClients'] as const
}

export function getDisassociateApplicationsKey() {
  return ['DisassociateApplications'] as const
}

export function getDisassociateSourceServersKey() {
  return ['DisassociateSourceServers'] as const
}

export function getDisconnectFromServiceKey() {
  return ['DisconnectFromService'] as const
}

export function getFinalizeCutoverKey() {
  return ['FinalizeCutover'] as const
}

export function getGetLaunchConfigurationKey() {
  return ['GetLaunchConfiguration'] as const
}

export function getGetReplicationConfigurationKey() {
  return ['GetReplicationConfiguration'] as const
}

export function getInitializeServiceKey() {
  return ['InitializeService'] as const
}

export function getListApplicationsKey() {
  return ['ListApplications'] as const
}

export function getListExportErrorsKey() {
  return ['ListExportErrors'] as const
}

export function getListExportsKey() {
  return ['ListExports'] as const
}

export function getListImportErrorsKey() {
  return ['ListImportErrors'] as const
}

export function getListImportsKey() {
  return ['ListImports'] as const
}

export function getListSourceServerActionsKey() {
  return ['ListSourceServerActions'] as const
}

export function getListTemplateActionsKey() {
  return ['ListTemplateActions'] as const
}

export function getListWavesKey() {
  return ['ListWaves'] as const
}

export function getMarkAsArchivedKey() {
  return ['MarkAsArchived'] as const
}

export function getPutSourceServerActionKey() {
  return ['PutSourceServerAction'] as const
}

export function getPutTemplateActionKey() {
  return ['PutTemplateAction'] as const
}

export function getRemoveSourceServerActionKey() {
  return ['RemoveSourceServerAction'] as const
}

export function getRemoveTemplateActionKey() {
  return ['RemoveTemplateAction'] as const
}

export function getRetryDataReplicationKey() {
  return ['RetryDataReplication'] as const
}

export function getStartCutoverKey() {
  return ['StartCutover'] as const
}

export function getStartExportKey() {
  return ['StartExport'] as const
}

export function getStartImportKey() {
  return ['StartImport'] as const
}

export function getStartReplicationKey() {
  return ['StartReplication'] as const
}

export function getStartTestKey() {
  return ['StartTest'] as const
}

export function getTerminateTargetInstancesKey() {
  return ['TerminateTargetInstances'] as const
}

export function getUnarchiveApplicationKey() {
  return ['UnarchiveApplication'] as const
}

export function getUnarchiveWaveKey() {
  return ['UnarchiveWave'] as const
}

export function getUpdateApplicationKey() {
  return ['UpdateApplication'] as const
}

export function getUpdateLaunchConfigurationKey() {
  return ['UpdateLaunchConfiguration'] as const
}

export function getUpdateLaunchConfigurationTemplateKey() {
  return ['UpdateLaunchConfigurationTemplate'] as const
}

export function getUpdateReplicationConfigurationKey() {
  return ['UpdateReplicationConfiguration'] as const
}

export function getUpdateReplicationConfigurationTemplateKey() {
  return ['UpdateReplicationConfigurationTemplate'] as const
}

export function getUpdateSourceServerReplicationTypeKey() {
  return ['UpdateSourceServerReplicationType'] as const
}

export function getUpdateWaveKey() {
  return ['UpdateWave'] as const
}

export function getTagsKey() {
  return ['tags'] as const
}

export function getPostArchiveApplicationMutationKey() {
  return ['ArchiveApplication', '/ArchiveApplication', 'POST'] as const
}

export function getPostArchiveApplicationMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ArchiveApplication.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.ArchiveApplication.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.ArchiveApplication.post>[0]
      options?: Parameters<typeof client.ArchiveApplication.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostArchiveApplicationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ArchiveApplication.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostArchiveApplication<
  TError = Exclude<Awaited<ReturnType<typeof client.ArchiveApplication.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.ArchiveApplication.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.ArchiveApplication.post>[0]
            options?: Parameters<typeof client.ArchiveApplication.post>[1]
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
  const mutationDefaults = getPostArchiveApplicationMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostArchiveWaveMutationKey() {
  return ['ArchiveWave', '/ArchiveWave', 'POST'] as const
}

export function getPostArchiveWaveMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ArchiveWave.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.ArchiveWave.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.ArchiveWave.post>[0]
      options?: Parameters<typeof client.ArchiveWave.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostArchiveWaveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ArchiveWave.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostArchiveWave<
  TError = Exclude<Awaited<ReturnType<typeof client.ArchiveWave.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.ArchiveWave.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.ArchiveWave.post>[0]
            options?: Parameters<typeof client.ArchiveWave.post>[1]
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
  const mutationDefaults = getPostArchiveWaveMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAssociateApplicationsMutationKey() {
  return ['AssociateApplications', '/AssociateApplications', 'POST'] as const
}

export function getPostAssociateApplicationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.AssociateApplications.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.AssociateApplications.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.AssociateApplications.post>[0]
      options?: Parameters<typeof client.AssociateApplications.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAssociateApplicationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.AssociateApplications.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAssociateApplications<
  TError = Exclude<Awaited<ReturnType<typeof client.AssociateApplications.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.AssociateApplications.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.AssociateApplications.post>[0]
            options?: Parameters<typeof client.AssociateApplications.post>[1]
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
  const mutationDefaults = getPostAssociateApplicationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAssociateSourceServersMutationKey() {
  return ['AssociateSourceServers', '/AssociateSourceServers', 'POST'] as const
}

export function getPostAssociateSourceServersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.AssociateSourceServers.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.AssociateSourceServers.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.AssociateSourceServers.post>[0]
      options?: Parameters<typeof client.AssociateSourceServers.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAssociateSourceServersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.AssociateSourceServers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAssociateSourceServers<
  TError = Exclude<Awaited<ReturnType<typeof client.AssociateSourceServers.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.AssociateSourceServers.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.AssociateSourceServers.post>[0]
            options?: Parameters<typeof client.AssociateSourceServers.post>[1]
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
  const mutationDefaults = getPostAssociateSourceServersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostChangeServerLifeCycleStateMutationKey() {
  return ['ChangeServerLifeCycleState', '/ChangeServerLifeCycleState', 'POST'] as const
}

export function getPostChangeServerLifeCycleStateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.ChangeServerLifeCycleState.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.ChangeServerLifeCycleState.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.ChangeServerLifeCycleState.post>[0]
      options?: Parameters<typeof client.ChangeServerLifeCycleState.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostChangeServerLifeCycleStateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ChangeServerLifeCycleState.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostChangeServerLifeCycleState<
  TError = Exclude<
    Awaited<ReturnType<typeof client.ChangeServerLifeCycleState.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.ChangeServerLifeCycleState.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.ChangeServerLifeCycleState.post>[0]
            options?: Parameters<typeof client.ChangeServerLifeCycleState.post>[1]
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
  const mutationDefaults = getPostChangeServerLifeCycleStateMutationOptions<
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

export function getPostCreateApplicationMutationKey() {
  return ['CreateApplication', '/CreateApplication', 'POST'] as const
}

export function getPostCreateApplicationMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.CreateApplication.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.CreateApplication.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.CreateApplication.post>[0]
      options?: Parameters<typeof client.CreateApplication.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCreateApplicationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.CreateApplication.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCreateApplication<
  TError = Exclude<Awaited<ReturnType<typeof client.CreateApplication.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.CreateApplication.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.CreateApplication.post>[0]
            options?: Parameters<typeof client.CreateApplication.post>[1]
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
  const mutationDefaults = getPostCreateApplicationMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostCreateLaunchConfigurationTemplateMutationKey() {
  return [
    'CreateLaunchConfigurationTemplate',
    '/CreateLaunchConfigurationTemplate',
    'POST',
  ] as const
}

export function getPostCreateLaunchConfigurationTemplateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.CreateLaunchConfigurationTemplate.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.CreateLaunchConfigurationTemplate.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.CreateLaunchConfigurationTemplate.post>[0]
      options?: Parameters<typeof client.CreateLaunchConfigurationTemplate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCreateLaunchConfigurationTemplateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.CreateLaunchConfigurationTemplate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCreateLaunchConfigurationTemplate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.CreateLaunchConfigurationTemplate.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.CreateLaunchConfigurationTemplate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.CreateLaunchConfigurationTemplate.post>[0]
            options?: Parameters<typeof client.CreateLaunchConfigurationTemplate.post>[1]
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
  const mutationDefaults = getPostCreateLaunchConfigurationTemplateMutationOptions<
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

export function getPostCreateReplicationConfigurationTemplateMutationKey() {
  return [
    'CreateReplicationConfigurationTemplate',
    '/CreateReplicationConfigurationTemplate',
    'POST',
  ] as const
}

export function getPostCreateReplicationConfigurationTemplateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.CreateReplicationConfigurationTemplate.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.CreateReplicationConfigurationTemplate.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.CreateReplicationConfigurationTemplate.post>[0]
      options?: Parameters<typeof client.CreateReplicationConfigurationTemplate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCreateReplicationConfigurationTemplateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.CreateReplicationConfigurationTemplate.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostCreateReplicationConfigurationTemplate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.CreateReplicationConfigurationTemplate.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.CreateReplicationConfigurationTemplate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.CreateReplicationConfigurationTemplate.post>[0]
            options?: Parameters<typeof client.CreateReplicationConfigurationTemplate.post>[1]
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
  const mutationDefaults = getPostCreateReplicationConfigurationTemplateMutationOptions<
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

export function getPostCreateWaveMutationKey() {
  return ['CreateWave', '/CreateWave', 'POST'] as const
}

export function getPostCreateWaveMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.CreateWave.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.CreateWave.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.CreateWave.post>[0]
      options?: Parameters<typeof client.CreateWave.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCreateWaveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.CreateWave.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCreateWave<
  TError = Exclude<Awaited<ReturnType<typeof client.CreateWave.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.CreateWave.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.CreateWave.post>[0]
            options?: Parameters<typeof client.CreateWave.post>[1]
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
  const mutationDefaults = getPostCreateWaveMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostDeleteApplicationMutationKey() {
  return ['DeleteApplication', '/DeleteApplication', 'POST'] as const
}

export function getPostDeleteApplicationMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.DeleteApplication.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.DeleteApplication.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.DeleteApplication.post>[0]
      options?: Parameters<typeof client.DeleteApplication.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDeleteApplicationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.DeleteApplication.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDeleteApplication<
  TError = Exclude<Awaited<ReturnType<typeof client.DeleteApplication.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.DeleteApplication.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.DeleteApplication.post>[0]
            options?: Parameters<typeof client.DeleteApplication.post>[1]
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
  const mutationDefaults = getPostDeleteApplicationMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostDeleteJobMutationKey() {
  return ['DeleteJob', '/DeleteJob', 'POST'] as const
}

export function getPostDeleteJobMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.DeleteJob.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.DeleteJob.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.DeleteJob.post>[0]
      options?: Parameters<typeof client.DeleteJob.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDeleteJobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.DeleteJob.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDeleteJob<
  TError = Exclude<Awaited<ReturnType<typeof client.DeleteJob.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.DeleteJob.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.DeleteJob.post>[0]
            options?: Parameters<typeof client.DeleteJob.post>[1]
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
  const mutationDefaults = getPostDeleteJobMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostDeleteLaunchConfigurationTemplateMutationKey() {
  return [
    'DeleteLaunchConfigurationTemplate',
    '/DeleteLaunchConfigurationTemplate',
    'POST',
  ] as const
}

export function getPostDeleteLaunchConfigurationTemplateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.DeleteLaunchConfigurationTemplate.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.DeleteLaunchConfigurationTemplate.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.DeleteLaunchConfigurationTemplate.post>[0]
      options?: Parameters<typeof client.DeleteLaunchConfigurationTemplate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDeleteLaunchConfigurationTemplateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.DeleteLaunchConfigurationTemplate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDeleteLaunchConfigurationTemplate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.DeleteLaunchConfigurationTemplate.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.DeleteLaunchConfigurationTemplate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.DeleteLaunchConfigurationTemplate.post>[0]
            options?: Parameters<typeof client.DeleteLaunchConfigurationTemplate.post>[1]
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
  const mutationDefaults = getPostDeleteLaunchConfigurationTemplateMutationOptions<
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

export function getPostDeleteReplicationConfigurationTemplateMutationKey() {
  return [
    'DeleteReplicationConfigurationTemplate',
    '/DeleteReplicationConfigurationTemplate',
    'POST',
  ] as const
}

export function getPostDeleteReplicationConfigurationTemplateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.DeleteReplicationConfigurationTemplate.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.DeleteReplicationConfigurationTemplate.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.DeleteReplicationConfigurationTemplate.post>[0]
      options?: Parameters<typeof client.DeleteReplicationConfigurationTemplate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDeleteReplicationConfigurationTemplateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.DeleteReplicationConfigurationTemplate.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostDeleteReplicationConfigurationTemplate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.DeleteReplicationConfigurationTemplate.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.DeleteReplicationConfigurationTemplate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.DeleteReplicationConfigurationTemplate.post>[0]
            options?: Parameters<typeof client.DeleteReplicationConfigurationTemplate.post>[1]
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
  const mutationDefaults = getPostDeleteReplicationConfigurationTemplateMutationOptions<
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

export function getPostDeleteSourceServerMutationKey() {
  return ['DeleteSourceServer', '/DeleteSourceServer', 'POST'] as const
}

export function getPostDeleteSourceServerMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.DeleteSourceServer.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.DeleteSourceServer.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.DeleteSourceServer.post>[0]
      options?: Parameters<typeof client.DeleteSourceServer.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDeleteSourceServerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.DeleteSourceServer.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDeleteSourceServer<
  TError = Exclude<Awaited<ReturnType<typeof client.DeleteSourceServer.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.DeleteSourceServer.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.DeleteSourceServer.post>[0]
            options?: Parameters<typeof client.DeleteSourceServer.post>[1]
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
  const mutationDefaults = getPostDeleteSourceServerMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostDeleteVcenterClientMutationKey() {
  return ['DeleteVcenterClient', '/DeleteVcenterClient', 'POST'] as const
}

export function getPostDeleteVcenterClientMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.DeleteVcenterClient.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.DeleteVcenterClient.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.DeleteVcenterClient.post>[0]
      options?: Parameters<typeof client.DeleteVcenterClient.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDeleteVcenterClientMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.DeleteVcenterClient.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDeleteVcenterClient<
  TError = Exclude<Awaited<ReturnType<typeof client.DeleteVcenterClient.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.DeleteVcenterClient.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.DeleteVcenterClient.post>[0]
            options?: Parameters<typeof client.DeleteVcenterClient.post>[1]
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
  const mutationDefaults = getPostDeleteVcenterClientMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostDeleteWaveMutationKey() {
  return ['DeleteWave', '/DeleteWave', 'POST'] as const
}

export function getPostDeleteWaveMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.DeleteWave.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.DeleteWave.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.DeleteWave.post>[0]
      options?: Parameters<typeof client.DeleteWave.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDeleteWaveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.DeleteWave.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDeleteWave<
  TError = Exclude<Awaited<ReturnType<typeof client.DeleteWave.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.DeleteWave.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.DeleteWave.post>[0]
            options?: Parameters<typeof client.DeleteWave.post>[1]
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
  const mutationDefaults = getPostDeleteWaveMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostDescribeJobLogItemsMutationKey() {
  return ['DescribeJobLogItems', '/DescribeJobLogItems', 'POST'] as const
}

export function getPostDescribeJobLogItemsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.DescribeJobLogItems.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.DescribeJobLogItems.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.DescribeJobLogItems.post>[0]
      options?: Parameters<typeof client.DescribeJobLogItems.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDescribeJobLogItemsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.DescribeJobLogItems.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDescribeJobLogItems<
  TError = Exclude<Awaited<ReturnType<typeof client.DescribeJobLogItems.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.DescribeJobLogItems.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.DescribeJobLogItems.post>[0]
            options?: Parameters<typeof client.DescribeJobLogItems.post>[1]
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
  const mutationDefaults = getPostDescribeJobLogItemsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostDescribeJobsMutationKey() {
  return ['DescribeJobs', '/DescribeJobs', 'POST'] as const
}

export function getPostDescribeJobsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.DescribeJobs.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.DescribeJobs.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.DescribeJobs.post>[0]
      options?: Parameters<typeof client.DescribeJobs.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDescribeJobsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.DescribeJobs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDescribeJobs<
  TError = Exclude<Awaited<ReturnType<typeof client.DescribeJobs.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.DescribeJobs.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.DescribeJobs.post>[0]
            options?: Parameters<typeof client.DescribeJobs.post>[1]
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
  const mutationDefaults = getPostDescribeJobsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostDescribeLaunchConfigurationTemplatesMutationKey() {
  return [
    'DescribeLaunchConfigurationTemplates',
    '/DescribeLaunchConfigurationTemplates',
    'POST',
  ] as const
}

export function getPostDescribeLaunchConfigurationTemplatesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.DescribeLaunchConfigurationTemplates.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.DescribeLaunchConfigurationTemplates.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.DescribeLaunchConfigurationTemplates.post>[0]
      options?: Parameters<typeof client.DescribeLaunchConfigurationTemplates.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDescribeLaunchConfigurationTemplatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.DescribeLaunchConfigurationTemplates.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDescribeLaunchConfigurationTemplates<
  TError = Exclude<
    Awaited<ReturnType<typeof client.DescribeLaunchConfigurationTemplates.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.DescribeLaunchConfigurationTemplates.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.DescribeLaunchConfigurationTemplates.post>[0]
            options?: Parameters<typeof client.DescribeLaunchConfigurationTemplates.post>[1]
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
  const mutationDefaults = getPostDescribeLaunchConfigurationTemplatesMutationOptions<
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

export function getPostDescribeReplicationConfigurationTemplatesMutationKey() {
  return [
    'DescribeReplicationConfigurationTemplates',
    '/DescribeReplicationConfigurationTemplates',
    'POST',
  ] as const
}

export function getPostDescribeReplicationConfigurationTemplatesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.DescribeReplicationConfigurationTemplates.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.DescribeReplicationConfigurationTemplates.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.DescribeReplicationConfigurationTemplates.post>[0]
      options?: Parameters<typeof client.DescribeReplicationConfigurationTemplates.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDescribeReplicationConfigurationTemplatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.DescribeReplicationConfigurationTemplates.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostDescribeReplicationConfigurationTemplates<
  TError = Exclude<
    Awaited<ReturnType<typeof client.DescribeReplicationConfigurationTemplates.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.DescribeReplicationConfigurationTemplates.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.DescribeReplicationConfigurationTemplates.post>[0]
            options?: Parameters<typeof client.DescribeReplicationConfigurationTemplates.post>[1]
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
  const mutationDefaults = getPostDescribeReplicationConfigurationTemplatesMutationOptions<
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

export function getPostDescribeSourceServersMutationKey() {
  return ['DescribeSourceServers', '/DescribeSourceServers', 'POST'] as const
}

export function getPostDescribeSourceServersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.DescribeSourceServers.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.DescribeSourceServers.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.DescribeSourceServers.post>[0]
      options?: Parameters<typeof client.DescribeSourceServers.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDescribeSourceServersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.DescribeSourceServers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDescribeSourceServers<
  TError = Exclude<Awaited<ReturnType<typeof client.DescribeSourceServers.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.DescribeSourceServers.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.DescribeSourceServers.post>[0]
            options?: Parameters<typeof client.DescribeSourceServers.post>[1]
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
  const mutationDefaults = getPostDescribeSourceServersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDescribeVcenterClientsQueryKey(
  options?: Parameters<typeof client.DescribeVcenterClients.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['DescribeVcenterClients', '/DescribeVcenterClients', keyArgs] as const
}

export function getDescribeVcenterClientsQueryOptions(
  options?: Parameters<typeof client.DescribeVcenterClients.get>[0],
) {
  return {
    queryKey: getDescribeVcenterClientsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.DescribeVcenterClients.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDescribeVcenterClients<
  TData = Extract<
    Awaited<ReturnType<typeof client.DescribeVcenterClients.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.DescribeVcenterClients.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.DescribeVcenterClients.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.DescribeVcenterClients.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDescribeVcenterClientsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.DescribeVcenterClients.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDescribeVcenterClientsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.DescribeVcenterClients.get({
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

export function getPostDisassociateApplicationsMutationKey() {
  return ['DisassociateApplications', '/DisassociateApplications', 'POST'] as const
}

export function getPostDisassociateApplicationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.DisassociateApplications.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.DisassociateApplications.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.DisassociateApplications.post>[0]
      options?: Parameters<typeof client.DisassociateApplications.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDisassociateApplicationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.DisassociateApplications.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDisassociateApplications<
  TError = Exclude<Awaited<ReturnType<typeof client.DisassociateApplications.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.DisassociateApplications.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.DisassociateApplications.post>[0]
            options?: Parameters<typeof client.DisassociateApplications.post>[1]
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
  const mutationDefaults = getPostDisassociateApplicationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostDisassociateSourceServersMutationKey() {
  return ['DisassociateSourceServers', '/DisassociateSourceServers', 'POST'] as const
}

export function getPostDisassociateSourceServersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.DisassociateSourceServers.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.DisassociateSourceServers.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.DisassociateSourceServers.post>[0]
      options?: Parameters<typeof client.DisassociateSourceServers.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDisassociateSourceServersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.DisassociateSourceServers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDisassociateSourceServers<
  TError = Exclude<
    Awaited<ReturnType<typeof client.DisassociateSourceServers.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.DisassociateSourceServers.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.DisassociateSourceServers.post>[0]
            options?: Parameters<typeof client.DisassociateSourceServers.post>[1]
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
  const mutationDefaults = getPostDisassociateSourceServersMutationOptions<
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

export function getPostDisconnectFromServiceMutationKey() {
  return ['DisconnectFromService', '/DisconnectFromService', 'POST'] as const
}

export function getPostDisconnectFromServiceMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.DisconnectFromService.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.DisconnectFromService.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.DisconnectFromService.post>[0]
      options?: Parameters<typeof client.DisconnectFromService.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDisconnectFromServiceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.DisconnectFromService.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDisconnectFromService<
  TError = Exclude<Awaited<ReturnType<typeof client.DisconnectFromService.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.DisconnectFromService.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.DisconnectFromService.post>[0]
            options?: Parameters<typeof client.DisconnectFromService.post>[1]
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
  const mutationDefaults = getPostDisconnectFromServiceMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostFinalizeCutoverMutationKey() {
  return ['FinalizeCutover', '/FinalizeCutover', 'POST'] as const
}

export function getPostFinalizeCutoverMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.FinalizeCutover.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.FinalizeCutover.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.FinalizeCutover.post>[0]
      options?: Parameters<typeof client.FinalizeCutover.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFinalizeCutoverMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.FinalizeCutover.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostFinalizeCutover<
  TError = Exclude<Awaited<ReturnType<typeof client.FinalizeCutover.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.FinalizeCutover.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.FinalizeCutover.post>[0]
            options?: Parameters<typeof client.FinalizeCutover.post>[1]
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
  const mutationDefaults = getPostFinalizeCutoverMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostGetLaunchConfigurationMutationKey() {
  return ['GetLaunchConfiguration', '/GetLaunchConfiguration', 'POST'] as const
}

export function getPostGetLaunchConfigurationMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.GetLaunchConfiguration.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.GetLaunchConfiguration.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.GetLaunchConfiguration.post>[0]
      options?: Parameters<typeof client.GetLaunchConfiguration.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGetLaunchConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.GetLaunchConfiguration.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGetLaunchConfiguration<
  TError = Exclude<Awaited<ReturnType<typeof client.GetLaunchConfiguration.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.GetLaunchConfiguration.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.GetLaunchConfiguration.post>[0]
            options?: Parameters<typeof client.GetLaunchConfiguration.post>[1]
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
  const mutationDefaults = getPostGetLaunchConfigurationMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostGetReplicationConfigurationMutationKey() {
  return ['GetReplicationConfiguration', '/GetReplicationConfiguration', 'POST'] as const
}

export function getPostGetReplicationConfigurationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.GetReplicationConfiguration.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.GetReplicationConfiguration.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.GetReplicationConfiguration.post>[0]
      options?: Parameters<typeof client.GetReplicationConfiguration.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGetReplicationConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.GetReplicationConfiguration.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGetReplicationConfiguration<
  TError = Exclude<
    Awaited<ReturnType<typeof client.GetReplicationConfiguration.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.GetReplicationConfiguration.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.GetReplicationConfiguration.post>[0]
            options?: Parameters<typeof client.GetReplicationConfiguration.post>[1]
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
  const mutationDefaults = getPostGetReplicationConfigurationMutationOptions<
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

export function getPostInitializeServiceMutationKey() {
  return ['InitializeService', '/InitializeService', 'POST'] as const
}

export function getPostInitializeServiceMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.InitializeService.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.InitializeService.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.InitializeService.post>[0]
      options?: Parameters<typeof client.InitializeService.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInitializeServiceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.InitializeService.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostInitializeService<
  TError = Exclude<Awaited<ReturnType<typeof client.InitializeService.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.InitializeService.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.InitializeService.post>[0]
            options?: Parameters<typeof client.InitializeService.post>[1]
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
  const mutationDefaults = getPostInitializeServiceMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostListApplicationsMutationKey() {
  return ['ListApplications', '/ListApplications', 'POST'] as const
}

export function getPostListApplicationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ListApplications.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.ListApplications.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.ListApplications.post>[0]
      options?: Parameters<typeof client.ListApplications.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostListApplicationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ListApplications.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostListApplications<
  TError = Exclude<Awaited<ReturnType<typeof client.ListApplications.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.ListApplications.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.ListApplications.post>[0]
            options?: Parameters<typeof client.ListApplications.post>[1]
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
  const mutationDefaults = getPostListApplicationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostListExportErrorsMutationKey() {
  return ['ListExportErrors', '/ListExportErrors', 'POST'] as const
}

export function getPostListExportErrorsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ListExportErrors.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.ListExportErrors.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.ListExportErrors.post>[0]
      options?: Parameters<typeof client.ListExportErrors.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostListExportErrorsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ListExportErrors.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostListExportErrors<
  TError = Exclude<Awaited<ReturnType<typeof client.ListExportErrors.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.ListExportErrors.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.ListExportErrors.post>[0]
            options?: Parameters<typeof client.ListExportErrors.post>[1]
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
  const mutationDefaults = getPostListExportErrorsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostListExportsMutationKey() {
  return ['ListExports', '/ListExports', 'POST'] as const
}

export function getPostListExportsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ListExports.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.ListExports.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.ListExports.post>[0]
      options?: Parameters<typeof client.ListExports.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostListExportsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ListExports.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostListExports<
  TError = Exclude<Awaited<ReturnType<typeof client.ListExports.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.ListExports.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.ListExports.post>[0]
            options?: Parameters<typeof client.ListExports.post>[1]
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
  const mutationDefaults = getPostListExportsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostListImportErrorsMutationKey() {
  return ['ListImportErrors', '/ListImportErrors', 'POST'] as const
}

export function getPostListImportErrorsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ListImportErrors.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.ListImportErrors.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.ListImportErrors.post>[0]
      options?: Parameters<typeof client.ListImportErrors.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostListImportErrorsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ListImportErrors.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostListImportErrors<
  TError = Exclude<Awaited<ReturnType<typeof client.ListImportErrors.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.ListImportErrors.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.ListImportErrors.post>[0]
            options?: Parameters<typeof client.ListImportErrors.post>[1]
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
  const mutationDefaults = getPostListImportErrorsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostListImportsMutationKey() {
  return ['ListImports', '/ListImports', 'POST'] as const
}

export function getPostListImportsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ListImports.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.ListImports.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.ListImports.post>[0]
      options?: Parameters<typeof client.ListImports.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostListImportsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ListImports.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostListImports<
  TError = Exclude<Awaited<ReturnType<typeof client.ListImports.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.ListImports.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.ListImports.post>[0]
            options?: Parameters<typeof client.ListImports.post>[1]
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
  const mutationDefaults = getPostListImportsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostListSourceServerActionsMutationKey() {
  return ['ListSourceServerActions', '/ListSourceServerActions', 'POST'] as const
}

export function getPostListSourceServerActionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ListSourceServerActions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.ListSourceServerActions.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.ListSourceServerActions.post>[0]
      options?: Parameters<typeof client.ListSourceServerActions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostListSourceServerActionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ListSourceServerActions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostListSourceServerActions<
  TError = Exclude<Awaited<ReturnType<typeof client.ListSourceServerActions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.ListSourceServerActions.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.ListSourceServerActions.post>[0]
            options?: Parameters<typeof client.ListSourceServerActions.post>[1]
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
  const mutationDefaults = getPostListSourceServerActionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTagsResourceArnQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
) {
  return ['tags', '/tags/{resourceArn}', toValue(params)] as const
}

export function getTagsResourceArnQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  options?: Parameters<ReturnType<typeof client.tags>['get']>[0],
) {
  return {
    queryKey: computed(() => getTagsResourceArnQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .tags(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTagsResourceArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTagsResourceArnQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getTagsResourceArnQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .tags(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>) {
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
      const { data, error } = await client.tags(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getPostListTemplateActionsMutationKey() {
  return ['ListTemplateActions', '/ListTemplateActions', 'POST'] as const
}

export function getPostListTemplateActionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ListTemplateActions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.ListTemplateActions.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.ListTemplateActions.post>[0]
      options?: Parameters<typeof client.ListTemplateActions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostListTemplateActionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ListTemplateActions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostListTemplateActions<
  TError = Exclude<Awaited<ReturnType<typeof client.ListTemplateActions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.ListTemplateActions.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.ListTemplateActions.post>[0]
            options?: Parameters<typeof client.ListTemplateActions.post>[1]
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
  const mutationDefaults = getPostListTemplateActionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostListWavesMutationKey() {
  return ['ListWaves', '/ListWaves', 'POST'] as const
}

export function getPostListWavesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ListWaves.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.ListWaves.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.ListWaves.post>[0]
      options?: Parameters<typeof client.ListWaves.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostListWavesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ListWaves.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostListWaves<
  TError = Exclude<Awaited<ReturnType<typeof client.ListWaves.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.ListWaves.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.ListWaves.post>[0]
            options?: Parameters<typeof client.ListWaves.post>[1]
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
  const mutationDefaults = getPostListWavesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostMarkAsArchivedMutationKey() {
  return ['MarkAsArchived', '/MarkAsArchived', 'POST'] as const
}

export function getPostMarkAsArchivedMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.MarkAsArchived.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.MarkAsArchived.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.MarkAsArchived.post>[0]
      options?: Parameters<typeof client.MarkAsArchived.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMarkAsArchivedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.MarkAsArchived.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMarkAsArchived<
  TError = Exclude<Awaited<ReturnType<typeof client.MarkAsArchived.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.MarkAsArchived.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.MarkAsArchived.post>[0]
            options?: Parameters<typeof client.MarkAsArchived.post>[1]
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
  const mutationDefaults = getPostMarkAsArchivedMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostPutSourceServerActionMutationKey() {
  return ['PutSourceServerAction', '/PutSourceServerAction', 'POST'] as const
}

export function getPostPutSourceServerActionMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.PutSourceServerAction.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.PutSourceServerAction.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.PutSourceServerAction.post>[0]
      options?: Parameters<typeof client.PutSourceServerAction.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPutSourceServerActionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.PutSourceServerAction.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPutSourceServerAction<
  TError = Exclude<Awaited<ReturnType<typeof client.PutSourceServerAction.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.PutSourceServerAction.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.PutSourceServerAction.post>[0]
            options?: Parameters<typeof client.PutSourceServerAction.post>[1]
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
  const mutationDefaults = getPostPutSourceServerActionMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostPutTemplateActionMutationKey() {
  return ['PutTemplateAction', '/PutTemplateAction', 'POST'] as const
}

export function getPostPutTemplateActionMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.PutTemplateAction.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.PutTemplateAction.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.PutTemplateAction.post>[0]
      options?: Parameters<typeof client.PutTemplateAction.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPutTemplateActionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.PutTemplateAction.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPutTemplateAction<
  TError = Exclude<Awaited<ReturnType<typeof client.PutTemplateAction.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.PutTemplateAction.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.PutTemplateAction.post>[0]
            options?: Parameters<typeof client.PutTemplateAction.post>[1]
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
  const mutationDefaults = getPostPutTemplateActionMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostRemoveSourceServerActionMutationKey() {
  return ['RemoveSourceServerAction', '/RemoveSourceServerAction', 'POST'] as const
}

export function getPostRemoveSourceServerActionMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.RemoveSourceServerAction.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.RemoveSourceServerAction.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.RemoveSourceServerAction.post>[0]
      options?: Parameters<typeof client.RemoveSourceServerAction.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRemoveSourceServerActionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.RemoveSourceServerAction.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRemoveSourceServerAction<
  TError = Exclude<Awaited<ReturnType<typeof client.RemoveSourceServerAction.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.RemoveSourceServerAction.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.RemoveSourceServerAction.post>[0]
            options?: Parameters<typeof client.RemoveSourceServerAction.post>[1]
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
  const mutationDefaults = getPostRemoveSourceServerActionMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostRemoveTemplateActionMutationKey() {
  return ['RemoveTemplateAction', '/RemoveTemplateAction', 'POST'] as const
}

export function getPostRemoveTemplateActionMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.RemoveTemplateAction.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.RemoveTemplateAction.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.RemoveTemplateAction.post>[0]
      options?: Parameters<typeof client.RemoveTemplateAction.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRemoveTemplateActionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.RemoveTemplateAction.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRemoveTemplateAction<
  TError = Exclude<Awaited<ReturnType<typeof client.RemoveTemplateAction.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.RemoveTemplateAction.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.RemoveTemplateAction.post>[0]
            options?: Parameters<typeof client.RemoveTemplateAction.post>[1]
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
  const mutationDefaults = getPostRemoveTemplateActionMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostRetryDataReplicationMutationKey() {
  return ['RetryDataReplication', '/RetryDataReplication', 'POST'] as const
}

export function getPostRetryDataReplicationMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.RetryDataReplication.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.RetryDataReplication.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.RetryDataReplication.post>[0]
      options?: Parameters<typeof client.RetryDataReplication.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRetryDataReplicationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.RetryDataReplication.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRetryDataReplication<
  TError = Exclude<Awaited<ReturnType<typeof client.RetryDataReplication.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.RetryDataReplication.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.RetryDataReplication.post>[0]
            options?: Parameters<typeof client.RetryDataReplication.post>[1]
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
  const mutationDefaults = getPostRetryDataReplicationMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostStartCutoverMutationKey() {
  return ['StartCutover', '/StartCutover', 'POST'] as const
}

export function getPostStartCutoverMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.StartCutover.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.StartCutover.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.StartCutover.post>[0]
      options?: Parameters<typeof client.StartCutover.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStartCutoverMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.StartCutover.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostStartCutover<
  TError = Exclude<Awaited<ReturnType<typeof client.StartCutover.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.StartCutover.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.StartCutover.post>[0]
            options?: Parameters<typeof client.StartCutover.post>[1]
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
  const mutationDefaults = getPostStartCutoverMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostStartExportMutationKey() {
  return ['StartExport', '/StartExport', 'POST'] as const
}

export function getPostStartExportMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.StartExport.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.StartExport.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.StartExport.post>[0]
      options?: Parameters<typeof client.StartExport.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStartExportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.StartExport.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostStartExport<
  TError = Exclude<Awaited<ReturnType<typeof client.StartExport.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.StartExport.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.StartExport.post>[0]
            options?: Parameters<typeof client.StartExport.post>[1]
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
  const mutationDefaults = getPostStartExportMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostStartImportMutationKey() {
  return ['StartImport', '/StartImport', 'POST'] as const
}

export function getPostStartImportMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.StartImport.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.StartImport.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.StartImport.post>[0]
      options?: Parameters<typeof client.StartImport.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStartImportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.StartImport.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostStartImport<
  TError = Exclude<Awaited<ReturnType<typeof client.StartImport.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.StartImport.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.StartImport.post>[0]
            options?: Parameters<typeof client.StartImport.post>[1]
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
  const mutationDefaults = getPostStartImportMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostStartReplicationMutationKey() {
  return ['StartReplication', '/StartReplication', 'POST'] as const
}

export function getPostStartReplicationMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.StartReplication.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.StartReplication.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.StartReplication.post>[0]
      options?: Parameters<typeof client.StartReplication.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStartReplicationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.StartReplication.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostStartReplication<
  TError = Exclude<Awaited<ReturnType<typeof client.StartReplication.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.StartReplication.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.StartReplication.post>[0]
            options?: Parameters<typeof client.StartReplication.post>[1]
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
  const mutationDefaults = getPostStartReplicationMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostStartTestMutationKey() {
  return ['StartTest', '/StartTest', 'POST'] as const
}

export function getPostStartTestMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.StartTest.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.StartTest.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.StartTest.post>[0]
      options?: Parameters<typeof client.StartTest.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStartTestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.StartTest.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostStartTest<
  TError = Exclude<Awaited<ReturnType<typeof client.StartTest.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.StartTest.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.StartTest.post>[0]
            options?: Parameters<typeof client.StartTest.post>[1]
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
  const mutationDefaults = getPostStartTestMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostTerminateTargetInstancesMutationKey() {
  return ['TerminateTargetInstances', '/TerminateTargetInstances', 'POST'] as const
}

export function getPostTerminateTargetInstancesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.TerminateTargetInstances.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.TerminateTargetInstances.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.TerminateTargetInstances.post>[0]
      options?: Parameters<typeof client.TerminateTargetInstances.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTerminateTargetInstancesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.TerminateTargetInstances.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTerminateTargetInstances<
  TError = Exclude<Awaited<ReturnType<typeof client.TerminateTargetInstances.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.TerminateTargetInstances.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.TerminateTargetInstances.post>[0]
            options?: Parameters<typeof client.TerminateTargetInstances.post>[1]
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
  const mutationDefaults = getPostTerminateTargetInstancesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostUnarchiveApplicationMutationKey() {
  return ['UnarchiveApplication', '/UnarchiveApplication', 'POST'] as const
}

export function getPostUnarchiveApplicationMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.UnarchiveApplication.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.UnarchiveApplication.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.UnarchiveApplication.post>[0]
      options?: Parameters<typeof client.UnarchiveApplication.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUnarchiveApplicationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.UnarchiveApplication.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUnarchiveApplication<
  TError = Exclude<Awaited<ReturnType<typeof client.UnarchiveApplication.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.UnarchiveApplication.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.UnarchiveApplication.post>[0]
            options?: Parameters<typeof client.UnarchiveApplication.post>[1]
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
  const mutationDefaults = getPostUnarchiveApplicationMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostUnarchiveWaveMutationKey() {
  return ['UnarchiveWave', '/UnarchiveWave', 'POST'] as const
}

export function getPostUnarchiveWaveMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.UnarchiveWave.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.UnarchiveWave.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.UnarchiveWave.post>[0]
      options?: Parameters<typeof client.UnarchiveWave.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUnarchiveWaveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.UnarchiveWave.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUnarchiveWave<
  TError = Exclude<Awaited<ReturnType<typeof client.UnarchiveWave.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.UnarchiveWave.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.UnarchiveWave.post>[0]
            options?: Parameters<typeof client.UnarchiveWave.post>[1]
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
  const mutationDefaults = getPostUnarchiveWaveMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostUpdateApplicationMutationKey() {
  return ['UpdateApplication', '/UpdateApplication', 'POST'] as const
}

export function getPostUpdateApplicationMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.UpdateApplication.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.UpdateApplication.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.UpdateApplication.post>[0]
      options?: Parameters<typeof client.UpdateApplication.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUpdateApplicationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.UpdateApplication.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUpdateApplication<
  TError = Exclude<Awaited<ReturnType<typeof client.UpdateApplication.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.UpdateApplication.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.UpdateApplication.post>[0]
            options?: Parameters<typeof client.UpdateApplication.post>[1]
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
  const mutationDefaults = getPostUpdateApplicationMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostUpdateLaunchConfigurationMutationKey() {
  return ['UpdateLaunchConfiguration', '/UpdateLaunchConfiguration', 'POST'] as const
}

export function getPostUpdateLaunchConfigurationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.UpdateLaunchConfiguration.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.UpdateLaunchConfiguration.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.UpdateLaunchConfiguration.post>[0]
      options?: Parameters<typeof client.UpdateLaunchConfiguration.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUpdateLaunchConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.UpdateLaunchConfiguration.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUpdateLaunchConfiguration<
  TError = Exclude<
    Awaited<ReturnType<typeof client.UpdateLaunchConfiguration.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.UpdateLaunchConfiguration.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.UpdateLaunchConfiguration.post>[0]
            options?: Parameters<typeof client.UpdateLaunchConfiguration.post>[1]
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
  const mutationDefaults = getPostUpdateLaunchConfigurationMutationOptions<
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

export function getPostUpdateLaunchConfigurationTemplateMutationKey() {
  return [
    'UpdateLaunchConfigurationTemplate',
    '/UpdateLaunchConfigurationTemplate',
    'POST',
  ] as const
}

export function getPostUpdateLaunchConfigurationTemplateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.UpdateLaunchConfigurationTemplate.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.UpdateLaunchConfigurationTemplate.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.UpdateLaunchConfigurationTemplate.post>[0]
      options?: Parameters<typeof client.UpdateLaunchConfigurationTemplate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUpdateLaunchConfigurationTemplateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.UpdateLaunchConfigurationTemplate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUpdateLaunchConfigurationTemplate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.UpdateLaunchConfigurationTemplate.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.UpdateLaunchConfigurationTemplate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.UpdateLaunchConfigurationTemplate.post>[0]
            options?: Parameters<typeof client.UpdateLaunchConfigurationTemplate.post>[1]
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
  const mutationDefaults = getPostUpdateLaunchConfigurationTemplateMutationOptions<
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

export function getPostUpdateReplicationConfigurationMutationKey() {
  return ['UpdateReplicationConfiguration', '/UpdateReplicationConfiguration', 'POST'] as const
}

export function getPostUpdateReplicationConfigurationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.UpdateReplicationConfiguration.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.UpdateReplicationConfiguration.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.UpdateReplicationConfiguration.post>[0]
      options?: Parameters<typeof client.UpdateReplicationConfiguration.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUpdateReplicationConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.UpdateReplicationConfiguration.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUpdateReplicationConfiguration<
  TError = Exclude<
    Awaited<ReturnType<typeof client.UpdateReplicationConfiguration.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.UpdateReplicationConfiguration.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.UpdateReplicationConfiguration.post>[0]
            options?: Parameters<typeof client.UpdateReplicationConfiguration.post>[1]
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
  const mutationDefaults = getPostUpdateReplicationConfigurationMutationOptions<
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

export function getPostUpdateReplicationConfigurationTemplateMutationKey() {
  return [
    'UpdateReplicationConfigurationTemplate',
    '/UpdateReplicationConfigurationTemplate',
    'POST',
  ] as const
}

export function getPostUpdateReplicationConfigurationTemplateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.UpdateReplicationConfigurationTemplate.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.UpdateReplicationConfigurationTemplate.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.UpdateReplicationConfigurationTemplate.post>[0]
      options?: Parameters<typeof client.UpdateReplicationConfigurationTemplate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUpdateReplicationConfigurationTemplateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.UpdateReplicationConfigurationTemplate.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostUpdateReplicationConfigurationTemplate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.UpdateReplicationConfigurationTemplate.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.UpdateReplicationConfigurationTemplate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.UpdateReplicationConfigurationTemplate.post>[0]
            options?: Parameters<typeof client.UpdateReplicationConfigurationTemplate.post>[1]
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
  const mutationDefaults = getPostUpdateReplicationConfigurationTemplateMutationOptions<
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

export function getPostUpdateSourceServerReplicationTypeMutationKey() {
  return [
    'UpdateSourceServerReplicationType',
    '/UpdateSourceServerReplicationType',
    'POST',
  ] as const
}

export function getPostUpdateSourceServerReplicationTypeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.UpdateSourceServerReplicationType.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.UpdateSourceServerReplicationType.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.UpdateSourceServerReplicationType.post>[0]
      options?: Parameters<typeof client.UpdateSourceServerReplicationType.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUpdateSourceServerReplicationTypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.UpdateSourceServerReplicationType.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUpdateSourceServerReplicationType<
  TError = Exclude<
    Awaited<ReturnType<typeof client.UpdateSourceServerReplicationType.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.UpdateSourceServerReplicationType.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.UpdateSourceServerReplicationType.post>[0]
            options?: Parameters<typeof client.UpdateSourceServerReplicationType.post>[1]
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
  const mutationDefaults = getPostUpdateSourceServerReplicationTypeMutationOptions<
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

export function getPostUpdateWaveMutationKey() {
  return ['UpdateWave', '/UpdateWave', 'POST'] as const
}

export function getPostUpdateWaveMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.UpdateWave.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.UpdateWave.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.UpdateWave.post>[0]
      options?: Parameters<typeof client.UpdateWave.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUpdateWaveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.UpdateWave.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUpdateWave<
  TError = Exclude<Awaited<ReturnType<typeof client.UpdateWave.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.UpdateWave.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.UpdateWave.post>[0]
            options?: Parameters<typeof client.UpdateWave.post>[1]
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
  const mutationDefaults = getPostUpdateWaveMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
