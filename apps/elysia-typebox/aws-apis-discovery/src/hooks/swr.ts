import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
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

export function getPostXAmzTargetAWSPoseidonServiceV20151101AssociateConfigurationItemsToApplicationKey() {
  return [
    '#X-Amz-Target=AWSPoseidonService_V2015_11_01.AssociateConfigurationItemsToApplication',
    '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.AssociateConfigurationItemsToApplication',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSPoseidonServiceV20151101AssociateConfigurationItemsToApplication<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.AssociateConfigurationItemsToApplication']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.AssociateConfigurationItemsToApplication']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.AssociateConfigurationItemsToApplication']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.AssociateConfigurationItemsToApplication']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostXAmzTargetAWSPoseidonServiceV20151101AssociateConfigurationItemsToApplicationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.AssociateConfigurationItemsToApplication']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.AssociateConfigurationItemsToApplication']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.AssociateConfigurationItemsToApplication']['post']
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
              (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.AssociateConfigurationItemsToApplication']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.AssociateConfigurationItemsToApplication']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSPoseidonService_V2015_11_01.AssociateConfigurationItemsToApplication'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSPoseidonServiceV20151101BatchDeleteImportDataKey() {
  return [
    '#X-Amz-Target=AWSPoseidonService_V2015_11_01.BatchDeleteImportData',
    '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.BatchDeleteImportData',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSPoseidonServiceV20151101BatchDeleteImportData<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.BatchDeleteImportData']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.BatchDeleteImportData']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.BatchDeleteImportData']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.BatchDeleteImportData']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSPoseidonServiceV20151101BatchDeleteImportDataKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.BatchDeleteImportData']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.BatchDeleteImportData']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.BatchDeleteImportData']['post']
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
              (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.BatchDeleteImportData']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.BatchDeleteImportData']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSPoseidonService_V2015_11_01.BatchDeleteImportData'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSPoseidonServiceV20151101CreateApplicationKey() {
  return [
    '#X-Amz-Target=AWSPoseidonService_V2015_11_01.CreateApplication',
    '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.CreateApplication',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSPoseidonServiceV20151101CreateApplication<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.CreateApplication']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.CreateApplication']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.CreateApplication']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.CreateApplication']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSPoseidonServiceV20151101CreateApplicationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.CreateApplication']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.CreateApplication']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.CreateApplication']['post']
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
              (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.CreateApplication']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.CreateApplication']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSPoseidonService_V2015_11_01.CreateApplication'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSPoseidonServiceV20151101CreateTagsKey() {
  return [
    '#X-Amz-Target=AWSPoseidonService_V2015_11_01.CreateTags',
    '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.CreateTags',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSPoseidonServiceV20151101CreateTags<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.CreateTags']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.CreateTags']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.CreateTags']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.CreateTags']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSPoseidonServiceV20151101CreateTagsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.CreateTags']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.CreateTags']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.CreateTags']['post']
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
              (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.CreateTags']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.CreateTags']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSPoseidonService_V2015_11_01.CreateTags'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSPoseidonServiceV20151101DeleteApplicationsKey() {
  return [
    '#X-Amz-Target=AWSPoseidonService_V2015_11_01.DeleteApplications',
    '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.DeleteApplications',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSPoseidonServiceV20151101DeleteApplications<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DeleteApplications']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DeleteApplications']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DeleteApplications']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DeleteApplications']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSPoseidonServiceV20151101DeleteApplicationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DeleteApplications']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DeleteApplications']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DeleteApplications']['post']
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
              (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DeleteApplications']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DeleteApplications']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSPoseidonService_V2015_11_01.DeleteApplications'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSPoseidonServiceV20151101DeleteTagsKey() {
  return [
    '#X-Amz-Target=AWSPoseidonService_V2015_11_01.DeleteTags',
    '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.DeleteTags',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSPoseidonServiceV20151101DeleteTags<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DeleteTags']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DeleteTags']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DeleteTags']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DeleteTags']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSPoseidonServiceV20151101DeleteTagsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DeleteTags']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DeleteTags']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DeleteTags']['post']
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
              (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DeleteTags']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DeleteTags']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSPoseidonService_V2015_11_01.DeleteTags'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSPoseidonServiceV20151101DescribeAgentsKey() {
  return [
    '#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeAgents',
    '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeAgents',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSPoseidonServiceV20151101DescribeAgents<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeAgents']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeAgents']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeAgents']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeAgents']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSPoseidonServiceV20151101DescribeAgentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeAgents']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeAgents']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeAgents']['post']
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
              (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeAgents']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeAgents']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeAgents'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSPoseidonServiceV20151101DescribeConfigurationsKey() {
  return [
    '#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeConfigurations',
    '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeConfigurations',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSPoseidonServiceV20151101DescribeConfigurations<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeConfigurations']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeConfigurations']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeConfigurations']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeConfigurations']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSPoseidonServiceV20151101DescribeConfigurationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeConfigurations']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeConfigurations']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeConfigurations']['post']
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
              (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeConfigurations']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeConfigurations']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeConfigurations'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSPoseidonServiceV20151101DescribeContinuousExportsKey() {
  return [
    '#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeContinuousExports',
    '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeContinuousExports',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSPoseidonServiceV20151101DescribeContinuousExports<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeContinuousExports']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeContinuousExports']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeContinuousExports']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeContinuousExports']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSPoseidonServiceV20151101DescribeContinuousExportsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeContinuousExports']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeContinuousExports']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeContinuousExports']['post']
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
              (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeContinuousExports']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeContinuousExports']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeContinuousExports'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSPoseidonServiceV20151101DescribeExportConfigurationsKey() {
  return [
    '#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeExportConfigurations',
    '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeExportConfigurations',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSPoseidonServiceV20151101DescribeExportConfigurations<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeExportConfigurations']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeExportConfigurations']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeExportConfigurations']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeExportConfigurations']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSPoseidonServiceV20151101DescribeExportConfigurationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeExportConfigurations']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeExportConfigurations']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeExportConfigurations']['post']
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
              (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeExportConfigurations']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeExportConfigurations']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeExportConfigurations'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSPoseidonServiceV20151101DescribeExportTasksKey() {
  return [
    '#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeExportTasks',
    '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeExportTasks',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSPoseidonServiceV20151101DescribeExportTasks<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeExportTasks']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeExportTasks']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeExportTasks']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeExportTasks']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSPoseidonServiceV20151101DescribeExportTasksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeExportTasks']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeExportTasks']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeExportTasks']['post']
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
              (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeExportTasks']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeExportTasks']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeExportTasks'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSPoseidonServiceV20151101DescribeImportTasksKey() {
  return [
    '#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeImportTasks',
    '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeImportTasks',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSPoseidonServiceV20151101DescribeImportTasks<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeImportTasks']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeImportTasks']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeImportTasks']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeImportTasks']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSPoseidonServiceV20151101DescribeImportTasksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeImportTasks']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeImportTasks']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeImportTasks']['post']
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
              (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeImportTasks']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeImportTasks']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeImportTasks'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSPoseidonServiceV20151101DescribeTagsKey() {
  return [
    '#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeTags',
    '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeTags',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSPoseidonServiceV20151101DescribeTags<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeTags']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeTags']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeTags']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeTags']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSPoseidonServiceV20151101DescribeTagsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeTags']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeTags']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeTags']['post']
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
              (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeTags']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeTags']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeTags'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSPoseidonServiceV20151101DisassociateConfigurationItemsFromApplicationKey() {
  return [
    '#X-Amz-Target=AWSPoseidonService_V2015_11_01.DisassociateConfigurationItemsFromApplication',
    '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.DisassociateConfigurationItemsFromApplication',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSPoseidonServiceV20151101DisassociateConfigurationItemsFromApplication<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DisassociateConfigurationItemsFromApplication']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DisassociateConfigurationItemsFromApplication']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DisassociateConfigurationItemsFromApplication']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DisassociateConfigurationItemsFromApplication']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostXAmzTargetAWSPoseidonServiceV20151101DisassociateConfigurationItemsFromApplicationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DisassociateConfigurationItemsFromApplication']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DisassociateConfigurationItemsFromApplication']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DisassociateConfigurationItemsFromApplication']['post']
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
              (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DisassociateConfigurationItemsFromApplication']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.DisassociateConfigurationItemsFromApplication']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSPoseidonService_V2015_11_01.DisassociateConfigurationItemsFromApplication'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSPoseidonServiceV20151101ExportConfigurationsKey() {
  return [
    '#X-Amz-Target=AWSPoseidonService_V2015_11_01.ExportConfigurations',
    '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.ExportConfigurations',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSPoseidonServiceV20151101ExportConfigurations<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.ExportConfigurations']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.ExportConfigurations']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.ExportConfigurations']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.ExportConfigurations']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSPoseidonServiceV20151101ExportConfigurationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.ExportConfigurations']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.ExportConfigurations']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.ExportConfigurations']['post']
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
              (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.ExportConfigurations']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.ExportConfigurations']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSPoseidonService_V2015_11_01.ExportConfigurations'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSPoseidonServiceV20151101GetDiscoverySummaryKey() {
  return [
    '#X-Amz-Target=AWSPoseidonService_V2015_11_01.GetDiscoverySummary',
    '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.GetDiscoverySummary',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSPoseidonServiceV20151101GetDiscoverySummary<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.GetDiscoverySummary']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.GetDiscoverySummary']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.GetDiscoverySummary']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.GetDiscoverySummary']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSPoseidonServiceV20151101GetDiscoverySummaryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.GetDiscoverySummary']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.GetDiscoverySummary']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.GetDiscoverySummary']['post']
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
              (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.GetDiscoverySummary']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.GetDiscoverySummary']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSPoseidonService_V2015_11_01.GetDiscoverySummary'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSPoseidonServiceV20151101ListConfigurationsKey() {
  return [
    '#X-Amz-Target=AWSPoseidonService_V2015_11_01.ListConfigurations',
    '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.ListConfigurations',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSPoseidonServiceV20151101ListConfigurations<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.ListConfigurations']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.ListConfigurations']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.ListConfigurations']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.ListConfigurations']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSPoseidonServiceV20151101ListConfigurationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.ListConfigurations']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.ListConfigurations']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.ListConfigurations']['post']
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
              (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.ListConfigurations']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.ListConfigurations']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSPoseidonService_V2015_11_01.ListConfigurations'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSPoseidonServiceV20151101ListServerNeighborsKey() {
  return [
    '#X-Amz-Target=AWSPoseidonService_V2015_11_01.ListServerNeighbors',
    '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.ListServerNeighbors',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSPoseidonServiceV20151101ListServerNeighbors<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.ListServerNeighbors']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.ListServerNeighbors']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.ListServerNeighbors']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.ListServerNeighbors']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSPoseidonServiceV20151101ListServerNeighborsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.ListServerNeighbors']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.ListServerNeighbors']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.ListServerNeighbors']['post']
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
              (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.ListServerNeighbors']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.ListServerNeighbors']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSPoseidonService_V2015_11_01.ListServerNeighbors'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSPoseidonServiceV20151101StartContinuousExportKey() {
  return [
    '#X-Amz-Target=AWSPoseidonService_V2015_11_01.StartContinuousExport',
    '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.StartContinuousExport',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSPoseidonServiceV20151101StartContinuousExport<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.StartContinuousExport']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.StartContinuousExport']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.StartContinuousExport']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.StartContinuousExport']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSPoseidonServiceV20151101StartContinuousExportKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.StartContinuousExport']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.StartContinuousExport']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.StartContinuousExport']['post']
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
              (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.StartContinuousExport']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.StartContinuousExport']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSPoseidonService_V2015_11_01.StartContinuousExport'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSPoseidonServiceV20151101StartDataCollectionByAgentIdsKey() {
  return [
    '#X-Amz-Target=AWSPoseidonService_V2015_11_01.StartDataCollectionByAgentIds',
    '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.StartDataCollectionByAgentIds',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSPoseidonServiceV20151101StartDataCollectionByAgentIds<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.StartDataCollectionByAgentIds']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.StartDataCollectionByAgentIds']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.StartDataCollectionByAgentIds']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.StartDataCollectionByAgentIds']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSPoseidonServiceV20151101StartDataCollectionByAgentIdsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.StartDataCollectionByAgentIds']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.StartDataCollectionByAgentIds']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.StartDataCollectionByAgentIds']['post']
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
              (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.StartDataCollectionByAgentIds']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.StartDataCollectionByAgentIds']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSPoseidonService_V2015_11_01.StartDataCollectionByAgentIds'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSPoseidonServiceV20151101StartExportTaskKey() {
  return [
    '#X-Amz-Target=AWSPoseidonService_V2015_11_01.StartExportTask',
    '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.StartExportTask',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSPoseidonServiceV20151101StartExportTask<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.StartExportTask']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.StartExportTask']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.StartExportTask']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.StartExportTask']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSPoseidonServiceV20151101StartExportTaskKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.StartExportTask']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.StartExportTask']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.StartExportTask']['post']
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
              (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.StartExportTask']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.StartExportTask']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSPoseidonService_V2015_11_01.StartExportTask'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSPoseidonServiceV20151101StartImportTaskKey() {
  return [
    '#X-Amz-Target=AWSPoseidonService_V2015_11_01.StartImportTask',
    '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.StartImportTask',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSPoseidonServiceV20151101StartImportTask<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.StartImportTask']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.StartImportTask']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.StartImportTask']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.StartImportTask']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSPoseidonServiceV20151101StartImportTaskKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.StartImportTask']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.StartImportTask']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.StartImportTask']['post']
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
              (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.StartImportTask']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.StartImportTask']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSPoseidonService_V2015_11_01.StartImportTask'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSPoseidonServiceV20151101StopContinuousExportKey() {
  return [
    '#X-Amz-Target=AWSPoseidonService_V2015_11_01.StopContinuousExport',
    '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.StopContinuousExport',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSPoseidonServiceV20151101StopContinuousExport<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.StopContinuousExport']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.StopContinuousExport']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.StopContinuousExport']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.StopContinuousExport']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSPoseidonServiceV20151101StopContinuousExportKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.StopContinuousExport']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.StopContinuousExport']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.StopContinuousExport']['post']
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
              (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.StopContinuousExport']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.StopContinuousExport']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSPoseidonService_V2015_11_01.StopContinuousExport'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSPoseidonServiceV20151101StopDataCollectionByAgentIdsKey() {
  return [
    '#X-Amz-Target=AWSPoseidonService_V2015_11_01.StopDataCollectionByAgentIds',
    '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.StopDataCollectionByAgentIds',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSPoseidonServiceV20151101StopDataCollectionByAgentIds<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.StopDataCollectionByAgentIds']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.StopDataCollectionByAgentIds']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.StopDataCollectionByAgentIds']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.StopDataCollectionByAgentIds']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSPoseidonServiceV20151101StopDataCollectionByAgentIdsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.StopDataCollectionByAgentIds']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.StopDataCollectionByAgentIds']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.StopDataCollectionByAgentIds']['post']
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
              (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.StopDataCollectionByAgentIds']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.StopDataCollectionByAgentIds']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSPoseidonService_V2015_11_01.StopDataCollectionByAgentIds'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSPoseidonServiceV20151101UpdateApplicationKey() {
  return [
    '#X-Amz-Target=AWSPoseidonService_V2015_11_01.UpdateApplication',
    '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.UpdateApplication',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSPoseidonServiceV20151101UpdateApplication<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.UpdateApplication']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.UpdateApplication']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.UpdateApplication']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.UpdateApplication']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSPoseidonServiceV20151101UpdateApplicationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.UpdateApplication']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.UpdateApplication']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.UpdateApplication']['post']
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
              (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.UpdateApplication']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSPoseidonService_V2015_11_01.UpdateApplication']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSPoseidonService_V2015_11_01.UpdateApplication'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
