import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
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

export function getPostXAmzTargetAWSServerMigrationServiceV20161024CreateAppMutationKey() {
  return [
    '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.CreateApp',
    '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.CreateApp',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSServerMigrationServiceV20161024CreateAppMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.CreateApp']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.CreateApp']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.CreateApp']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.CreateApp']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSServerMigrationServiceV20161024CreateAppMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.CreateApp'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSServerMigrationServiceV20161024CreateApp<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.CreateApp']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.CreateApp']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.CreateApp']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.CreateApp']['post']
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
      getPostXAmzTargetAWSServerMigrationServiceV20161024CreateAppMutationOptions<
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

export function getPostXAmzTargetAWSServerMigrationServiceV20161024CreateReplicationJobMutationKey() {
  return [
    '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.CreateReplicationJob',
    '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.CreateReplicationJob',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSServerMigrationServiceV20161024CreateReplicationJobMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.CreateReplicationJob']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.CreateReplicationJob']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.CreateReplicationJob']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.CreateReplicationJob']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSServerMigrationServiceV20161024CreateReplicationJobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.CreateReplicationJob'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSServerMigrationServiceV20161024CreateReplicationJob<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.CreateReplicationJob']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.CreateReplicationJob']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.CreateReplicationJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.CreateReplicationJob']['post']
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
      getPostXAmzTargetAWSServerMigrationServiceV20161024CreateReplicationJobMutationOptions<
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

export function getPostXAmzTargetAWSServerMigrationServiceV20161024DeleteAppMutationKey() {
  return [
    '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteApp',
    '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteApp',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSServerMigrationServiceV20161024DeleteAppMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteApp']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteApp']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteApp']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteApp']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSServerMigrationServiceV20161024DeleteAppMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteApp'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSServerMigrationServiceV20161024DeleteApp<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteApp']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteApp']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteApp']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteApp']['post']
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
      getPostXAmzTargetAWSServerMigrationServiceV20161024DeleteAppMutationOptions<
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

export function getPostXAmzTargetAWSServerMigrationServiceV20161024DeleteAppLaunchConfigurationMutationKey() {
  return [
    '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteAppLaunchConfiguration',
    '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteAppLaunchConfiguration',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSServerMigrationServiceV20161024DeleteAppLaunchConfigurationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteAppLaunchConfiguration']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteAppLaunchConfiguration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteAppLaunchConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteAppLaunchConfiguration']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSServerMigrationServiceV20161024DeleteAppLaunchConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteAppLaunchConfiguration'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSServerMigrationServiceV20161024DeleteAppLaunchConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteAppLaunchConfiguration']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteAppLaunchConfiguration']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteAppLaunchConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteAppLaunchConfiguration']['post']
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
      getPostXAmzTargetAWSServerMigrationServiceV20161024DeleteAppLaunchConfigurationMutationOptions<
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

export function getPostXAmzTargetAWSServerMigrationServiceV20161024DeleteAppReplicationConfigurationMutationKey() {
  return [
    '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteAppReplicationConfiguration',
    '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteAppReplicationConfiguration',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSServerMigrationServiceV20161024DeleteAppReplicationConfigurationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteAppReplicationConfiguration']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteAppReplicationConfiguration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteAppReplicationConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteAppReplicationConfiguration']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSServerMigrationServiceV20161024DeleteAppReplicationConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteAppReplicationConfiguration'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSServerMigrationServiceV20161024DeleteAppReplicationConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteAppReplicationConfiguration']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteAppReplicationConfiguration']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteAppReplicationConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteAppReplicationConfiguration']['post']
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
      getPostXAmzTargetAWSServerMigrationServiceV20161024DeleteAppReplicationConfigurationMutationOptions<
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

export function getPostXAmzTargetAWSServerMigrationServiceV20161024DeleteAppValidationConfigurationMutationKey() {
  return [
    '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteAppValidationConfiguration',
    '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteAppValidationConfiguration',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSServerMigrationServiceV20161024DeleteAppValidationConfigurationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteAppValidationConfiguration']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteAppValidationConfiguration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteAppValidationConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteAppValidationConfiguration']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSServerMigrationServiceV20161024DeleteAppValidationConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteAppValidationConfiguration'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSServerMigrationServiceV20161024DeleteAppValidationConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteAppValidationConfiguration']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteAppValidationConfiguration']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteAppValidationConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteAppValidationConfiguration']['post']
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
      getPostXAmzTargetAWSServerMigrationServiceV20161024DeleteAppValidationConfigurationMutationOptions<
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

export function getPostXAmzTargetAWSServerMigrationServiceV20161024DeleteReplicationJobMutationKey() {
  return [
    '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteReplicationJob',
    '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteReplicationJob',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSServerMigrationServiceV20161024DeleteReplicationJobMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteReplicationJob']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteReplicationJob']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteReplicationJob']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteReplicationJob']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSServerMigrationServiceV20161024DeleteReplicationJobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteReplicationJob'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSServerMigrationServiceV20161024DeleteReplicationJob<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteReplicationJob']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteReplicationJob']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteReplicationJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteReplicationJob']['post']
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
      getPostXAmzTargetAWSServerMigrationServiceV20161024DeleteReplicationJobMutationOptions<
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

export function getPostXAmzTargetAWSServerMigrationServiceV20161024DeleteServerCatalogMutationKey() {
  return [
    '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteServerCatalog',
    '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteServerCatalog',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSServerMigrationServiceV20161024DeleteServerCatalogMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteServerCatalog']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteServerCatalog']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteServerCatalog']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteServerCatalog']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSServerMigrationServiceV20161024DeleteServerCatalogMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteServerCatalog'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSServerMigrationServiceV20161024DeleteServerCatalog<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteServerCatalog']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteServerCatalog']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteServerCatalog']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteServerCatalog']['post']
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
      getPostXAmzTargetAWSServerMigrationServiceV20161024DeleteServerCatalogMutationOptions<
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

export function getPostXAmzTargetAWSServerMigrationServiceV20161024DisassociateConnectorMutationKey() {
  return [
    '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DisassociateConnector',
    '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DisassociateConnector',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSServerMigrationServiceV20161024DisassociateConnectorMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DisassociateConnector']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DisassociateConnector']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DisassociateConnector']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DisassociateConnector']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSServerMigrationServiceV20161024DisassociateConnectorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DisassociateConnector'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSServerMigrationServiceV20161024DisassociateConnector<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DisassociateConnector']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DisassociateConnector']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DisassociateConnector']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DisassociateConnector']['post']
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
      getPostXAmzTargetAWSServerMigrationServiceV20161024DisassociateConnectorMutationOptions<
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

export function getPostXAmzTargetAWSServerMigrationServiceV20161024GenerateChangeSetMutationKey() {
  return [
    '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GenerateChangeSet',
    '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GenerateChangeSet',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSServerMigrationServiceV20161024GenerateChangeSetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GenerateChangeSet']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GenerateChangeSet']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GenerateChangeSet']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GenerateChangeSet']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSServerMigrationServiceV20161024GenerateChangeSetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GenerateChangeSet'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSServerMigrationServiceV20161024GenerateChangeSet<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GenerateChangeSet']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GenerateChangeSet']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GenerateChangeSet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GenerateChangeSet']['post']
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
      getPostXAmzTargetAWSServerMigrationServiceV20161024GenerateChangeSetMutationOptions<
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

export function getPostXAmzTargetAWSServerMigrationServiceV20161024GenerateTemplateMutationKey() {
  return [
    '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GenerateTemplate',
    '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GenerateTemplate',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSServerMigrationServiceV20161024GenerateTemplateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GenerateTemplate']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GenerateTemplate']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GenerateTemplate']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GenerateTemplate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSServerMigrationServiceV20161024GenerateTemplateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GenerateTemplate'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSServerMigrationServiceV20161024GenerateTemplate<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GenerateTemplate']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GenerateTemplate']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GenerateTemplate']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GenerateTemplate']['post']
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
      getPostXAmzTargetAWSServerMigrationServiceV20161024GenerateTemplateMutationOptions<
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

export function getPostXAmzTargetAWSServerMigrationServiceV20161024GetAppMutationKey() {
  return [
    '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetApp',
    '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetApp',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSServerMigrationServiceV20161024GetAppMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetApp']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetApp']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetApp']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetApp']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSServerMigrationServiceV20161024GetAppMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetApp'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSServerMigrationServiceV20161024GetApp<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetApp']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetApp']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetApp']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetApp']['post']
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
      getPostXAmzTargetAWSServerMigrationServiceV20161024GetAppMutationOptions<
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

export function getPostXAmzTargetAWSServerMigrationServiceV20161024GetAppLaunchConfigurationMutationKey() {
  return [
    '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetAppLaunchConfiguration',
    '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetAppLaunchConfiguration',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSServerMigrationServiceV20161024GetAppLaunchConfigurationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetAppLaunchConfiguration']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetAppLaunchConfiguration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetAppLaunchConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetAppLaunchConfiguration']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSServerMigrationServiceV20161024GetAppLaunchConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetAppLaunchConfiguration'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSServerMigrationServiceV20161024GetAppLaunchConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetAppLaunchConfiguration']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetAppLaunchConfiguration']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetAppLaunchConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetAppLaunchConfiguration']['post']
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
      getPostXAmzTargetAWSServerMigrationServiceV20161024GetAppLaunchConfigurationMutationOptions<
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

export function getPostXAmzTargetAWSServerMigrationServiceV20161024GetAppReplicationConfigurationMutationKey() {
  return [
    '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetAppReplicationConfiguration',
    '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetAppReplicationConfiguration',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSServerMigrationServiceV20161024GetAppReplicationConfigurationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetAppReplicationConfiguration']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetAppReplicationConfiguration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetAppReplicationConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetAppReplicationConfiguration']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSServerMigrationServiceV20161024GetAppReplicationConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetAppReplicationConfiguration'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSServerMigrationServiceV20161024GetAppReplicationConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetAppReplicationConfiguration']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetAppReplicationConfiguration']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetAppReplicationConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetAppReplicationConfiguration']['post']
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
      getPostXAmzTargetAWSServerMigrationServiceV20161024GetAppReplicationConfigurationMutationOptions<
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

export function getPostXAmzTargetAWSServerMigrationServiceV20161024GetAppValidationConfigurationMutationKey() {
  return [
    '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetAppValidationConfiguration',
    '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetAppValidationConfiguration',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSServerMigrationServiceV20161024GetAppValidationConfigurationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetAppValidationConfiguration']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetAppValidationConfiguration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetAppValidationConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetAppValidationConfiguration']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSServerMigrationServiceV20161024GetAppValidationConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetAppValidationConfiguration'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSServerMigrationServiceV20161024GetAppValidationConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetAppValidationConfiguration']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetAppValidationConfiguration']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetAppValidationConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetAppValidationConfiguration']['post']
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
      getPostXAmzTargetAWSServerMigrationServiceV20161024GetAppValidationConfigurationMutationOptions<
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

export function getPostXAmzTargetAWSServerMigrationServiceV20161024GetAppValidationOutputMutationKey() {
  return [
    '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetAppValidationOutput',
    '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetAppValidationOutput',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSServerMigrationServiceV20161024GetAppValidationOutputMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetAppValidationOutput']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetAppValidationOutput']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetAppValidationOutput']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetAppValidationOutput']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSServerMigrationServiceV20161024GetAppValidationOutputMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetAppValidationOutput'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSServerMigrationServiceV20161024GetAppValidationOutput<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetAppValidationOutput']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetAppValidationOutput']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetAppValidationOutput']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetAppValidationOutput']['post']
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
      getPostXAmzTargetAWSServerMigrationServiceV20161024GetAppValidationOutputMutationOptions<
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

export function getPostXAmzTargetAWSServerMigrationServiceV20161024GetConnectorsMutationKey() {
  return [
    '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetConnectors',
    '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetConnectors',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSServerMigrationServiceV20161024GetConnectorsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetConnectors']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetConnectors']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetConnectors']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetConnectors']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSServerMigrationServiceV20161024GetConnectorsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetConnectors'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSServerMigrationServiceV20161024GetConnectors<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetConnectors']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetConnectors']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetConnectors']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetConnectors']['post']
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
      getPostXAmzTargetAWSServerMigrationServiceV20161024GetConnectorsMutationOptions<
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

export function getPostXAmzTargetAWSServerMigrationServiceV20161024GetReplicationJobsMutationKey() {
  return [
    '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetReplicationJobs',
    '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetReplicationJobs',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSServerMigrationServiceV20161024GetReplicationJobsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetReplicationJobs']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetReplicationJobs']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetReplicationJobs']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetReplicationJobs']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSServerMigrationServiceV20161024GetReplicationJobsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetReplicationJobs'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSServerMigrationServiceV20161024GetReplicationJobs<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetReplicationJobs']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetReplicationJobs']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetReplicationJobs']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetReplicationJobs']['post']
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
      getPostXAmzTargetAWSServerMigrationServiceV20161024GetReplicationJobsMutationOptions<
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

export function getPostXAmzTargetAWSServerMigrationServiceV20161024GetReplicationRunsMutationKey() {
  return [
    '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetReplicationRuns',
    '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetReplicationRuns',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSServerMigrationServiceV20161024GetReplicationRunsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetReplicationRuns']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetReplicationRuns']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetReplicationRuns']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetReplicationRuns']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSServerMigrationServiceV20161024GetReplicationRunsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetReplicationRuns'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSServerMigrationServiceV20161024GetReplicationRuns<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetReplicationRuns']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetReplicationRuns']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetReplicationRuns']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetReplicationRuns']['post']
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
      getPostXAmzTargetAWSServerMigrationServiceV20161024GetReplicationRunsMutationOptions<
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

export function getPostXAmzTargetAWSServerMigrationServiceV20161024GetServersMutationKey() {
  return [
    '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetServers',
    '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetServers',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSServerMigrationServiceV20161024GetServersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetServers']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetServers']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetServers']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetServers']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSServerMigrationServiceV20161024GetServersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetServers'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSServerMigrationServiceV20161024GetServers<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetServers']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetServers']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetServers']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetServers']['post']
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
      getPostXAmzTargetAWSServerMigrationServiceV20161024GetServersMutationOptions<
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

export function getPostXAmzTargetAWSServerMigrationServiceV20161024ImportAppCatalogMutationKey() {
  return [
    '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.ImportAppCatalog',
    '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.ImportAppCatalog',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSServerMigrationServiceV20161024ImportAppCatalogMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.ImportAppCatalog']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.ImportAppCatalog']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.ImportAppCatalog']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.ImportAppCatalog']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSServerMigrationServiceV20161024ImportAppCatalogMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.ImportAppCatalog'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSServerMigrationServiceV20161024ImportAppCatalog<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.ImportAppCatalog']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.ImportAppCatalog']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.ImportAppCatalog']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.ImportAppCatalog']['post']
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
      getPostXAmzTargetAWSServerMigrationServiceV20161024ImportAppCatalogMutationOptions<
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

export function getPostXAmzTargetAWSServerMigrationServiceV20161024ImportServerCatalogMutationKey() {
  return [
    '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.ImportServerCatalog',
    '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.ImportServerCatalog',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSServerMigrationServiceV20161024ImportServerCatalogMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.ImportServerCatalog']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.ImportServerCatalog']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.ImportServerCatalog']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.ImportServerCatalog']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSServerMigrationServiceV20161024ImportServerCatalogMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.ImportServerCatalog'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSServerMigrationServiceV20161024ImportServerCatalog<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.ImportServerCatalog']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.ImportServerCatalog']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.ImportServerCatalog']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.ImportServerCatalog']['post']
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
      getPostXAmzTargetAWSServerMigrationServiceV20161024ImportServerCatalogMutationOptions<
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

export function getPostXAmzTargetAWSServerMigrationServiceV20161024LaunchAppMutationKey() {
  return [
    '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.LaunchApp',
    '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.LaunchApp',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSServerMigrationServiceV20161024LaunchAppMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.LaunchApp']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.LaunchApp']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.LaunchApp']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.LaunchApp']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSServerMigrationServiceV20161024LaunchAppMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.LaunchApp'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSServerMigrationServiceV20161024LaunchApp<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.LaunchApp']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.LaunchApp']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.LaunchApp']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.LaunchApp']['post']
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
      getPostXAmzTargetAWSServerMigrationServiceV20161024LaunchAppMutationOptions<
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

export function getPostXAmzTargetAWSServerMigrationServiceV20161024ListAppsMutationKey() {
  return [
    '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.ListApps',
    '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.ListApps',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSServerMigrationServiceV20161024ListAppsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.ListApps']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.ListApps']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.ListApps']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.ListApps']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSServerMigrationServiceV20161024ListAppsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.ListApps'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSServerMigrationServiceV20161024ListApps<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.ListApps']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.ListApps']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.ListApps']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.ListApps']['post']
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
      getPostXAmzTargetAWSServerMigrationServiceV20161024ListAppsMutationOptions<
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

export function getPostXAmzTargetAWSServerMigrationServiceV20161024NotifyAppValidationOutputMutationKey() {
  return [
    '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.NotifyAppValidationOutput',
    '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.NotifyAppValidationOutput',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSServerMigrationServiceV20161024NotifyAppValidationOutputMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.NotifyAppValidationOutput']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.NotifyAppValidationOutput']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.NotifyAppValidationOutput']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.NotifyAppValidationOutput']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSServerMigrationServiceV20161024NotifyAppValidationOutputMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.NotifyAppValidationOutput'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSServerMigrationServiceV20161024NotifyAppValidationOutput<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.NotifyAppValidationOutput']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.NotifyAppValidationOutput']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.NotifyAppValidationOutput']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.NotifyAppValidationOutput']['post']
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
      getPostXAmzTargetAWSServerMigrationServiceV20161024NotifyAppValidationOutputMutationOptions<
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

export function getPostXAmzTargetAWSServerMigrationServiceV20161024PutAppLaunchConfigurationMutationKey() {
  return [
    '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.PutAppLaunchConfiguration',
    '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.PutAppLaunchConfiguration',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSServerMigrationServiceV20161024PutAppLaunchConfigurationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.PutAppLaunchConfiguration']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.PutAppLaunchConfiguration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.PutAppLaunchConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.PutAppLaunchConfiguration']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSServerMigrationServiceV20161024PutAppLaunchConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.PutAppLaunchConfiguration'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSServerMigrationServiceV20161024PutAppLaunchConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.PutAppLaunchConfiguration']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.PutAppLaunchConfiguration']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.PutAppLaunchConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.PutAppLaunchConfiguration']['post']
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
      getPostXAmzTargetAWSServerMigrationServiceV20161024PutAppLaunchConfigurationMutationOptions<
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

export function getPostXAmzTargetAWSServerMigrationServiceV20161024PutAppReplicationConfigurationMutationKey() {
  return [
    '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.PutAppReplicationConfiguration',
    '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.PutAppReplicationConfiguration',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSServerMigrationServiceV20161024PutAppReplicationConfigurationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.PutAppReplicationConfiguration']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.PutAppReplicationConfiguration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.PutAppReplicationConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.PutAppReplicationConfiguration']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSServerMigrationServiceV20161024PutAppReplicationConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.PutAppReplicationConfiguration'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSServerMigrationServiceV20161024PutAppReplicationConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.PutAppReplicationConfiguration']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.PutAppReplicationConfiguration']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.PutAppReplicationConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.PutAppReplicationConfiguration']['post']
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
      getPostXAmzTargetAWSServerMigrationServiceV20161024PutAppReplicationConfigurationMutationOptions<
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

export function getPostXAmzTargetAWSServerMigrationServiceV20161024PutAppValidationConfigurationMutationKey() {
  return [
    '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.PutAppValidationConfiguration',
    '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.PutAppValidationConfiguration',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSServerMigrationServiceV20161024PutAppValidationConfigurationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.PutAppValidationConfiguration']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.PutAppValidationConfiguration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.PutAppValidationConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.PutAppValidationConfiguration']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSServerMigrationServiceV20161024PutAppValidationConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.PutAppValidationConfiguration'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSServerMigrationServiceV20161024PutAppValidationConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.PutAppValidationConfiguration']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.PutAppValidationConfiguration']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.PutAppValidationConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.PutAppValidationConfiguration']['post']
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
      getPostXAmzTargetAWSServerMigrationServiceV20161024PutAppValidationConfigurationMutationOptions<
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

export function getPostXAmzTargetAWSServerMigrationServiceV20161024StartAppReplicationMutationKey() {
  return [
    '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.StartAppReplication',
    '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.StartAppReplication',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSServerMigrationServiceV20161024StartAppReplicationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.StartAppReplication']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.StartAppReplication']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.StartAppReplication']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.StartAppReplication']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSServerMigrationServiceV20161024StartAppReplicationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.StartAppReplication'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSServerMigrationServiceV20161024StartAppReplication<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.StartAppReplication']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.StartAppReplication']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.StartAppReplication']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.StartAppReplication']['post']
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
      getPostXAmzTargetAWSServerMigrationServiceV20161024StartAppReplicationMutationOptions<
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

export function getPostXAmzTargetAWSServerMigrationServiceV20161024StartOnDemandAppReplicationMutationKey() {
  return [
    '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.StartOnDemandAppReplication',
    '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.StartOnDemandAppReplication',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSServerMigrationServiceV20161024StartOnDemandAppReplicationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.StartOnDemandAppReplication']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.StartOnDemandAppReplication']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.StartOnDemandAppReplication']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.StartOnDemandAppReplication']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSServerMigrationServiceV20161024StartOnDemandAppReplicationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.StartOnDemandAppReplication'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSServerMigrationServiceV20161024StartOnDemandAppReplication<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.StartOnDemandAppReplication']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.StartOnDemandAppReplication']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.StartOnDemandAppReplication']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.StartOnDemandAppReplication']['post']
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
      getPostXAmzTargetAWSServerMigrationServiceV20161024StartOnDemandAppReplicationMutationOptions<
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

export function getPostXAmzTargetAWSServerMigrationServiceV20161024StartOnDemandReplicationRunMutationKey() {
  return [
    '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.StartOnDemandReplicationRun',
    '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.StartOnDemandReplicationRun',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSServerMigrationServiceV20161024StartOnDemandReplicationRunMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.StartOnDemandReplicationRun']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.StartOnDemandReplicationRun']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.StartOnDemandReplicationRun']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.StartOnDemandReplicationRun']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSServerMigrationServiceV20161024StartOnDemandReplicationRunMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.StartOnDemandReplicationRun'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSServerMigrationServiceV20161024StartOnDemandReplicationRun<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.StartOnDemandReplicationRun']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.StartOnDemandReplicationRun']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.StartOnDemandReplicationRun']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.StartOnDemandReplicationRun']['post']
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
      getPostXAmzTargetAWSServerMigrationServiceV20161024StartOnDemandReplicationRunMutationOptions<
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

export function getPostXAmzTargetAWSServerMigrationServiceV20161024StopAppReplicationMutationKey() {
  return [
    '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.StopAppReplication',
    '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.StopAppReplication',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSServerMigrationServiceV20161024StopAppReplicationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.StopAppReplication']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.StopAppReplication']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.StopAppReplication']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.StopAppReplication']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSServerMigrationServiceV20161024StopAppReplicationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.StopAppReplication'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSServerMigrationServiceV20161024StopAppReplication<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.StopAppReplication']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.StopAppReplication']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.StopAppReplication']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.StopAppReplication']['post']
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
      getPostXAmzTargetAWSServerMigrationServiceV20161024StopAppReplicationMutationOptions<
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

export function getPostXAmzTargetAWSServerMigrationServiceV20161024TerminateAppMutationKey() {
  return [
    '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.TerminateApp',
    '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.TerminateApp',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSServerMigrationServiceV20161024TerminateAppMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.TerminateApp']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.TerminateApp']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.TerminateApp']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.TerminateApp']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSServerMigrationServiceV20161024TerminateAppMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.TerminateApp'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSServerMigrationServiceV20161024TerminateApp<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.TerminateApp']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.TerminateApp']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.TerminateApp']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.TerminateApp']['post']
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
      getPostXAmzTargetAWSServerMigrationServiceV20161024TerminateAppMutationOptions<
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

export function getPostXAmzTargetAWSServerMigrationServiceV20161024UpdateAppMutationKey() {
  return [
    '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.UpdateApp',
    '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.UpdateApp',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSServerMigrationServiceV20161024UpdateAppMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.UpdateApp']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.UpdateApp']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.UpdateApp']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.UpdateApp']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSServerMigrationServiceV20161024UpdateAppMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.UpdateApp'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSServerMigrationServiceV20161024UpdateApp<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.UpdateApp']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.UpdateApp']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.UpdateApp']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.UpdateApp']['post']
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
      getPostXAmzTargetAWSServerMigrationServiceV20161024UpdateAppMutationOptions<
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

export function getPostXAmzTargetAWSServerMigrationServiceV20161024UpdateReplicationJobMutationKey() {
  return [
    '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.UpdateReplicationJob',
    '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.UpdateReplicationJob',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSServerMigrationServiceV20161024UpdateReplicationJobMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.UpdateReplicationJob']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.UpdateReplicationJob']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.UpdateReplicationJob']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.UpdateReplicationJob']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSServerMigrationServiceV20161024UpdateReplicationJobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSServerMigrationService_V2016_10_24.UpdateReplicationJob'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSServerMigrationServiceV20161024UpdateReplicationJob<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.UpdateReplicationJob']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.UpdateReplicationJob']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.UpdateReplicationJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSServerMigrationService_V2016_10_24.UpdateReplicationJob']['post']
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
      getPostXAmzTargetAWSServerMigrationServiceV20161024UpdateReplicationJobMutationOptions<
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
