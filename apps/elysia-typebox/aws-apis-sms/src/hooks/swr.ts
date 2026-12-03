import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getXAmzTargetAWSServerMigrationServiceV20161024CreateAppKey() {
  return ['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.CreateApp'] as const
}

export function getXAmzTargetAWSServerMigrationServiceV20161024CreateReplicationJobKey() {
  return ['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.CreateReplicationJob'] as const
}

export function getXAmzTargetAWSServerMigrationServiceV20161024DeleteAppKey() {
  return ['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteApp'] as const
}

export function getXAmzTargetAWSServerMigrationServiceV20161024DeleteAppLaunchConfigurationKey() {
  return [
    '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteAppLaunchConfiguration',
  ] as const
}

export function getXAmzTargetAWSServerMigrationServiceV20161024DeleteAppReplicationConfigurationKey() {
  return [
    '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteAppReplicationConfiguration',
  ] as const
}

export function getXAmzTargetAWSServerMigrationServiceV20161024DeleteAppValidationConfigurationKey() {
  return [
    '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteAppValidationConfiguration',
  ] as const
}

export function getXAmzTargetAWSServerMigrationServiceV20161024DeleteReplicationJobKey() {
  return ['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteReplicationJob'] as const
}

export function getXAmzTargetAWSServerMigrationServiceV20161024DeleteServerCatalogKey() {
  return ['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteServerCatalog'] as const
}

export function getXAmzTargetAWSServerMigrationServiceV20161024DisassociateConnectorKey() {
  return ['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DisassociateConnector'] as const
}

export function getXAmzTargetAWSServerMigrationServiceV20161024GenerateChangeSetKey() {
  return ['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GenerateChangeSet'] as const
}

export function getXAmzTargetAWSServerMigrationServiceV20161024GenerateTemplateKey() {
  return ['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GenerateTemplate'] as const
}

export function getXAmzTargetAWSServerMigrationServiceV20161024GetAppKey() {
  return ['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetApp'] as const
}

export function getXAmzTargetAWSServerMigrationServiceV20161024GetAppLaunchConfigurationKey() {
  return ['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetAppLaunchConfiguration'] as const
}

export function getXAmzTargetAWSServerMigrationServiceV20161024GetAppReplicationConfigurationKey() {
  return [
    '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetAppReplicationConfiguration',
  ] as const
}

export function getXAmzTargetAWSServerMigrationServiceV20161024GetAppValidationConfigurationKey() {
  return [
    '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetAppValidationConfiguration',
  ] as const
}

export function getXAmzTargetAWSServerMigrationServiceV20161024GetAppValidationOutputKey() {
  return ['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetAppValidationOutput'] as const
}

export function getXAmzTargetAWSServerMigrationServiceV20161024GetConnectorsKey() {
  return ['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetConnectors'] as const
}

export function getXAmzTargetAWSServerMigrationServiceV20161024GetReplicationJobsKey() {
  return ['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetReplicationJobs'] as const
}

export function getXAmzTargetAWSServerMigrationServiceV20161024GetReplicationRunsKey() {
  return ['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetReplicationRuns'] as const
}

export function getXAmzTargetAWSServerMigrationServiceV20161024GetServersKey() {
  return ['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetServers'] as const
}

export function getXAmzTargetAWSServerMigrationServiceV20161024ImportAppCatalogKey() {
  return ['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.ImportAppCatalog'] as const
}

export function getXAmzTargetAWSServerMigrationServiceV20161024ImportServerCatalogKey() {
  return ['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.ImportServerCatalog'] as const
}

export function getXAmzTargetAWSServerMigrationServiceV20161024LaunchAppKey() {
  return ['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.LaunchApp'] as const
}

export function getXAmzTargetAWSServerMigrationServiceV20161024ListAppsKey() {
  return ['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.ListApps'] as const
}

export function getXAmzTargetAWSServerMigrationServiceV20161024NotifyAppValidationOutputKey() {
  return ['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.NotifyAppValidationOutput'] as const
}

export function getXAmzTargetAWSServerMigrationServiceV20161024PutAppLaunchConfigurationKey() {
  return ['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.PutAppLaunchConfiguration'] as const
}

export function getXAmzTargetAWSServerMigrationServiceV20161024PutAppReplicationConfigurationKey() {
  return [
    '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.PutAppReplicationConfiguration',
  ] as const
}

export function getXAmzTargetAWSServerMigrationServiceV20161024PutAppValidationConfigurationKey() {
  return [
    '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.PutAppValidationConfiguration',
  ] as const
}

export function getXAmzTargetAWSServerMigrationServiceV20161024StartAppReplicationKey() {
  return ['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.StartAppReplication'] as const
}

export function getXAmzTargetAWSServerMigrationServiceV20161024StartOnDemandAppReplicationKey() {
  return [
    '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.StartOnDemandAppReplication',
  ] as const
}

export function getXAmzTargetAWSServerMigrationServiceV20161024StartOnDemandReplicationRunKey() {
  return [
    '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.StartOnDemandReplicationRun',
  ] as const
}

export function getXAmzTargetAWSServerMigrationServiceV20161024StopAppReplicationKey() {
  return ['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.StopAppReplication'] as const
}

export function getXAmzTargetAWSServerMigrationServiceV20161024TerminateAppKey() {
  return ['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.TerminateApp'] as const
}

export function getXAmzTargetAWSServerMigrationServiceV20161024UpdateAppKey() {
  return ['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.UpdateApp'] as const
}

export function getXAmzTargetAWSServerMigrationServiceV20161024UpdateReplicationJobKey() {
  return ['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.UpdateReplicationJob'] as const
}

export function getPostXAmzTargetAWSServerMigrationServiceV20161024CreateAppKey() {
  return [
    '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.CreateApp',
    '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.CreateApp',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSServerMigrationServiceV20161024CreateApp<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.CreateApp']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.CreateApp']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.CreateApp']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.CreateApp']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSServerMigrationServiceV20161024CreateAppKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.CreateApp']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.CreateApp']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.CreateApp']['post']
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
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.CreateApp']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.CreateApp']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.CreateApp'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSServerMigrationServiceV20161024CreateReplicationJobKey() {
  return [
    '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.CreateReplicationJob',
    '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.CreateReplicationJob',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSServerMigrationServiceV20161024CreateReplicationJob<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.CreateReplicationJob']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.CreateReplicationJob']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.CreateReplicationJob']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.CreateReplicationJob']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSServerMigrationServiceV20161024CreateReplicationJobKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.CreateReplicationJob']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.CreateReplicationJob']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.CreateReplicationJob']['post']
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
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.CreateReplicationJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.CreateReplicationJob']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.CreateReplicationJob'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSServerMigrationServiceV20161024DeleteAppKey() {
  return [
    '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteApp',
    '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteApp',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSServerMigrationServiceV20161024DeleteApp<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteApp']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteApp']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteApp']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteApp']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSServerMigrationServiceV20161024DeleteAppKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteApp']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteApp']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteApp']['post']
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
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteApp']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteApp']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteApp'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSServerMigrationServiceV20161024DeleteAppLaunchConfigurationKey() {
  return [
    '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteAppLaunchConfiguration',
    '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteAppLaunchConfiguration',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSServerMigrationServiceV20161024DeleteAppLaunchConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteAppLaunchConfiguration']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteAppLaunchConfiguration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteAppLaunchConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteAppLaunchConfiguration']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostXAmzTargetAWSServerMigrationServiceV20161024DeleteAppLaunchConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteAppLaunchConfiguration']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteAppLaunchConfiguration']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteAppLaunchConfiguration']['post']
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
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteAppLaunchConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteAppLaunchConfiguration']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteAppLaunchConfiguration'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSServerMigrationServiceV20161024DeleteAppReplicationConfigurationKey() {
  return [
    '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteAppReplicationConfiguration',
    '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteAppReplicationConfiguration',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSServerMigrationServiceV20161024DeleteAppReplicationConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteAppReplicationConfiguration']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteAppReplicationConfiguration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteAppReplicationConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteAppReplicationConfiguration']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostXAmzTargetAWSServerMigrationServiceV20161024DeleteAppReplicationConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteAppReplicationConfiguration']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteAppReplicationConfiguration']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteAppReplicationConfiguration']['post']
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
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteAppReplicationConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteAppReplicationConfiguration']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteAppReplicationConfiguration'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSServerMigrationServiceV20161024DeleteAppValidationConfigurationKey() {
  return [
    '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteAppValidationConfiguration',
    '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteAppValidationConfiguration',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSServerMigrationServiceV20161024DeleteAppValidationConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteAppValidationConfiguration']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteAppValidationConfiguration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteAppValidationConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteAppValidationConfiguration']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostXAmzTargetAWSServerMigrationServiceV20161024DeleteAppValidationConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteAppValidationConfiguration']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteAppValidationConfiguration']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteAppValidationConfiguration']['post']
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
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteAppValidationConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteAppValidationConfiguration']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteAppValidationConfiguration'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSServerMigrationServiceV20161024DeleteReplicationJobKey() {
  return [
    '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteReplicationJob',
    '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteReplicationJob',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSServerMigrationServiceV20161024DeleteReplicationJob<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteReplicationJob']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteReplicationJob']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteReplicationJob']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteReplicationJob']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSServerMigrationServiceV20161024DeleteReplicationJobKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteReplicationJob']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteReplicationJob']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteReplicationJob']['post']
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
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteReplicationJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteReplicationJob']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteReplicationJob'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSServerMigrationServiceV20161024DeleteServerCatalogKey() {
  return [
    '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteServerCatalog',
    '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteServerCatalog',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSServerMigrationServiceV20161024DeleteServerCatalog<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteServerCatalog']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteServerCatalog']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteServerCatalog']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteServerCatalog']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSServerMigrationServiceV20161024DeleteServerCatalogKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteServerCatalog']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteServerCatalog']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteServerCatalog']['post']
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
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteServerCatalog']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteServerCatalog']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteServerCatalog'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSServerMigrationServiceV20161024DisassociateConnectorKey() {
  return [
    '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DisassociateConnector',
    '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DisassociateConnector',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSServerMigrationServiceV20161024DisassociateConnector<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DisassociateConnector']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DisassociateConnector']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DisassociateConnector']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DisassociateConnector']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSServerMigrationServiceV20161024DisassociateConnectorKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DisassociateConnector']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DisassociateConnector']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DisassociateConnector']['post']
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
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DisassociateConnector']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DisassociateConnector']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DisassociateConnector'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSServerMigrationServiceV20161024GenerateChangeSetKey() {
  return [
    '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GenerateChangeSet',
    '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GenerateChangeSet',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSServerMigrationServiceV20161024GenerateChangeSet<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GenerateChangeSet']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GenerateChangeSet']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GenerateChangeSet']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GenerateChangeSet']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSServerMigrationServiceV20161024GenerateChangeSetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GenerateChangeSet']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GenerateChangeSet']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GenerateChangeSet']['post']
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
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GenerateChangeSet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GenerateChangeSet']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GenerateChangeSet'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSServerMigrationServiceV20161024GenerateTemplateKey() {
  return [
    '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GenerateTemplate',
    '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GenerateTemplate',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSServerMigrationServiceV20161024GenerateTemplate<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GenerateTemplate']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GenerateTemplate']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GenerateTemplate']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GenerateTemplate']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSServerMigrationServiceV20161024GenerateTemplateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GenerateTemplate']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GenerateTemplate']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GenerateTemplate']['post']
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
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GenerateTemplate']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GenerateTemplate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GenerateTemplate'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSServerMigrationServiceV20161024GetAppKey() {
  return [
    '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetApp',
    '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetApp',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSServerMigrationServiceV20161024GetApp<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetApp']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetApp']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetApp']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetApp']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSServerMigrationServiceV20161024GetAppKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetApp']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetApp']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetApp']['post']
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
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetApp']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetApp']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetApp'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSServerMigrationServiceV20161024GetAppLaunchConfigurationKey() {
  return [
    '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetAppLaunchConfiguration',
    '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetAppLaunchConfiguration',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSServerMigrationServiceV20161024GetAppLaunchConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetAppLaunchConfiguration']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetAppLaunchConfiguration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetAppLaunchConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetAppLaunchConfiguration']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSServerMigrationServiceV20161024GetAppLaunchConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetAppLaunchConfiguration']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetAppLaunchConfiguration']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetAppLaunchConfiguration']['post']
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
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetAppLaunchConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetAppLaunchConfiguration']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetAppLaunchConfiguration'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSServerMigrationServiceV20161024GetAppReplicationConfigurationKey() {
  return [
    '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetAppReplicationConfiguration',
    '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetAppReplicationConfiguration',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSServerMigrationServiceV20161024GetAppReplicationConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetAppReplicationConfiguration']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetAppReplicationConfiguration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetAppReplicationConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetAppReplicationConfiguration']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostXAmzTargetAWSServerMigrationServiceV20161024GetAppReplicationConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetAppReplicationConfiguration']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetAppReplicationConfiguration']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetAppReplicationConfiguration']['post']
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
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetAppReplicationConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetAppReplicationConfiguration']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetAppReplicationConfiguration'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSServerMigrationServiceV20161024GetAppValidationConfigurationKey() {
  return [
    '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetAppValidationConfiguration',
    '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetAppValidationConfiguration',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSServerMigrationServiceV20161024GetAppValidationConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetAppValidationConfiguration']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetAppValidationConfiguration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetAppValidationConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetAppValidationConfiguration']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostXAmzTargetAWSServerMigrationServiceV20161024GetAppValidationConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetAppValidationConfiguration']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetAppValidationConfiguration']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetAppValidationConfiguration']['post']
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
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetAppValidationConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetAppValidationConfiguration']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetAppValidationConfiguration'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSServerMigrationServiceV20161024GetAppValidationOutputKey() {
  return [
    '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetAppValidationOutput',
    '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetAppValidationOutput',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSServerMigrationServiceV20161024GetAppValidationOutput<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetAppValidationOutput']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetAppValidationOutput']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetAppValidationOutput']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetAppValidationOutput']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSServerMigrationServiceV20161024GetAppValidationOutputKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetAppValidationOutput']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetAppValidationOutput']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetAppValidationOutput']['post']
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
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetAppValidationOutput']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetAppValidationOutput']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetAppValidationOutput'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSServerMigrationServiceV20161024GetConnectorsKey() {
  return [
    '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetConnectors',
    '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetConnectors',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSServerMigrationServiceV20161024GetConnectors<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetConnectors']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetConnectors']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetConnectors']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetConnectors']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSServerMigrationServiceV20161024GetConnectorsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetConnectors']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetConnectors']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetConnectors']['post']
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
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetConnectors']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetConnectors']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetConnectors'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSServerMigrationServiceV20161024GetReplicationJobsKey() {
  return [
    '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetReplicationJobs',
    '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetReplicationJobs',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSServerMigrationServiceV20161024GetReplicationJobs<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetReplicationJobs']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetReplicationJobs']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetReplicationJobs']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetReplicationJobs']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSServerMigrationServiceV20161024GetReplicationJobsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetReplicationJobs']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetReplicationJobs']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetReplicationJobs']['post']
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
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetReplicationJobs']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetReplicationJobs']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetReplicationJobs'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSServerMigrationServiceV20161024GetReplicationRunsKey() {
  return [
    '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetReplicationRuns',
    '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetReplicationRuns',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSServerMigrationServiceV20161024GetReplicationRuns<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetReplicationRuns']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetReplicationRuns']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetReplicationRuns']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetReplicationRuns']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSServerMigrationServiceV20161024GetReplicationRunsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetReplicationRuns']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetReplicationRuns']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetReplicationRuns']['post']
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
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetReplicationRuns']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetReplicationRuns']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetReplicationRuns'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSServerMigrationServiceV20161024GetServersKey() {
  return [
    '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetServers',
    '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetServers',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSServerMigrationServiceV20161024GetServers<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetServers']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetServers']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetServers']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetServers']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSServerMigrationServiceV20161024GetServersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetServers']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetServers']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetServers']['post']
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
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetServers']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetServers']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetServers'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSServerMigrationServiceV20161024ImportAppCatalogKey() {
  return [
    '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.ImportAppCatalog',
    '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.ImportAppCatalog',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSServerMigrationServiceV20161024ImportAppCatalog<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.ImportAppCatalog']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.ImportAppCatalog']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.ImportAppCatalog']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.ImportAppCatalog']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSServerMigrationServiceV20161024ImportAppCatalogKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.ImportAppCatalog']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.ImportAppCatalog']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.ImportAppCatalog']['post']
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
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.ImportAppCatalog']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.ImportAppCatalog']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.ImportAppCatalog'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSServerMigrationServiceV20161024ImportServerCatalogKey() {
  return [
    '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.ImportServerCatalog',
    '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.ImportServerCatalog',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSServerMigrationServiceV20161024ImportServerCatalog<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.ImportServerCatalog']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.ImportServerCatalog']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.ImportServerCatalog']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.ImportServerCatalog']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSServerMigrationServiceV20161024ImportServerCatalogKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.ImportServerCatalog']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.ImportServerCatalog']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.ImportServerCatalog']['post']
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
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.ImportServerCatalog']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.ImportServerCatalog']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.ImportServerCatalog'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSServerMigrationServiceV20161024LaunchAppKey() {
  return [
    '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.LaunchApp',
    '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.LaunchApp',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSServerMigrationServiceV20161024LaunchApp<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.LaunchApp']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.LaunchApp']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.LaunchApp']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.LaunchApp']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSServerMigrationServiceV20161024LaunchAppKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.LaunchApp']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.LaunchApp']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.LaunchApp']['post']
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
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.LaunchApp']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.LaunchApp']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.LaunchApp'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSServerMigrationServiceV20161024ListAppsKey() {
  return [
    '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.ListApps',
    '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.ListApps',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSServerMigrationServiceV20161024ListApps<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.ListApps']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.ListApps']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.ListApps']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.ListApps']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSServerMigrationServiceV20161024ListAppsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.ListApps']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.ListApps']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.ListApps']['post']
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
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.ListApps']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.ListApps']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.ListApps'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSServerMigrationServiceV20161024NotifyAppValidationOutputKey() {
  return [
    '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.NotifyAppValidationOutput',
    '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.NotifyAppValidationOutput',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSServerMigrationServiceV20161024NotifyAppValidationOutput<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.NotifyAppValidationOutput']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.NotifyAppValidationOutput']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.NotifyAppValidationOutput']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.NotifyAppValidationOutput']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSServerMigrationServiceV20161024NotifyAppValidationOutputKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.NotifyAppValidationOutput']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.NotifyAppValidationOutput']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.NotifyAppValidationOutput']['post']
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
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.NotifyAppValidationOutput']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.NotifyAppValidationOutput']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.NotifyAppValidationOutput'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSServerMigrationServiceV20161024PutAppLaunchConfigurationKey() {
  return [
    '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.PutAppLaunchConfiguration',
    '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.PutAppLaunchConfiguration',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSServerMigrationServiceV20161024PutAppLaunchConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.PutAppLaunchConfiguration']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.PutAppLaunchConfiguration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.PutAppLaunchConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.PutAppLaunchConfiguration']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSServerMigrationServiceV20161024PutAppLaunchConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.PutAppLaunchConfiguration']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.PutAppLaunchConfiguration']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.PutAppLaunchConfiguration']['post']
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
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.PutAppLaunchConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.PutAppLaunchConfiguration']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.PutAppLaunchConfiguration'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSServerMigrationServiceV20161024PutAppReplicationConfigurationKey() {
  return [
    '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.PutAppReplicationConfiguration',
    '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.PutAppReplicationConfiguration',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSServerMigrationServiceV20161024PutAppReplicationConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.PutAppReplicationConfiguration']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.PutAppReplicationConfiguration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.PutAppReplicationConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.PutAppReplicationConfiguration']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostXAmzTargetAWSServerMigrationServiceV20161024PutAppReplicationConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.PutAppReplicationConfiguration']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.PutAppReplicationConfiguration']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.PutAppReplicationConfiguration']['post']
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
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.PutAppReplicationConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.PutAppReplicationConfiguration']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.PutAppReplicationConfiguration'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSServerMigrationServiceV20161024PutAppValidationConfigurationKey() {
  return [
    '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.PutAppValidationConfiguration',
    '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.PutAppValidationConfiguration',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSServerMigrationServiceV20161024PutAppValidationConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.PutAppValidationConfiguration']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.PutAppValidationConfiguration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.PutAppValidationConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.PutAppValidationConfiguration']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostXAmzTargetAWSServerMigrationServiceV20161024PutAppValidationConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.PutAppValidationConfiguration']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.PutAppValidationConfiguration']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.PutAppValidationConfiguration']['post']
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
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.PutAppValidationConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.PutAppValidationConfiguration']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.PutAppValidationConfiguration'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSServerMigrationServiceV20161024StartAppReplicationKey() {
  return [
    '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.StartAppReplication',
    '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.StartAppReplication',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSServerMigrationServiceV20161024StartAppReplication<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.StartAppReplication']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.StartAppReplication']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.StartAppReplication']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.StartAppReplication']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSServerMigrationServiceV20161024StartAppReplicationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.StartAppReplication']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.StartAppReplication']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.StartAppReplication']['post']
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
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.StartAppReplication']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.StartAppReplication']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.StartAppReplication'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSServerMigrationServiceV20161024StartOnDemandAppReplicationKey() {
  return [
    '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.StartOnDemandAppReplication',
    '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.StartOnDemandAppReplication',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSServerMigrationServiceV20161024StartOnDemandAppReplication<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.StartOnDemandAppReplication']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.StartOnDemandAppReplication']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.StartOnDemandAppReplication']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.StartOnDemandAppReplication']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSServerMigrationServiceV20161024StartOnDemandAppReplicationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.StartOnDemandAppReplication']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.StartOnDemandAppReplication']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.StartOnDemandAppReplication']['post']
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
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.StartOnDemandAppReplication']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.StartOnDemandAppReplication']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.StartOnDemandAppReplication'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSServerMigrationServiceV20161024StartOnDemandReplicationRunKey() {
  return [
    '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.StartOnDemandReplicationRun',
    '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.StartOnDemandReplicationRun',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSServerMigrationServiceV20161024StartOnDemandReplicationRun<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.StartOnDemandReplicationRun']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.StartOnDemandReplicationRun']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.StartOnDemandReplicationRun']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.StartOnDemandReplicationRun']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSServerMigrationServiceV20161024StartOnDemandReplicationRunKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.StartOnDemandReplicationRun']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.StartOnDemandReplicationRun']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.StartOnDemandReplicationRun']['post']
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
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.StartOnDemandReplicationRun']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.StartOnDemandReplicationRun']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.StartOnDemandReplicationRun'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSServerMigrationServiceV20161024StopAppReplicationKey() {
  return [
    '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.StopAppReplication',
    '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.StopAppReplication',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSServerMigrationServiceV20161024StopAppReplication<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.StopAppReplication']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.StopAppReplication']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.StopAppReplication']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.StopAppReplication']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSServerMigrationServiceV20161024StopAppReplicationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.StopAppReplication']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.StopAppReplication']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.StopAppReplication']['post']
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
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.StopAppReplication']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.StopAppReplication']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.StopAppReplication'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSServerMigrationServiceV20161024TerminateAppKey() {
  return [
    '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.TerminateApp',
    '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.TerminateApp',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSServerMigrationServiceV20161024TerminateApp<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.TerminateApp']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.TerminateApp']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.TerminateApp']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.TerminateApp']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSServerMigrationServiceV20161024TerminateAppKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.TerminateApp']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.TerminateApp']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.TerminateApp']['post']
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
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.TerminateApp']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.TerminateApp']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.TerminateApp'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSServerMigrationServiceV20161024UpdateAppKey() {
  return [
    '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.UpdateApp',
    '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.UpdateApp',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSServerMigrationServiceV20161024UpdateApp<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.UpdateApp']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.UpdateApp']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.UpdateApp']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.UpdateApp']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSServerMigrationServiceV20161024UpdateAppKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.UpdateApp']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.UpdateApp']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.UpdateApp']['post']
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
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.UpdateApp']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.UpdateApp']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.UpdateApp'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSServerMigrationServiceV20161024UpdateReplicationJobKey() {
  return [
    '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.UpdateReplicationJob',
    '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.UpdateReplicationJob',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSServerMigrationServiceV20161024UpdateReplicationJob<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.UpdateReplicationJob']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.UpdateReplicationJob']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.UpdateReplicationJob']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.UpdateReplicationJob']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSServerMigrationServiceV20161024UpdateReplicationJobKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.UpdateReplicationJob']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.UpdateReplicationJob']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.UpdateReplicationJob']['post']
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
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.UpdateReplicationJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.UpdateReplicationJob']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.UpdateReplicationJob'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
