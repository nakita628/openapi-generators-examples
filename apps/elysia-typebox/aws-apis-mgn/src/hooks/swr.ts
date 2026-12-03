import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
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

export function getPostArchiveApplicationKey() {
  return ['ArchiveApplication', '/ArchiveApplication', 'POST'] as const
}

export function usePostArchiveApplication<
  TError = Exclude<Awaited<ReturnType<typeof client.ArchiveApplication.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.ArchiveApplication.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ArchiveApplication.post>[0]
      options?: Parameters<typeof client.ArchiveApplication.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostArchiveApplicationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.ArchiveApplication.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ArchiveApplication.post>[0]
        options?: Parameters<typeof client.ArchiveApplication.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ArchiveApplication.post>[0]
            options?: Parameters<typeof client.ArchiveApplication.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.ArchiveApplication.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostArchiveWaveKey() {
  return ['ArchiveWave', '/ArchiveWave', 'POST'] as const
}

export function usePostArchiveWave<
  TError = Exclude<Awaited<ReturnType<typeof client.ArchiveWave.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.ArchiveWave.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ArchiveWave.post>[0]
      options?: Parameters<typeof client.ArchiveWave.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostArchiveWaveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.ArchiveWave.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ArchiveWave.post>[0]
        options?: Parameters<typeof client.ArchiveWave.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ArchiveWave.post>[0]
            options?: Parameters<typeof client.ArchiveWave.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.ArchiveWave.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAssociateApplicationsKey() {
  return ['AssociateApplications', '/AssociateApplications', 'POST'] as const
}

export function usePostAssociateApplications<
  TError = Exclude<Awaited<ReturnType<typeof client.AssociateApplications.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.AssociateApplications.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.AssociateApplications.post>[0]
      options?: Parameters<typeof client.AssociateApplications.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAssociateApplicationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.AssociateApplications.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.AssociateApplications.post>[0]
        options?: Parameters<typeof client.AssociateApplications.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.AssociateApplications.post>[0]
            options?: Parameters<typeof client.AssociateApplications.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.AssociateApplications.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAssociateSourceServersKey() {
  return ['AssociateSourceServers', '/AssociateSourceServers', 'POST'] as const
}

export function usePostAssociateSourceServers<
  TError = Exclude<Awaited<ReturnType<typeof client.AssociateSourceServers.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.AssociateSourceServers.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.AssociateSourceServers.post>[0]
      options?: Parameters<typeof client.AssociateSourceServers.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAssociateSourceServersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.AssociateSourceServers.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.AssociateSourceServers.post>[0]
        options?: Parameters<typeof client.AssociateSourceServers.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.AssociateSourceServers.post>[0]
            options?: Parameters<typeof client.AssociateSourceServers.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.AssociateSourceServers.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostChangeServerLifeCycleStateKey() {
  return ['ChangeServerLifeCycleState', '/ChangeServerLifeCycleState', 'POST'] as const
}

export function usePostChangeServerLifeCycleState<
  TError = Exclude<
    Awaited<ReturnType<typeof client.ChangeServerLifeCycleState.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.ChangeServerLifeCycleState.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ChangeServerLifeCycleState.post>[0]
      options?: Parameters<typeof client.ChangeServerLifeCycleState.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostChangeServerLifeCycleStateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.ChangeServerLifeCycleState.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ChangeServerLifeCycleState.post>[0]
        options?: Parameters<typeof client.ChangeServerLifeCycleState.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ChangeServerLifeCycleState.post>[0]
            options?: Parameters<typeof client.ChangeServerLifeCycleState.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.ChangeServerLifeCycleState.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCreateApplicationKey() {
  return ['CreateApplication', '/CreateApplication', 'POST'] as const
}

export function usePostCreateApplication<
  TError = Exclude<Awaited<ReturnType<typeof client.CreateApplication.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.CreateApplication.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.CreateApplication.post>[0]
      options?: Parameters<typeof client.CreateApplication.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCreateApplicationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.CreateApplication.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.CreateApplication.post>[0]
        options?: Parameters<typeof client.CreateApplication.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.CreateApplication.post>[0]
            options?: Parameters<typeof client.CreateApplication.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.CreateApplication.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCreateLaunchConfigurationTemplateKey() {
  return [
    'CreateLaunchConfigurationTemplate',
    '/CreateLaunchConfigurationTemplate',
    'POST',
  ] as const
}

export function usePostCreateLaunchConfigurationTemplate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.CreateLaunchConfigurationTemplate.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.CreateLaunchConfigurationTemplate.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.CreateLaunchConfigurationTemplate.post>[0]
      options?: Parameters<typeof client.CreateLaunchConfigurationTemplate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCreateLaunchConfigurationTemplateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.CreateLaunchConfigurationTemplate.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.CreateLaunchConfigurationTemplate.post>[0]
        options?: Parameters<typeof client.CreateLaunchConfigurationTemplate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.CreateLaunchConfigurationTemplate.post>[0]
            options?: Parameters<typeof client.CreateLaunchConfigurationTemplate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.CreateLaunchConfigurationTemplate.post(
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

export function getPostCreateReplicationConfigurationTemplateKey() {
  return [
    'CreateReplicationConfigurationTemplate',
    '/CreateReplicationConfigurationTemplate',
    'POST',
  ] as const
}

export function usePostCreateReplicationConfigurationTemplate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.CreateReplicationConfigurationTemplate.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.CreateReplicationConfigurationTemplate.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.CreateReplicationConfigurationTemplate.post>[0]
      options?: Parameters<typeof client.CreateReplicationConfigurationTemplate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCreateReplicationConfigurationTemplateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.CreateReplicationConfigurationTemplate.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.CreateReplicationConfigurationTemplate.post>[0]
        options?: Parameters<typeof client.CreateReplicationConfigurationTemplate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.CreateReplicationConfigurationTemplate.post>[0]
            options?: Parameters<typeof client.CreateReplicationConfigurationTemplate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.CreateReplicationConfigurationTemplate.post(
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

export function getPostCreateWaveKey() {
  return ['CreateWave', '/CreateWave', 'POST'] as const
}

export function usePostCreateWave<
  TError = Exclude<Awaited<ReturnType<typeof client.CreateWave.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.CreateWave.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.CreateWave.post>[0]
      options?: Parameters<typeof client.CreateWave.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCreateWaveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.CreateWave.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.CreateWave.post>[0]
        options?: Parameters<typeof client.CreateWave.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.CreateWave.post>[0]
            options?: Parameters<typeof client.CreateWave.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.CreateWave.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDeleteApplicationKey() {
  return ['DeleteApplication', '/DeleteApplication', 'POST'] as const
}

export function usePostDeleteApplication<
  TError = Exclude<Awaited<ReturnType<typeof client.DeleteApplication.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.DeleteApplication.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.DeleteApplication.post>[0]
      options?: Parameters<typeof client.DeleteApplication.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDeleteApplicationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.DeleteApplication.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.DeleteApplication.post>[0]
        options?: Parameters<typeof client.DeleteApplication.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.DeleteApplication.post>[0]
            options?: Parameters<typeof client.DeleteApplication.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.DeleteApplication.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDeleteJobKey() {
  return ['DeleteJob', '/DeleteJob', 'POST'] as const
}

export function usePostDeleteJob<
  TError = Exclude<Awaited<ReturnType<typeof client.DeleteJob.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.DeleteJob.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.DeleteJob.post>[0]
      options?: Parameters<typeof client.DeleteJob.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDeleteJobKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.DeleteJob.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.DeleteJob.post>[0]
        options?: Parameters<typeof client.DeleteJob.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.DeleteJob.post>[0]
            options?: Parameters<typeof client.DeleteJob.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.DeleteJob.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDeleteLaunchConfigurationTemplateKey() {
  return [
    'DeleteLaunchConfigurationTemplate',
    '/DeleteLaunchConfigurationTemplate',
    'POST',
  ] as const
}

export function usePostDeleteLaunchConfigurationTemplate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.DeleteLaunchConfigurationTemplate.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.DeleteLaunchConfigurationTemplate.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.DeleteLaunchConfigurationTemplate.post>[0]
      options?: Parameters<typeof client.DeleteLaunchConfigurationTemplate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDeleteLaunchConfigurationTemplateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.DeleteLaunchConfigurationTemplate.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.DeleteLaunchConfigurationTemplate.post>[0]
        options?: Parameters<typeof client.DeleteLaunchConfigurationTemplate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.DeleteLaunchConfigurationTemplate.post>[0]
            options?: Parameters<typeof client.DeleteLaunchConfigurationTemplate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.DeleteLaunchConfigurationTemplate.post(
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

export function getPostDeleteReplicationConfigurationTemplateKey() {
  return [
    'DeleteReplicationConfigurationTemplate',
    '/DeleteReplicationConfigurationTemplate',
    'POST',
  ] as const
}

export function usePostDeleteReplicationConfigurationTemplate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.DeleteReplicationConfigurationTemplate.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.DeleteReplicationConfigurationTemplate.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.DeleteReplicationConfigurationTemplate.post>[0]
      options?: Parameters<typeof client.DeleteReplicationConfigurationTemplate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDeleteReplicationConfigurationTemplateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.DeleteReplicationConfigurationTemplate.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.DeleteReplicationConfigurationTemplate.post>[0]
        options?: Parameters<typeof client.DeleteReplicationConfigurationTemplate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.DeleteReplicationConfigurationTemplate.post>[0]
            options?: Parameters<typeof client.DeleteReplicationConfigurationTemplate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.DeleteReplicationConfigurationTemplate.post(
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

export function getPostDeleteSourceServerKey() {
  return ['DeleteSourceServer', '/DeleteSourceServer', 'POST'] as const
}

export function usePostDeleteSourceServer<
  TError = Exclude<Awaited<ReturnType<typeof client.DeleteSourceServer.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.DeleteSourceServer.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.DeleteSourceServer.post>[0]
      options?: Parameters<typeof client.DeleteSourceServer.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDeleteSourceServerKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.DeleteSourceServer.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.DeleteSourceServer.post>[0]
        options?: Parameters<typeof client.DeleteSourceServer.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.DeleteSourceServer.post>[0]
            options?: Parameters<typeof client.DeleteSourceServer.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.DeleteSourceServer.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDeleteVcenterClientKey() {
  return ['DeleteVcenterClient', '/DeleteVcenterClient', 'POST'] as const
}

export function usePostDeleteVcenterClient<
  TError = Exclude<Awaited<ReturnType<typeof client.DeleteVcenterClient.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.DeleteVcenterClient.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.DeleteVcenterClient.post>[0]
      options?: Parameters<typeof client.DeleteVcenterClient.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDeleteVcenterClientKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.DeleteVcenterClient.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.DeleteVcenterClient.post>[0]
        options?: Parameters<typeof client.DeleteVcenterClient.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.DeleteVcenterClient.post>[0]
            options?: Parameters<typeof client.DeleteVcenterClient.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.DeleteVcenterClient.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDeleteWaveKey() {
  return ['DeleteWave', '/DeleteWave', 'POST'] as const
}

export function usePostDeleteWave<
  TError = Exclude<Awaited<ReturnType<typeof client.DeleteWave.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.DeleteWave.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.DeleteWave.post>[0]
      options?: Parameters<typeof client.DeleteWave.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDeleteWaveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.DeleteWave.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.DeleteWave.post>[0]
        options?: Parameters<typeof client.DeleteWave.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.DeleteWave.post>[0]
            options?: Parameters<typeof client.DeleteWave.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.DeleteWave.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDescribeJobLogItemsKey() {
  return ['DescribeJobLogItems', '/DescribeJobLogItems', 'POST'] as const
}

export function usePostDescribeJobLogItems<
  TError = Exclude<Awaited<ReturnType<typeof client.DescribeJobLogItems.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.DescribeJobLogItems.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.DescribeJobLogItems.post>[0]
      options?: Parameters<typeof client.DescribeJobLogItems.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDescribeJobLogItemsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.DescribeJobLogItems.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.DescribeJobLogItems.post>[0]
        options?: Parameters<typeof client.DescribeJobLogItems.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.DescribeJobLogItems.post>[0]
            options?: Parameters<typeof client.DescribeJobLogItems.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.DescribeJobLogItems.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDescribeJobsKey() {
  return ['DescribeJobs', '/DescribeJobs', 'POST'] as const
}

export function usePostDescribeJobs<
  TError = Exclude<Awaited<ReturnType<typeof client.DescribeJobs.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.DescribeJobs.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.DescribeJobs.post>[0]
      options?: Parameters<typeof client.DescribeJobs.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDescribeJobsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.DescribeJobs.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.DescribeJobs.post>[0]
        options?: Parameters<typeof client.DescribeJobs.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.DescribeJobs.post>[0]
            options?: Parameters<typeof client.DescribeJobs.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.DescribeJobs.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDescribeLaunchConfigurationTemplatesKey() {
  return [
    'DescribeLaunchConfigurationTemplates',
    '/DescribeLaunchConfigurationTemplates',
    'POST',
  ] as const
}

export function usePostDescribeLaunchConfigurationTemplates<
  TError = Exclude<
    Awaited<ReturnType<typeof client.DescribeLaunchConfigurationTemplates.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.DescribeLaunchConfigurationTemplates.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.DescribeLaunchConfigurationTemplates.post>[0]
      options?: Parameters<typeof client.DescribeLaunchConfigurationTemplates.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDescribeLaunchConfigurationTemplatesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.DescribeLaunchConfigurationTemplates.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.DescribeLaunchConfigurationTemplates.post>[0]
        options?: Parameters<typeof client.DescribeLaunchConfigurationTemplates.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.DescribeLaunchConfigurationTemplates.post>[0]
            options?: Parameters<typeof client.DescribeLaunchConfigurationTemplates.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.DescribeLaunchConfigurationTemplates.post(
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

export function getPostDescribeReplicationConfigurationTemplatesKey() {
  return [
    'DescribeReplicationConfigurationTemplates',
    '/DescribeReplicationConfigurationTemplates',
    'POST',
  ] as const
}

export function usePostDescribeReplicationConfigurationTemplates<
  TError = Exclude<
    Awaited<ReturnType<typeof client.DescribeReplicationConfigurationTemplates.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.DescribeReplicationConfigurationTemplates.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.DescribeReplicationConfigurationTemplates.post>[0]
      options?: Parameters<typeof client.DescribeReplicationConfigurationTemplates.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDescribeReplicationConfigurationTemplatesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.DescribeReplicationConfigurationTemplates.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.DescribeReplicationConfigurationTemplates.post>[0]
        options?: Parameters<typeof client.DescribeReplicationConfigurationTemplates.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.DescribeReplicationConfigurationTemplates.post>[0]
            options?: Parameters<typeof client.DescribeReplicationConfigurationTemplates.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.DescribeReplicationConfigurationTemplates.post(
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

export function getPostDescribeSourceServersKey() {
  return ['DescribeSourceServers', '/DescribeSourceServers', 'POST'] as const
}

export function usePostDescribeSourceServers<
  TError = Exclude<Awaited<ReturnType<typeof client.DescribeSourceServers.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.DescribeSourceServers.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.DescribeSourceServers.post>[0]
      options?: Parameters<typeof client.DescribeSourceServers.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDescribeSourceServersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.DescribeSourceServers.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.DescribeSourceServers.post>[0]
        options?: Parameters<typeof client.DescribeSourceServers.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.DescribeSourceServers.post>[0]
            options?: Parameters<typeof client.DescribeSourceServers.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.DescribeSourceServers.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDescribeVcenterClientsKey(
  options?: Parameters<typeof client.DescribeVcenterClients.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['DescribeVcenterClients', '/DescribeVcenterClients', keyArgs] as const
}

export function useGetDescribeVcenterClients<
  TError = Exclude<Awaited<ReturnType<typeof client.DescribeVcenterClients.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.DescribeVcenterClients.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.DescribeVcenterClients.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDescribeVcenterClientsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.DescribeVcenterClients.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.DescribeVcenterClients.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDescribeVcenterClients<
  TError = Exclude<Awaited<ReturnType<typeof client.DescribeVcenterClients.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.DescribeVcenterClients.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.DescribeVcenterClients.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDescribeVcenterClientsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.DescribeVcenterClients.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.DescribeVcenterClients.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDisassociateApplicationsKey() {
  return ['DisassociateApplications', '/DisassociateApplications', 'POST'] as const
}

export function usePostDisassociateApplications<
  TError = Exclude<Awaited<ReturnType<typeof client.DisassociateApplications.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.DisassociateApplications.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.DisassociateApplications.post>[0]
      options?: Parameters<typeof client.DisassociateApplications.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDisassociateApplicationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.DisassociateApplications.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.DisassociateApplications.post>[0]
        options?: Parameters<typeof client.DisassociateApplications.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.DisassociateApplications.post>[0]
            options?: Parameters<typeof client.DisassociateApplications.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.DisassociateApplications.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDisassociateSourceServersKey() {
  return ['DisassociateSourceServers', '/DisassociateSourceServers', 'POST'] as const
}

export function usePostDisassociateSourceServers<
  TError = Exclude<
    Awaited<ReturnType<typeof client.DisassociateSourceServers.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.DisassociateSourceServers.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.DisassociateSourceServers.post>[0]
      options?: Parameters<typeof client.DisassociateSourceServers.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDisassociateSourceServersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.DisassociateSourceServers.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.DisassociateSourceServers.post>[0]
        options?: Parameters<typeof client.DisassociateSourceServers.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.DisassociateSourceServers.post>[0]
            options?: Parameters<typeof client.DisassociateSourceServers.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.DisassociateSourceServers.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDisconnectFromServiceKey() {
  return ['DisconnectFromService', '/DisconnectFromService', 'POST'] as const
}

export function usePostDisconnectFromService<
  TError = Exclude<Awaited<ReturnType<typeof client.DisconnectFromService.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.DisconnectFromService.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.DisconnectFromService.post>[0]
      options?: Parameters<typeof client.DisconnectFromService.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDisconnectFromServiceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.DisconnectFromService.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.DisconnectFromService.post>[0]
        options?: Parameters<typeof client.DisconnectFromService.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.DisconnectFromService.post>[0]
            options?: Parameters<typeof client.DisconnectFromService.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.DisconnectFromService.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostFinalizeCutoverKey() {
  return ['FinalizeCutover', '/FinalizeCutover', 'POST'] as const
}

export function usePostFinalizeCutover<
  TError = Exclude<Awaited<ReturnType<typeof client.FinalizeCutover.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.FinalizeCutover.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.FinalizeCutover.post>[0]
      options?: Parameters<typeof client.FinalizeCutover.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostFinalizeCutoverKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.FinalizeCutover.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.FinalizeCutover.post>[0]
        options?: Parameters<typeof client.FinalizeCutover.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.FinalizeCutover.post>[0]
            options?: Parameters<typeof client.FinalizeCutover.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.FinalizeCutover.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGetLaunchConfigurationKey() {
  return ['GetLaunchConfiguration', '/GetLaunchConfiguration', 'POST'] as const
}

export function usePostGetLaunchConfiguration<
  TError = Exclude<Awaited<ReturnType<typeof client.GetLaunchConfiguration.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.GetLaunchConfiguration.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.GetLaunchConfiguration.post>[0]
      options?: Parameters<typeof client.GetLaunchConfiguration.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGetLaunchConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.GetLaunchConfiguration.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.GetLaunchConfiguration.post>[0]
        options?: Parameters<typeof client.GetLaunchConfiguration.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.GetLaunchConfiguration.post>[0]
            options?: Parameters<typeof client.GetLaunchConfiguration.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.GetLaunchConfiguration.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGetReplicationConfigurationKey() {
  return ['GetReplicationConfiguration', '/GetReplicationConfiguration', 'POST'] as const
}

export function usePostGetReplicationConfiguration<
  TError = Exclude<
    Awaited<ReturnType<typeof client.GetReplicationConfiguration.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.GetReplicationConfiguration.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.GetReplicationConfiguration.post>[0]
      options?: Parameters<typeof client.GetReplicationConfiguration.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGetReplicationConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.GetReplicationConfiguration.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.GetReplicationConfiguration.post>[0]
        options?: Parameters<typeof client.GetReplicationConfiguration.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.GetReplicationConfiguration.post>[0]
            options?: Parameters<typeof client.GetReplicationConfiguration.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.GetReplicationConfiguration.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostInitializeServiceKey() {
  return ['InitializeService', '/InitializeService', 'POST'] as const
}

export function usePostInitializeService<
  TError = Exclude<Awaited<ReturnType<typeof client.InitializeService.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.InitializeService.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.InitializeService.post>[0]
      options?: Parameters<typeof client.InitializeService.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostInitializeServiceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.InitializeService.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.InitializeService.post>[0]
        options?: Parameters<typeof client.InitializeService.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.InitializeService.post>[0]
            options?: Parameters<typeof client.InitializeService.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.InitializeService.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostListApplicationsKey() {
  return ['ListApplications', '/ListApplications', 'POST'] as const
}

export function usePostListApplications<
  TError = Exclude<Awaited<ReturnType<typeof client.ListApplications.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.ListApplications.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ListApplications.post>[0]
      options?: Parameters<typeof client.ListApplications.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostListApplicationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.ListApplications.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ListApplications.post>[0]
        options?: Parameters<typeof client.ListApplications.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ListApplications.post>[0]
            options?: Parameters<typeof client.ListApplications.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.ListApplications.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostListExportErrorsKey() {
  return ['ListExportErrors', '/ListExportErrors', 'POST'] as const
}

export function usePostListExportErrors<
  TError = Exclude<Awaited<ReturnType<typeof client.ListExportErrors.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.ListExportErrors.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ListExportErrors.post>[0]
      options?: Parameters<typeof client.ListExportErrors.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostListExportErrorsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.ListExportErrors.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ListExportErrors.post>[0]
        options?: Parameters<typeof client.ListExportErrors.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ListExportErrors.post>[0]
            options?: Parameters<typeof client.ListExportErrors.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.ListExportErrors.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostListExportsKey() {
  return ['ListExports', '/ListExports', 'POST'] as const
}

export function usePostListExports<
  TError = Exclude<Awaited<ReturnType<typeof client.ListExports.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.ListExports.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ListExports.post>[0]
      options?: Parameters<typeof client.ListExports.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostListExportsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.ListExports.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ListExports.post>[0]
        options?: Parameters<typeof client.ListExports.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ListExports.post>[0]
            options?: Parameters<typeof client.ListExports.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.ListExports.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostListImportErrorsKey() {
  return ['ListImportErrors', '/ListImportErrors', 'POST'] as const
}

export function usePostListImportErrors<
  TError = Exclude<Awaited<ReturnType<typeof client.ListImportErrors.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.ListImportErrors.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ListImportErrors.post>[0]
      options?: Parameters<typeof client.ListImportErrors.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostListImportErrorsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.ListImportErrors.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ListImportErrors.post>[0]
        options?: Parameters<typeof client.ListImportErrors.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ListImportErrors.post>[0]
            options?: Parameters<typeof client.ListImportErrors.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.ListImportErrors.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostListImportsKey() {
  return ['ListImports', '/ListImports', 'POST'] as const
}

export function usePostListImports<
  TError = Exclude<Awaited<ReturnType<typeof client.ListImports.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.ListImports.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ListImports.post>[0]
      options?: Parameters<typeof client.ListImports.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostListImportsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.ListImports.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ListImports.post>[0]
        options?: Parameters<typeof client.ListImports.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ListImports.post>[0]
            options?: Parameters<typeof client.ListImports.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.ListImports.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostListSourceServerActionsKey() {
  return ['ListSourceServerActions', '/ListSourceServerActions', 'POST'] as const
}

export function usePostListSourceServerActions<
  TError = Exclude<Awaited<ReturnType<typeof client.ListSourceServerActions.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.ListSourceServerActions.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ListSourceServerActions.post>[0]
      options?: Parameters<typeof client.ListSourceServerActions.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostListSourceServerActionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.ListSourceServerActions.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ListSourceServerActions.post>[0]
        options?: Parameters<typeof client.ListSourceServerActions.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ListSourceServerActions.post>[0]
            options?: Parameters<typeof client.ListSourceServerActions.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.ListSourceServerActions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTagsResourceArnKey(params: Parameters<typeof client.tags>[0]) {
  return ['tags', '/tags/{resourceArn}', params] as const
}

export function useGetTagsResourceArn<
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
        ? getGetTagsResourceArnKey(params)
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

export function useImmutableGetTagsResourceArn<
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
        ? getGetTagsResourceArnKey(params)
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

export function getPostListTemplateActionsKey() {
  return ['ListTemplateActions', '/ListTemplateActions', 'POST'] as const
}

export function usePostListTemplateActions<
  TError = Exclude<Awaited<ReturnType<typeof client.ListTemplateActions.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.ListTemplateActions.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ListTemplateActions.post>[0]
      options?: Parameters<typeof client.ListTemplateActions.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostListTemplateActionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.ListTemplateActions.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ListTemplateActions.post>[0]
        options?: Parameters<typeof client.ListTemplateActions.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ListTemplateActions.post>[0]
            options?: Parameters<typeof client.ListTemplateActions.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.ListTemplateActions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostListWavesKey() {
  return ['ListWaves', '/ListWaves', 'POST'] as const
}

export function usePostListWaves<
  TError = Exclude<Awaited<ReturnType<typeof client.ListWaves.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.ListWaves.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ListWaves.post>[0]
      options?: Parameters<typeof client.ListWaves.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostListWavesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.ListWaves.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ListWaves.post>[0]
        options?: Parameters<typeof client.ListWaves.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ListWaves.post>[0]
            options?: Parameters<typeof client.ListWaves.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.ListWaves.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMarkAsArchivedKey() {
  return ['MarkAsArchived', '/MarkAsArchived', 'POST'] as const
}

export function usePostMarkAsArchived<
  TError = Exclude<Awaited<ReturnType<typeof client.MarkAsArchived.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.MarkAsArchived.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.MarkAsArchived.post>[0]
      options?: Parameters<typeof client.MarkAsArchived.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMarkAsArchivedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.MarkAsArchived.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.MarkAsArchived.post>[0]
        options?: Parameters<typeof client.MarkAsArchived.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.MarkAsArchived.post>[0]
            options?: Parameters<typeof client.MarkAsArchived.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.MarkAsArchived.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPutSourceServerActionKey() {
  return ['PutSourceServerAction', '/PutSourceServerAction', 'POST'] as const
}

export function usePostPutSourceServerAction<
  TError = Exclude<Awaited<ReturnType<typeof client.PutSourceServerAction.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.PutSourceServerAction.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.PutSourceServerAction.post>[0]
      options?: Parameters<typeof client.PutSourceServerAction.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPutSourceServerActionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.PutSourceServerAction.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.PutSourceServerAction.post>[0]
        options?: Parameters<typeof client.PutSourceServerAction.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.PutSourceServerAction.post>[0]
            options?: Parameters<typeof client.PutSourceServerAction.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.PutSourceServerAction.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPutTemplateActionKey() {
  return ['PutTemplateAction', '/PutTemplateAction', 'POST'] as const
}

export function usePostPutTemplateAction<
  TError = Exclude<Awaited<ReturnType<typeof client.PutTemplateAction.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.PutTemplateAction.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.PutTemplateAction.post>[0]
      options?: Parameters<typeof client.PutTemplateAction.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPutTemplateActionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.PutTemplateAction.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.PutTemplateAction.post>[0]
        options?: Parameters<typeof client.PutTemplateAction.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.PutTemplateAction.post>[0]
            options?: Parameters<typeof client.PutTemplateAction.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.PutTemplateAction.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostRemoveSourceServerActionKey() {
  return ['RemoveSourceServerAction', '/RemoveSourceServerAction', 'POST'] as const
}

export function usePostRemoveSourceServerAction<
  TError = Exclude<Awaited<ReturnType<typeof client.RemoveSourceServerAction.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.RemoveSourceServerAction.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.RemoveSourceServerAction.post>[0]
      options?: Parameters<typeof client.RemoveSourceServerAction.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRemoveSourceServerActionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.RemoveSourceServerAction.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.RemoveSourceServerAction.post>[0]
        options?: Parameters<typeof client.RemoveSourceServerAction.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.RemoveSourceServerAction.post>[0]
            options?: Parameters<typeof client.RemoveSourceServerAction.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.RemoveSourceServerAction.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostRemoveTemplateActionKey() {
  return ['RemoveTemplateAction', '/RemoveTemplateAction', 'POST'] as const
}

export function usePostRemoveTemplateAction<
  TError = Exclude<Awaited<ReturnType<typeof client.RemoveTemplateAction.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.RemoveTemplateAction.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.RemoveTemplateAction.post>[0]
      options?: Parameters<typeof client.RemoveTemplateAction.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRemoveTemplateActionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.RemoveTemplateAction.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.RemoveTemplateAction.post>[0]
        options?: Parameters<typeof client.RemoveTemplateAction.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.RemoveTemplateAction.post>[0]
            options?: Parameters<typeof client.RemoveTemplateAction.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.RemoveTemplateAction.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostRetryDataReplicationKey() {
  return ['RetryDataReplication', '/RetryDataReplication', 'POST'] as const
}

export function usePostRetryDataReplication<
  TError = Exclude<Awaited<ReturnType<typeof client.RetryDataReplication.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.RetryDataReplication.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.RetryDataReplication.post>[0]
      options?: Parameters<typeof client.RetryDataReplication.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRetryDataReplicationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.RetryDataReplication.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.RetryDataReplication.post>[0]
        options?: Parameters<typeof client.RetryDataReplication.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.RetryDataReplication.post>[0]
            options?: Parameters<typeof client.RetryDataReplication.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.RetryDataReplication.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostStartCutoverKey() {
  return ['StartCutover', '/StartCutover', 'POST'] as const
}

export function usePostStartCutover<
  TError = Exclude<Awaited<ReturnType<typeof client.StartCutover.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.StartCutover.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.StartCutover.post>[0]
      options?: Parameters<typeof client.StartCutover.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostStartCutoverKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.StartCutover.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.StartCutover.post>[0]
        options?: Parameters<typeof client.StartCutover.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.StartCutover.post>[0]
            options?: Parameters<typeof client.StartCutover.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.StartCutover.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostStartExportKey() {
  return ['StartExport', '/StartExport', 'POST'] as const
}

export function usePostStartExport<
  TError = Exclude<Awaited<ReturnType<typeof client.StartExport.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.StartExport.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.StartExport.post>[0]
      options?: Parameters<typeof client.StartExport.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostStartExportKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.StartExport.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.StartExport.post>[0]
        options?: Parameters<typeof client.StartExport.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.StartExport.post>[0]
            options?: Parameters<typeof client.StartExport.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.StartExport.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostStartImportKey() {
  return ['StartImport', '/StartImport', 'POST'] as const
}

export function usePostStartImport<
  TError = Exclude<Awaited<ReturnType<typeof client.StartImport.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.StartImport.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.StartImport.post>[0]
      options?: Parameters<typeof client.StartImport.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostStartImportKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.StartImport.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.StartImport.post>[0]
        options?: Parameters<typeof client.StartImport.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.StartImport.post>[0]
            options?: Parameters<typeof client.StartImport.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.StartImport.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostStartReplicationKey() {
  return ['StartReplication', '/StartReplication', 'POST'] as const
}

export function usePostStartReplication<
  TError = Exclude<Awaited<ReturnType<typeof client.StartReplication.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.StartReplication.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.StartReplication.post>[0]
      options?: Parameters<typeof client.StartReplication.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostStartReplicationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.StartReplication.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.StartReplication.post>[0]
        options?: Parameters<typeof client.StartReplication.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.StartReplication.post>[0]
            options?: Parameters<typeof client.StartReplication.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.StartReplication.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostStartTestKey() {
  return ['StartTest', '/StartTest', 'POST'] as const
}

export function usePostStartTest<
  TError = Exclude<Awaited<ReturnType<typeof client.StartTest.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.StartTest.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.StartTest.post>[0]
      options?: Parameters<typeof client.StartTest.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostStartTestKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.StartTest.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.StartTest.post>[0]
        options?: Parameters<typeof client.StartTest.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.StartTest.post>[0]
            options?: Parameters<typeof client.StartTest.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.StartTest.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTerminateTargetInstancesKey() {
  return ['TerminateTargetInstances', '/TerminateTargetInstances', 'POST'] as const
}

export function usePostTerminateTargetInstances<
  TError = Exclude<Awaited<ReturnType<typeof client.TerminateTargetInstances.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.TerminateTargetInstances.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.TerminateTargetInstances.post>[0]
      options?: Parameters<typeof client.TerminateTargetInstances.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTerminateTargetInstancesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.TerminateTargetInstances.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.TerminateTargetInstances.post>[0]
        options?: Parameters<typeof client.TerminateTargetInstances.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.TerminateTargetInstances.post>[0]
            options?: Parameters<typeof client.TerminateTargetInstances.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.TerminateTargetInstances.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUnarchiveApplicationKey() {
  return ['UnarchiveApplication', '/UnarchiveApplication', 'POST'] as const
}

export function usePostUnarchiveApplication<
  TError = Exclude<Awaited<ReturnType<typeof client.UnarchiveApplication.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.UnarchiveApplication.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.UnarchiveApplication.post>[0]
      options?: Parameters<typeof client.UnarchiveApplication.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUnarchiveApplicationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.UnarchiveApplication.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.UnarchiveApplication.post>[0]
        options?: Parameters<typeof client.UnarchiveApplication.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.UnarchiveApplication.post>[0]
            options?: Parameters<typeof client.UnarchiveApplication.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.UnarchiveApplication.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUnarchiveWaveKey() {
  return ['UnarchiveWave', '/UnarchiveWave', 'POST'] as const
}

export function usePostUnarchiveWave<
  TError = Exclude<Awaited<ReturnType<typeof client.UnarchiveWave.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.UnarchiveWave.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.UnarchiveWave.post>[0]
      options?: Parameters<typeof client.UnarchiveWave.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUnarchiveWaveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.UnarchiveWave.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.UnarchiveWave.post>[0]
        options?: Parameters<typeof client.UnarchiveWave.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.UnarchiveWave.post>[0]
            options?: Parameters<typeof client.UnarchiveWave.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.UnarchiveWave.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUpdateApplicationKey() {
  return ['UpdateApplication', '/UpdateApplication', 'POST'] as const
}

export function usePostUpdateApplication<
  TError = Exclude<Awaited<ReturnType<typeof client.UpdateApplication.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.UpdateApplication.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.UpdateApplication.post>[0]
      options?: Parameters<typeof client.UpdateApplication.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUpdateApplicationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.UpdateApplication.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.UpdateApplication.post>[0]
        options?: Parameters<typeof client.UpdateApplication.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.UpdateApplication.post>[0]
            options?: Parameters<typeof client.UpdateApplication.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.UpdateApplication.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUpdateLaunchConfigurationKey() {
  return ['UpdateLaunchConfiguration', '/UpdateLaunchConfiguration', 'POST'] as const
}

export function usePostUpdateLaunchConfiguration<
  TError = Exclude<
    Awaited<ReturnType<typeof client.UpdateLaunchConfiguration.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.UpdateLaunchConfiguration.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.UpdateLaunchConfiguration.post>[0]
      options?: Parameters<typeof client.UpdateLaunchConfiguration.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUpdateLaunchConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.UpdateLaunchConfiguration.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.UpdateLaunchConfiguration.post>[0]
        options?: Parameters<typeof client.UpdateLaunchConfiguration.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.UpdateLaunchConfiguration.post>[0]
            options?: Parameters<typeof client.UpdateLaunchConfiguration.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.UpdateLaunchConfiguration.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUpdateLaunchConfigurationTemplateKey() {
  return [
    'UpdateLaunchConfigurationTemplate',
    '/UpdateLaunchConfigurationTemplate',
    'POST',
  ] as const
}

export function usePostUpdateLaunchConfigurationTemplate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.UpdateLaunchConfigurationTemplate.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.UpdateLaunchConfigurationTemplate.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.UpdateLaunchConfigurationTemplate.post>[0]
      options?: Parameters<typeof client.UpdateLaunchConfigurationTemplate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUpdateLaunchConfigurationTemplateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.UpdateLaunchConfigurationTemplate.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.UpdateLaunchConfigurationTemplate.post>[0]
        options?: Parameters<typeof client.UpdateLaunchConfigurationTemplate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.UpdateLaunchConfigurationTemplate.post>[0]
            options?: Parameters<typeof client.UpdateLaunchConfigurationTemplate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.UpdateLaunchConfigurationTemplate.post(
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

export function getPostUpdateReplicationConfigurationKey() {
  return ['UpdateReplicationConfiguration', '/UpdateReplicationConfiguration', 'POST'] as const
}

export function usePostUpdateReplicationConfiguration<
  TError = Exclude<
    Awaited<ReturnType<typeof client.UpdateReplicationConfiguration.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.UpdateReplicationConfiguration.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.UpdateReplicationConfiguration.post>[0]
      options?: Parameters<typeof client.UpdateReplicationConfiguration.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUpdateReplicationConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.UpdateReplicationConfiguration.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.UpdateReplicationConfiguration.post>[0]
        options?: Parameters<typeof client.UpdateReplicationConfiguration.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.UpdateReplicationConfiguration.post>[0]
            options?: Parameters<typeof client.UpdateReplicationConfiguration.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.UpdateReplicationConfiguration.post(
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

export function getPostUpdateReplicationConfigurationTemplateKey() {
  return [
    'UpdateReplicationConfigurationTemplate',
    '/UpdateReplicationConfigurationTemplate',
    'POST',
  ] as const
}

export function usePostUpdateReplicationConfigurationTemplate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.UpdateReplicationConfigurationTemplate.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.UpdateReplicationConfigurationTemplate.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.UpdateReplicationConfigurationTemplate.post>[0]
      options?: Parameters<typeof client.UpdateReplicationConfigurationTemplate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUpdateReplicationConfigurationTemplateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.UpdateReplicationConfigurationTemplate.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.UpdateReplicationConfigurationTemplate.post>[0]
        options?: Parameters<typeof client.UpdateReplicationConfigurationTemplate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.UpdateReplicationConfigurationTemplate.post>[0]
            options?: Parameters<typeof client.UpdateReplicationConfigurationTemplate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.UpdateReplicationConfigurationTemplate.post(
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

export function getPostUpdateSourceServerReplicationTypeKey() {
  return [
    'UpdateSourceServerReplicationType',
    '/UpdateSourceServerReplicationType',
    'POST',
  ] as const
}

export function usePostUpdateSourceServerReplicationType<
  TError = Exclude<
    Awaited<ReturnType<typeof client.UpdateSourceServerReplicationType.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.UpdateSourceServerReplicationType.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.UpdateSourceServerReplicationType.post>[0]
      options?: Parameters<typeof client.UpdateSourceServerReplicationType.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUpdateSourceServerReplicationTypeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.UpdateSourceServerReplicationType.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.UpdateSourceServerReplicationType.post>[0]
        options?: Parameters<typeof client.UpdateSourceServerReplicationType.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.UpdateSourceServerReplicationType.post>[0]
            options?: Parameters<typeof client.UpdateSourceServerReplicationType.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.UpdateSourceServerReplicationType.post(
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

export function getPostUpdateWaveKey() {
  return ['UpdateWave', '/UpdateWave', 'POST'] as const
}

export function usePostUpdateWave<
  TError = Exclude<Awaited<ReturnType<typeof client.UpdateWave.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.UpdateWave.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.UpdateWave.post>[0]
      options?: Parameters<typeof client.UpdateWave.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUpdateWaveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.UpdateWave.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.UpdateWave.post>[0]
        options?: Parameters<typeof client.UpdateWave.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.UpdateWave.post>[0]
            options?: Parameters<typeof client.UpdateWave.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.UpdateWave.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
