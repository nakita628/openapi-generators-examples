import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getXAmzTargetAWSPoseidonServiceV20151101AssociateConfigurationItemsToApplicationKey() {
  return [
    '#X-Amz-Target=AWSPoseidonService_V2015_11_01.AssociateConfigurationItemsToApplication',
  ] as const
}

export function getXAmzTargetAWSPoseidonServiceV20151101BatchDeleteImportDataKey() {
  return ['#X-Amz-Target=AWSPoseidonService_V2015_11_01.BatchDeleteImportData'] as const
}

export function getXAmzTargetAWSPoseidonServiceV20151101CreateApplicationKey() {
  return ['#X-Amz-Target=AWSPoseidonService_V2015_11_01.CreateApplication'] as const
}

export function getXAmzTargetAWSPoseidonServiceV20151101CreateTagsKey() {
  return ['#X-Amz-Target=AWSPoseidonService_V2015_11_01.CreateTags'] as const
}

export function getXAmzTargetAWSPoseidonServiceV20151101DeleteApplicationsKey() {
  return ['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DeleteApplications'] as const
}

export function getXAmzTargetAWSPoseidonServiceV20151101DeleteTagsKey() {
  return ['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DeleteTags'] as const
}

export function getXAmzTargetAWSPoseidonServiceV20151101DescribeAgentsKey() {
  return ['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeAgents'] as const
}

export function getXAmzTargetAWSPoseidonServiceV20151101DescribeConfigurationsKey() {
  return ['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeConfigurations'] as const
}

export function getXAmzTargetAWSPoseidonServiceV20151101DescribeContinuousExportsKey() {
  return ['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeContinuousExports'] as const
}

export function getXAmzTargetAWSPoseidonServiceV20151101DescribeExportConfigurationsKey() {
  return ['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeExportConfigurations'] as const
}

export function getXAmzTargetAWSPoseidonServiceV20151101DescribeExportTasksKey() {
  return ['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeExportTasks'] as const
}

export function getXAmzTargetAWSPoseidonServiceV20151101DescribeImportTasksKey() {
  return ['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeImportTasks'] as const
}

export function getXAmzTargetAWSPoseidonServiceV20151101DescribeTagsKey() {
  return ['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeTags'] as const
}

export function getXAmzTargetAWSPoseidonServiceV20151101DisassociateConfigurationItemsFromApplicationKey() {
  return [
    '#X-Amz-Target=AWSPoseidonService_V2015_11_01.DisassociateConfigurationItemsFromApplication',
  ] as const
}

export function getXAmzTargetAWSPoseidonServiceV20151101ExportConfigurationsKey() {
  return ['#X-Amz-Target=AWSPoseidonService_V2015_11_01.ExportConfigurations'] as const
}

export function getXAmzTargetAWSPoseidonServiceV20151101GetDiscoverySummaryKey() {
  return ['#X-Amz-Target=AWSPoseidonService_V2015_11_01.GetDiscoverySummary'] as const
}

export function getXAmzTargetAWSPoseidonServiceV20151101ListConfigurationsKey() {
  return ['#X-Amz-Target=AWSPoseidonService_V2015_11_01.ListConfigurations'] as const
}

export function getXAmzTargetAWSPoseidonServiceV20151101ListServerNeighborsKey() {
  return ['#X-Amz-Target=AWSPoseidonService_V2015_11_01.ListServerNeighbors'] as const
}

export function getXAmzTargetAWSPoseidonServiceV20151101StartContinuousExportKey() {
  return ['#X-Amz-Target=AWSPoseidonService_V2015_11_01.StartContinuousExport'] as const
}

export function getXAmzTargetAWSPoseidonServiceV20151101StartDataCollectionByAgentIdsKey() {
  return ['#X-Amz-Target=AWSPoseidonService_V2015_11_01.StartDataCollectionByAgentIds'] as const
}

export function getXAmzTargetAWSPoseidonServiceV20151101StartExportTaskKey() {
  return ['#X-Amz-Target=AWSPoseidonService_V2015_11_01.StartExportTask'] as const
}

export function getXAmzTargetAWSPoseidonServiceV20151101StartImportTaskKey() {
  return ['#X-Amz-Target=AWSPoseidonService_V2015_11_01.StartImportTask'] as const
}

export function getXAmzTargetAWSPoseidonServiceV20151101StopContinuousExportKey() {
  return ['#X-Amz-Target=AWSPoseidonService_V2015_11_01.StopContinuousExport'] as const
}

export function getXAmzTargetAWSPoseidonServiceV20151101StopDataCollectionByAgentIdsKey() {
  return ['#X-Amz-Target=AWSPoseidonService_V2015_11_01.StopDataCollectionByAgentIds'] as const
}

export function getXAmzTargetAWSPoseidonServiceV20151101UpdateApplicationKey() {
  return ['#X-Amz-Target=AWSPoseidonService_V2015_11_01.UpdateApplication'] as const
}

export function getPostXAmzTargetAWSPoseidonServiceV20151101AssociateConfigurationItemsToApplicationMutationKey() {
  return [
    '#X-Amz-Target=AWSPoseidonService_V2015_11_01.AssociateConfigurationItemsToApplication',
    '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.AssociateConfigurationItemsToApplication',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSPoseidonServiceV20151101AssociateConfigurationItemsToApplicationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.AssociateConfigurationItemsToApplication']['post']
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
          (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.AssociateConfigurationItemsToApplication']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.AssociateConfigurationItemsToApplication']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.AssociateConfigurationItemsToApplication']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSPoseidonServiceV20151101AssociateConfigurationItemsToApplicationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSPoseidonService_V2015_11_01.AssociateConfigurationItemsToApplication'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSPoseidonServiceV20151101AssociateConfigurationItemsToApplication<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.AssociateConfigurationItemsToApplication']['post']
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
                (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.AssociateConfigurationItemsToApplication']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.AssociateConfigurationItemsToApplication']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.AssociateConfigurationItemsToApplication']['post']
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
      getPostXAmzTargetAWSPoseidonServiceV20151101AssociateConfigurationItemsToApplicationMutationOptions<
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

export function getPostXAmzTargetAWSPoseidonServiceV20151101BatchDeleteImportDataMutationKey() {
  return [
    '#X-Amz-Target=AWSPoseidonService_V2015_11_01.BatchDeleteImportData',
    '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.BatchDeleteImportData',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSPoseidonServiceV20151101BatchDeleteImportDataMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.BatchDeleteImportData']['post']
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
          (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.BatchDeleteImportData']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.BatchDeleteImportData']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.BatchDeleteImportData']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSPoseidonServiceV20151101BatchDeleteImportDataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSPoseidonService_V2015_11_01.BatchDeleteImportData'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSPoseidonServiceV20151101BatchDeleteImportData<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.BatchDeleteImportData']['post']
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
                (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.BatchDeleteImportData']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.BatchDeleteImportData']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.BatchDeleteImportData']['post']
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
      getPostXAmzTargetAWSPoseidonServiceV20151101BatchDeleteImportDataMutationOptions<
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

export function getPostXAmzTargetAWSPoseidonServiceV20151101CreateApplicationMutationKey() {
  return [
    '#X-Amz-Target=AWSPoseidonService_V2015_11_01.CreateApplication',
    '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.CreateApplication',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSPoseidonServiceV20151101CreateApplicationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.CreateApplication']['post']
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
          (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.CreateApplication']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.CreateApplication']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.CreateApplication']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSPoseidonServiceV20151101CreateApplicationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSPoseidonService_V2015_11_01.CreateApplication'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSPoseidonServiceV20151101CreateApplication<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.CreateApplication']['post']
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
                (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.CreateApplication']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.CreateApplication']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.CreateApplication']['post']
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
      getPostXAmzTargetAWSPoseidonServiceV20151101CreateApplicationMutationOptions<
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

export function getPostXAmzTargetAWSPoseidonServiceV20151101CreateTagsMutationKey() {
  return [
    '#X-Amz-Target=AWSPoseidonService_V2015_11_01.CreateTags',
    '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.CreateTags',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSPoseidonServiceV20151101CreateTagsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.CreateTags']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.CreateTags']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.CreateTags']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.CreateTags']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSPoseidonServiceV20151101CreateTagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSPoseidonService_V2015_11_01.CreateTags'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSPoseidonServiceV20151101CreateTags<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.CreateTags']['post']>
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
                (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.CreateTags']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.CreateTags']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.CreateTags']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSPoseidonServiceV20151101CreateTagsMutationOptions<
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

export function getPostXAmzTargetAWSPoseidonServiceV20151101DeleteApplicationsMutationKey() {
  return [
    '#X-Amz-Target=AWSPoseidonService_V2015_11_01.DeleteApplications',
    '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.DeleteApplications',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSPoseidonServiceV20151101DeleteApplicationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DeleteApplications']['post']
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
          (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DeleteApplications']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DeleteApplications']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DeleteApplications']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSPoseidonServiceV20151101DeleteApplicationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSPoseidonService_V2015_11_01.DeleteApplications'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSPoseidonServiceV20151101DeleteApplications<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DeleteApplications']['post']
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
                (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DeleteApplications']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DeleteApplications']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DeleteApplications']['post']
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
      getPostXAmzTargetAWSPoseidonServiceV20151101DeleteApplicationsMutationOptions<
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

export function getPostXAmzTargetAWSPoseidonServiceV20151101DeleteTagsMutationKey() {
  return [
    '#X-Amz-Target=AWSPoseidonService_V2015_11_01.DeleteTags',
    '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.DeleteTags',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSPoseidonServiceV20151101DeleteTagsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DeleteTags']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DeleteTags']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DeleteTags']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DeleteTags']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSPoseidonServiceV20151101DeleteTagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSPoseidonService_V2015_11_01.DeleteTags'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSPoseidonServiceV20151101DeleteTags<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DeleteTags']['post']>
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
                (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DeleteTags']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DeleteTags']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DeleteTags']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSPoseidonServiceV20151101DeleteTagsMutationOptions<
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

export function getPostXAmzTargetAWSPoseidonServiceV20151101DescribeAgentsMutationKey() {
  return [
    '#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeAgents',
    '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeAgents',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSPoseidonServiceV20151101DescribeAgentsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeAgents']['post']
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
          (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeAgents']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeAgents']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeAgents']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSPoseidonServiceV20151101DescribeAgentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeAgents'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSPoseidonServiceV20151101DescribeAgents<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeAgents']['post']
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
                (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeAgents']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeAgents']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeAgents']['post']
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
      getPostXAmzTargetAWSPoseidonServiceV20151101DescribeAgentsMutationOptions<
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

export function getPostXAmzTargetAWSPoseidonServiceV20151101DescribeConfigurationsMutationKey() {
  return [
    '#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeConfigurations',
    '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeConfigurations',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSPoseidonServiceV20151101DescribeConfigurationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeConfigurations']['post']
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
          (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeConfigurations']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeConfigurations']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeConfigurations']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSPoseidonServiceV20151101DescribeConfigurationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeConfigurations'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSPoseidonServiceV20151101DescribeConfigurations<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeConfigurations']['post']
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
                (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeConfigurations']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeConfigurations']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeConfigurations']['post']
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
      getPostXAmzTargetAWSPoseidonServiceV20151101DescribeConfigurationsMutationOptions<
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

export function getPostXAmzTargetAWSPoseidonServiceV20151101DescribeContinuousExportsMutationKey() {
  return [
    '#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeContinuousExports',
    '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeContinuousExports',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSPoseidonServiceV20151101DescribeContinuousExportsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeContinuousExports']['post']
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
          (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeContinuousExports']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeContinuousExports']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeContinuousExports']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSPoseidonServiceV20151101DescribeContinuousExportsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeContinuousExports'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSPoseidonServiceV20151101DescribeContinuousExports<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeContinuousExports']['post']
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
                (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeContinuousExports']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeContinuousExports']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeContinuousExports']['post']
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
      getPostXAmzTargetAWSPoseidonServiceV20151101DescribeContinuousExportsMutationOptions<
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

export function getPostXAmzTargetAWSPoseidonServiceV20151101DescribeExportConfigurationsMutationKey() {
  return [
    '#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeExportConfigurations',
    '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeExportConfigurations',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSPoseidonServiceV20151101DescribeExportConfigurationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeExportConfigurations']['post']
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
          (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeExportConfigurations']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeExportConfigurations']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeExportConfigurations']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSPoseidonServiceV20151101DescribeExportConfigurationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeExportConfigurations'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSPoseidonServiceV20151101DescribeExportConfigurations<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeExportConfigurations']['post']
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
                (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeExportConfigurations']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeExportConfigurations']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeExportConfigurations']['post']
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
      getPostXAmzTargetAWSPoseidonServiceV20151101DescribeExportConfigurationsMutationOptions<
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

export function getPostXAmzTargetAWSPoseidonServiceV20151101DescribeExportTasksMutationKey() {
  return [
    '#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeExportTasks',
    '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeExportTasks',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSPoseidonServiceV20151101DescribeExportTasksMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeExportTasks']['post']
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
          (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeExportTasks']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeExportTasks']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeExportTasks']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSPoseidonServiceV20151101DescribeExportTasksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeExportTasks'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSPoseidonServiceV20151101DescribeExportTasks<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeExportTasks']['post']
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
                (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeExportTasks']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeExportTasks']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeExportTasks']['post']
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
      getPostXAmzTargetAWSPoseidonServiceV20151101DescribeExportTasksMutationOptions<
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

export function getPostXAmzTargetAWSPoseidonServiceV20151101DescribeImportTasksMutationKey() {
  return [
    '#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeImportTasks',
    '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeImportTasks',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSPoseidonServiceV20151101DescribeImportTasksMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeImportTasks']['post']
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
          (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeImportTasks']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeImportTasks']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeImportTasks']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSPoseidonServiceV20151101DescribeImportTasksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeImportTasks'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSPoseidonServiceV20151101DescribeImportTasks<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeImportTasks']['post']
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
                (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeImportTasks']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeImportTasks']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeImportTasks']['post']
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
      getPostXAmzTargetAWSPoseidonServiceV20151101DescribeImportTasksMutationOptions<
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

export function getPostXAmzTargetAWSPoseidonServiceV20151101DescribeTagsMutationKey() {
  return [
    '#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeTags',
    '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeTags',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSPoseidonServiceV20151101DescribeTagsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeTags']['post']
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
          (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeTags']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeTags']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeTags']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSPoseidonServiceV20151101DescribeTagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeTags'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSPoseidonServiceV20151101DescribeTags<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeTags']['post']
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
                (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeTags']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeTags']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeTags']['post']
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
      getPostXAmzTargetAWSPoseidonServiceV20151101DescribeTagsMutationOptions<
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

export function getPostXAmzTargetAWSPoseidonServiceV20151101DisassociateConfigurationItemsFromApplicationMutationKey() {
  return [
    '#X-Amz-Target=AWSPoseidonService_V2015_11_01.DisassociateConfigurationItemsFromApplication',
    '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.DisassociateConfigurationItemsFromApplication',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSPoseidonServiceV20151101DisassociateConfigurationItemsFromApplicationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DisassociateConfigurationItemsFromApplication']['post']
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
          (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DisassociateConfigurationItemsFromApplication']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DisassociateConfigurationItemsFromApplication']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DisassociateConfigurationItemsFromApplication']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSPoseidonServiceV20151101DisassociateConfigurationItemsFromApplicationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSPoseidonService_V2015_11_01.DisassociateConfigurationItemsFromApplication'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSPoseidonServiceV20151101DisassociateConfigurationItemsFromApplication<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DisassociateConfigurationItemsFromApplication']['post']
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
                (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DisassociateConfigurationItemsFromApplication']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DisassociateConfigurationItemsFromApplication']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DisassociateConfigurationItemsFromApplication']['post']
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
      getPostXAmzTargetAWSPoseidonServiceV20151101DisassociateConfigurationItemsFromApplicationMutationOptions<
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

export function getPostXAmzTargetAWSPoseidonServiceV20151101ExportConfigurationsMutationKey() {
  return [
    '#X-Amz-Target=AWSPoseidonService_V2015_11_01.ExportConfigurations',
    '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.ExportConfigurations',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSPoseidonServiceV20151101ExportConfigurationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.ExportConfigurations']['post']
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
          (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.ExportConfigurations']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.ExportConfigurations']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.ExportConfigurations']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSPoseidonServiceV20151101ExportConfigurationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSPoseidonService_V2015_11_01.ExportConfigurations'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSPoseidonServiceV20151101ExportConfigurations<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.ExportConfigurations']['post']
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
                (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.ExportConfigurations']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.ExportConfigurations']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.ExportConfigurations']['post']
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
      getPostXAmzTargetAWSPoseidonServiceV20151101ExportConfigurationsMutationOptions<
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

export function getPostXAmzTargetAWSPoseidonServiceV20151101GetDiscoverySummaryMutationKey() {
  return [
    '#X-Amz-Target=AWSPoseidonService_V2015_11_01.GetDiscoverySummary',
    '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.GetDiscoverySummary',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSPoseidonServiceV20151101GetDiscoverySummaryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.GetDiscoverySummary']['post']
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
          (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.GetDiscoverySummary']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.GetDiscoverySummary']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.GetDiscoverySummary']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSPoseidonServiceV20151101GetDiscoverySummaryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSPoseidonService_V2015_11_01.GetDiscoverySummary'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSPoseidonServiceV20151101GetDiscoverySummary<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.GetDiscoverySummary']['post']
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
                (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.GetDiscoverySummary']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.GetDiscoverySummary']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.GetDiscoverySummary']['post']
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
      getPostXAmzTargetAWSPoseidonServiceV20151101GetDiscoverySummaryMutationOptions<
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

export function getPostXAmzTargetAWSPoseidonServiceV20151101ListConfigurationsMutationKey() {
  return [
    '#X-Amz-Target=AWSPoseidonService_V2015_11_01.ListConfigurations',
    '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.ListConfigurations',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSPoseidonServiceV20151101ListConfigurationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.ListConfigurations']['post']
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
          (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.ListConfigurations']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.ListConfigurations']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.ListConfigurations']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSPoseidonServiceV20151101ListConfigurationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSPoseidonService_V2015_11_01.ListConfigurations'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSPoseidonServiceV20151101ListConfigurations<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.ListConfigurations']['post']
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
                (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.ListConfigurations']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.ListConfigurations']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.ListConfigurations']['post']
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
      getPostXAmzTargetAWSPoseidonServiceV20151101ListConfigurationsMutationOptions<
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

export function getPostXAmzTargetAWSPoseidonServiceV20151101ListServerNeighborsMutationKey() {
  return [
    '#X-Amz-Target=AWSPoseidonService_V2015_11_01.ListServerNeighbors',
    '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.ListServerNeighbors',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSPoseidonServiceV20151101ListServerNeighborsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.ListServerNeighbors']['post']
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
          (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.ListServerNeighbors']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.ListServerNeighbors']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.ListServerNeighbors']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSPoseidonServiceV20151101ListServerNeighborsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSPoseidonService_V2015_11_01.ListServerNeighbors'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSPoseidonServiceV20151101ListServerNeighbors<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.ListServerNeighbors']['post']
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
                (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.ListServerNeighbors']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.ListServerNeighbors']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.ListServerNeighbors']['post']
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
      getPostXAmzTargetAWSPoseidonServiceV20151101ListServerNeighborsMutationOptions<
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

export function getPostXAmzTargetAWSPoseidonServiceV20151101StartContinuousExportMutationKey() {
  return [
    '#X-Amz-Target=AWSPoseidonService_V2015_11_01.StartContinuousExport',
    '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.StartContinuousExport',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSPoseidonServiceV20151101StartContinuousExportMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.StartContinuousExport']['post']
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
          (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.StartContinuousExport']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.StartContinuousExport']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.StartContinuousExport']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSPoseidonServiceV20151101StartContinuousExportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSPoseidonService_V2015_11_01.StartContinuousExport'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSPoseidonServiceV20151101StartContinuousExport<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.StartContinuousExport']['post']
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
                (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.StartContinuousExport']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.StartContinuousExport']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.StartContinuousExport']['post']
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
      getPostXAmzTargetAWSPoseidonServiceV20151101StartContinuousExportMutationOptions<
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

export function getPostXAmzTargetAWSPoseidonServiceV20151101StartDataCollectionByAgentIdsMutationKey() {
  return [
    '#X-Amz-Target=AWSPoseidonService_V2015_11_01.StartDataCollectionByAgentIds',
    '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.StartDataCollectionByAgentIds',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSPoseidonServiceV20151101StartDataCollectionByAgentIdsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.StartDataCollectionByAgentIds']['post']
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
          (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.StartDataCollectionByAgentIds']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.StartDataCollectionByAgentIds']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.StartDataCollectionByAgentIds']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSPoseidonServiceV20151101StartDataCollectionByAgentIdsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSPoseidonService_V2015_11_01.StartDataCollectionByAgentIds'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSPoseidonServiceV20151101StartDataCollectionByAgentIds<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.StartDataCollectionByAgentIds']['post']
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
                (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.StartDataCollectionByAgentIds']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.StartDataCollectionByAgentIds']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.StartDataCollectionByAgentIds']['post']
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
      getPostXAmzTargetAWSPoseidonServiceV20151101StartDataCollectionByAgentIdsMutationOptions<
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

export function getPostXAmzTargetAWSPoseidonServiceV20151101StartExportTaskMutationKey() {
  return [
    '#X-Amz-Target=AWSPoseidonService_V2015_11_01.StartExportTask',
    '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.StartExportTask',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSPoseidonServiceV20151101StartExportTaskMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.StartExportTask']['post']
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
          (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.StartExportTask']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.StartExportTask']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.StartExportTask']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSPoseidonServiceV20151101StartExportTaskMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSPoseidonService_V2015_11_01.StartExportTask'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSPoseidonServiceV20151101StartExportTask<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.StartExportTask']['post']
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
                (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.StartExportTask']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.StartExportTask']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.StartExportTask']['post']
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
      getPostXAmzTargetAWSPoseidonServiceV20151101StartExportTaskMutationOptions<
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

export function getPostXAmzTargetAWSPoseidonServiceV20151101StartImportTaskMutationKey() {
  return [
    '#X-Amz-Target=AWSPoseidonService_V2015_11_01.StartImportTask',
    '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.StartImportTask',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSPoseidonServiceV20151101StartImportTaskMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.StartImportTask']['post']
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
          (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.StartImportTask']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.StartImportTask']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.StartImportTask']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSPoseidonServiceV20151101StartImportTaskMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSPoseidonService_V2015_11_01.StartImportTask'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSPoseidonServiceV20151101StartImportTask<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.StartImportTask']['post']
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
                (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.StartImportTask']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.StartImportTask']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.StartImportTask']['post']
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
      getPostXAmzTargetAWSPoseidonServiceV20151101StartImportTaskMutationOptions<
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

export function getPostXAmzTargetAWSPoseidonServiceV20151101StopContinuousExportMutationKey() {
  return [
    '#X-Amz-Target=AWSPoseidonService_V2015_11_01.StopContinuousExport',
    '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.StopContinuousExport',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSPoseidonServiceV20151101StopContinuousExportMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.StopContinuousExport']['post']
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
          (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.StopContinuousExport']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.StopContinuousExport']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.StopContinuousExport']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSPoseidonServiceV20151101StopContinuousExportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSPoseidonService_V2015_11_01.StopContinuousExport'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSPoseidonServiceV20151101StopContinuousExport<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.StopContinuousExport']['post']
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
                (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.StopContinuousExport']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.StopContinuousExport']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.StopContinuousExport']['post']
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
      getPostXAmzTargetAWSPoseidonServiceV20151101StopContinuousExportMutationOptions<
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

export function getPostXAmzTargetAWSPoseidonServiceV20151101StopDataCollectionByAgentIdsMutationKey() {
  return [
    '#X-Amz-Target=AWSPoseidonService_V2015_11_01.StopDataCollectionByAgentIds',
    '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.StopDataCollectionByAgentIds',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSPoseidonServiceV20151101StopDataCollectionByAgentIdsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.StopDataCollectionByAgentIds']['post']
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
          (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.StopDataCollectionByAgentIds']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.StopDataCollectionByAgentIds']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.StopDataCollectionByAgentIds']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSPoseidonServiceV20151101StopDataCollectionByAgentIdsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSPoseidonService_V2015_11_01.StopDataCollectionByAgentIds'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSPoseidonServiceV20151101StopDataCollectionByAgentIds<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.StopDataCollectionByAgentIds']['post']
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
                (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.StopDataCollectionByAgentIds']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.StopDataCollectionByAgentIds']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.StopDataCollectionByAgentIds']['post']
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
      getPostXAmzTargetAWSPoseidonServiceV20151101StopDataCollectionByAgentIdsMutationOptions<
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

export function getPostXAmzTargetAWSPoseidonServiceV20151101UpdateApplicationMutationKey() {
  return [
    '#X-Amz-Target=AWSPoseidonService_V2015_11_01.UpdateApplication',
    '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.UpdateApplication',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSPoseidonServiceV20151101UpdateApplicationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.UpdateApplication']['post']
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
          (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.UpdateApplication']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.UpdateApplication']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.UpdateApplication']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSPoseidonServiceV20151101UpdateApplicationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSPoseidonService_V2015_11_01.UpdateApplication'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSPoseidonServiceV20151101UpdateApplication<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.UpdateApplication']['post']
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
                (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.UpdateApplication']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.UpdateApplication']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.UpdateApplication']['post']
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
      getPostXAmzTargetAWSPoseidonServiceV20151101UpdateApplicationMutationOptions<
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
