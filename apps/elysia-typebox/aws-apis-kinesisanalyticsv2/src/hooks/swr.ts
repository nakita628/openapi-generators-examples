import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getXAmzTargetKinesisAnalytics20180523AddApplicationCloudWatchLoggingOptionKey() {
  return ['#X-Amz-Target=KinesisAnalytics_20180523.AddApplicationCloudWatchLoggingOption'] as const
}

export function getXAmzTargetKinesisAnalytics20180523AddApplicationInputKey() {
  return ['#X-Amz-Target=KinesisAnalytics_20180523.AddApplicationInput'] as const
}

export function getXAmzTargetKinesisAnalytics20180523AddApplicationInputProcessingConfigurationKey() {
  return [
    '#X-Amz-Target=KinesisAnalytics_20180523.AddApplicationInputProcessingConfiguration',
  ] as const
}

export function getXAmzTargetKinesisAnalytics20180523AddApplicationOutputKey() {
  return ['#X-Amz-Target=KinesisAnalytics_20180523.AddApplicationOutput'] as const
}

export function getXAmzTargetKinesisAnalytics20180523AddApplicationReferenceDataSourceKey() {
  return ['#X-Amz-Target=KinesisAnalytics_20180523.AddApplicationReferenceDataSource'] as const
}

export function getXAmzTargetKinesisAnalytics20180523AddApplicationVpcConfigurationKey() {
  return ['#X-Amz-Target=KinesisAnalytics_20180523.AddApplicationVpcConfiguration'] as const
}

export function getXAmzTargetKinesisAnalytics20180523CreateApplicationKey() {
  return ['#X-Amz-Target=KinesisAnalytics_20180523.CreateApplication'] as const
}

export function getXAmzTargetKinesisAnalytics20180523CreateApplicationPresignedUrlKey() {
  return ['#X-Amz-Target=KinesisAnalytics_20180523.CreateApplicationPresignedUrl'] as const
}

export function getXAmzTargetKinesisAnalytics20180523CreateApplicationSnapshotKey() {
  return ['#X-Amz-Target=KinesisAnalytics_20180523.CreateApplicationSnapshot'] as const
}

export function getXAmzTargetKinesisAnalytics20180523DeleteApplicationKey() {
  return ['#X-Amz-Target=KinesisAnalytics_20180523.DeleteApplication'] as const
}

export function getXAmzTargetKinesisAnalytics20180523DeleteApplicationCloudWatchLoggingOptionKey() {
  return [
    '#X-Amz-Target=KinesisAnalytics_20180523.DeleteApplicationCloudWatchLoggingOption',
  ] as const
}

export function getXAmzTargetKinesisAnalytics20180523DeleteApplicationInputProcessingConfigurationKey() {
  return [
    '#X-Amz-Target=KinesisAnalytics_20180523.DeleteApplicationInputProcessingConfiguration',
  ] as const
}

export function getXAmzTargetKinesisAnalytics20180523DeleteApplicationOutputKey() {
  return ['#X-Amz-Target=KinesisAnalytics_20180523.DeleteApplicationOutput'] as const
}

export function getXAmzTargetKinesisAnalytics20180523DeleteApplicationReferenceDataSourceKey() {
  return ['#X-Amz-Target=KinesisAnalytics_20180523.DeleteApplicationReferenceDataSource'] as const
}

export function getXAmzTargetKinesisAnalytics20180523DeleteApplicationSnapshotKey() {
  return ['#X-Amz-Target=KinesisAnalytics_20180523.DeleteApplicationSnapshot'] as const
}

export function getXAmzTargetKinesisAnalytics20180523DeleteApplicationVpcConfigurationKey() {
  return ['#X-Amz-Target=KinesisAnalytics_20180523.DeleteApplicationVpcConfiguration'] as const
}

export function getXAmzTargetKinesisAnalytics20180523DescribeApplicationKey() {
  return ['#X-Amz-Target=KinesisAnalytics_20180523.DescribeApplication'] as const
}

export function getXAmzTargetKinesisAnalytics20180523DescribeApplicationSnapshotKey() {
  return ['#X-Amz-Target=KinesisAnalytics_20180523.DescribeApplicationSnapshot'] as const
}

export function getXAmzTargetKinesisAnalytics20180523DescribeApplicationVersionKey() {
  return ['#X-Amz-Target=KinesisAnalytics_20180523.DescribeApplicationVersion'] as const
}

export function getXAmzTargetKinesisAnalytics20180523DiscoverInputSchemaKey() {
  return ['#X-Amz-Target=KinesisAnalytics_20180523.DiscoverInputSchema'] as const
}

export function getXAmzTargetKinesisAnalytics20180523ListApplicationSnapshotsKey() {
  return ['#X-Amz-Target=KinesisAnalytics_20180523.ListApplicationSnapshots'] as const
}

export function getXAmzTargetKinesisAnalytics20180523ListApplicationVersionsKey() {
  return ['#X-Amz-Target=KinesisAnalytics_20180523.ListApplicationVersions'] as const
}

export function getXAmzTargetKinesisAnalytics20180523ListApplicationsKey() {
  return ['#X-Amz-Target=KinesisAnalytics_20180523.ListApplications'] as const
}

export function getXAmzTargetKinesisAnalytics20180523ListTagsForResourceKey() {
  return ['#X-Amz-Target=KinesisAnalytics_20180523.ListTagsForResource'] as const
}

export function getXAmzTargetKinesisAnalytics20180523RollbackApplicationKey() {
  return ['#X-Amz-Target=KinesisAnalytics_20180523.RollbackApplication'] as const
}

export function getXAmzTargetKinesisAnalytics20180523StartApplicationKey() {
  return ['#X-Amz-Target=KinesisAnalytics_20180523.StartApplication'] as const
}

export function getXAmzTargetKinesisAnalytics20180523StopApplicationKey() {
  return ['#X-Amz-Target=KinesisAnalytics_20180523.StopApplication'] as const
}

export function getXAmzTargetKinesisAnalytics20180523TagResourceKey() {
  return ['#X-Amz-Target=KinesisAnalytics_20180523.TagResource'] as const
}

export function getXAmzTargetKinesisAnalytics20180523UntagResourceKey() {
  return ['#X-Amz-Target=KinesisAnalytics_20180523.UntagResource'] as const
}

export function getXAmzTargetKinesisAnalytics20180523UpdateApplicationKey() {
  return ['#X-Amz-Target=KinesisAnalytics_20180523.UpdateApplication'] as const
}

export function getXAmzTargetKinesisAnalytics20180523UpdateApplicationMaintenanceConfigurationKey() {
  return [
    '#X-Amz-Target=KinesisAnalytics_20180523.UpdateApplicationMaintenanceConfiguration',
  ] as const
}

export function getPostXAmzTargetKinesisAnalytics20180523AddApplicationCloudWatchLoggingOptionKey() {
  return [
    '#X-Amz-Target=KinesisAnalytics_20180523.AddApplicationCloudWatchLoggingOption',
    '/#X-Amz-Target=KinesisAnalytics_20180523.AddApplicationCloudWatchLoggingOption',
    'POST',
  ] as const
}

export function usePostXAmzTargetKinesisAnalytics20180523AddApplicationCloudWatchLoggingOption<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.AddApplicationCloudWatchLoggingOption']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.AddApplicationCloudWatchLoggingOption']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.AddApplicationCloudWatchLoggingOption']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.AddApplicationCloudWatchLoggingOption']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetKinesisAnalytics20180523AddApplicationCloudWatchLoggingOptionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.AddApplicationCloudWatchLoggingOption']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.AddApplicationCloudWatchLoggingOption']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.AddApplicationCloudWatchLoggingOption']['post']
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
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.AddApplicationCloudWatchLoggingOption']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.AddApplicationCloudWatchLoggingOption']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=KinesisAnalytics_20180523.AddApplicationCloudWatchLoggingOption'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetKinesisAnalytics20180523AddApplicationInputKey() {
  return [
    '#X-Amz-Target=KinesisAnalytics_20180523.AddApplicationInput',
    '/#X-Amz-Target=KinesisAnalytics_20180523.AddApplicationInput',
    'POST',
  ] as const
}

export function usePostXAmzTargetKinesisAnalytics20180523AddApplicationInput<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.AddApplicationInput']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.AddApplicationInput']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.AddApplicationInput']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.AddApplicationInput']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetKinesisAnalytics20180523AddApplicationInputKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.AddApplicationInput']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.AddApplicationInput']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.AddApplicationInput']['post']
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
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.AddApplicationInput']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.AddApplicationInput']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=KinesisAnalytics_20180523.AddApplicationInput'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetKinesisAnalytics20180523AddApplicationInputProcessingConfigurationKey() {
  return [
    '#X-Amz-Target=KinesisAnalytics_20180523.AddApplicationInputProcessingConfiguration',
    '/#X-Amz-Target=KinesisAnalytics_20180523.AddApplicationInputProcessingConfiguration',
    'POST',
  ] as const
}

export function usePostXAmzTargetKinesisAnalytics20180523AddApplicationInputProcessingConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.AddApplicationInputProcessingConfiguration']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.AddApplicationInputProcessingConfiguration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.AddApplicationInputProcessingConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.AddApplicationInputProcessingConfiguration']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostXAmzTargetKinesisAnalytics20180523AddApplicationInputProcessingConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.AddApplicationInputProcessingConfiguration']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.AddApplicationInputProcessingConfiguration']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.AddApplicationInputProcessingConfiguration']['post']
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
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.AddApplicationInputProcessingConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.AddApplicationInputProcessingConfiguration']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=KinesisAnalytics_20180523.AddApplicationInputProcessingConfiguration'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetKinesisAnalytics20180523AddApplicationOutputKey() {
  return [
    '#X-Amz-Target=KinesisAnalytics_20180523.AddApplicationOutput',
    '/#X-Amz-Target=KinesisAnalytics_20180523.AddApplicationOutput',
    'POST',
  ] as const
}

export function usePostXAmzTargetKinesisAnalytics20180523AddApplicationOutput<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.AddApplicationOutput']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.AddApplicationOutput']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.AddApplicationOutput']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.AddApplicationOutput']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetKinesisAnalytics20180523AddApplicationOutputKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.AddApplicationOutput']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.AddApplicationOutput']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.AddApplicationOutput']['post']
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
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.AddApplicationOutput']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.AddApplicationOutput']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=KinesisAnalytics_20180523.AddApplicationOutput'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetKinesisAnalytics20180523AddApplicationReferenceDataSourceKey() {
  return [
    '#X-Amz-Target=KinesisAnalytics_20180523.AddApplicationReferenceDataSource',
    '/#X-Amz-Target=KinesisAnalytics_20180523.AddApplicationReferenceDataSource',
    'POST',
  ] as const
}

export function usePostXAmzTargetKinesisAnalytics20180523AddApplicationReferenceDataSource<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.AddApplicationReferenceDataSource']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.AddApplicationReferenceDataSource']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.AddApplicationReferenceDataSource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.AddApplicationReferenceDataSource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetKinesisAnalytics20180523AddApplicationReferenceDataSourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.AddApplicationReferenceDataSource']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.AddApplicationReferenceDataSource']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.AddApplicationReferenceDataSource']['post']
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
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.AddApplicationReferenceDataSource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.AddApplicationReferenceDataSource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=KinesisAnalytics_20180523.AddApplicationReferenceDataSource'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetKinesisAnalytics20180523AddApplicationVpcConfigurationKey() {
  return [
    '#X-Amz-Target=KinesisAnalytics_20180523.AddApplicationVpcConfiguration',
    '/#X-Amz-Target=KinesisAnalytics_20180523.AddApplicationVpcConfiguration',
    'POST',
  ] as const
}

export function usePostXAmzTargetKinesisAnalytics20180523AddApplicationVpcConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.AddApplicationVpcConfiguration']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.AddApplicationVpcConfiguration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.AddApplicationVpcConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.AddApplicationVpcConfiguration']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetKinesisAnalytics20180523AddApplicationVpcConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.AddApplicationVpcConfiguration']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.AddApplicationVpcConfiguration']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.AddApplicationVpcConfiguration']['post']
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
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.AddApplicationVpcConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.AddApplicationVpcConfiguration']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=KinesisAnalytics_20180523.AddApplicationVpcConfiguration'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetKinesisAnalytics20180523CreateApplicationKey() {
  return [
    '#X-Amz-Target=KinesisAnalytics_20180523.CreateApplication',
    '/#X-Amz-Target=KinesisAnalytics_20180523.CreateApplication',
    'POST',
  ] as const
}

export function usePostXAmzTargetKinesisAnalytics20180523CreateApplication<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.CreateApplication']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.CreateApplication']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.CreateApplication']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.CreateApplication']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetKinesisAnalytics20180523CreateApplicationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.CreateApplication']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.CreateApplication']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.CreateApplication']['post']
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
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.CreateApplication']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.CreateApplication']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=KinesisAnalytics_20180523.CreateApplication'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetKinesisAnalytics20180523CreateApplicationPresignedUrlKey() {
  return [
    '#X-Amz-Target=KinesisAnalytics_20180523.CreateApplicationPresignedUrl',
    '/#X-Amz-Target=KinesisAnalytics_20180523.CreateApplicationPresignedUrl',
    'POST',
  ] as const
}

export function usePostXAmzTargetKinesisAnalytics20180523CreateApplicationPresignedUrl<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.CreateApplicationPresignedUrl']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.CreateApplicationPresignedUrl']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.CreateApplicationPresignedUrl']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.CreateApplicationPresignedUrl']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetKinesisAnalytics20180523CreateApplicationPresignedUrlKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.CreateApplicationPresignedUrl']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.CreateApplicationPresignedUrl']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.CreateApplicationPresignedUrl']['post']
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
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.CreateApplicationPresignedUrl']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.CreateApplicationPresignedUrl']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=KinesisAnalytics_20180523.CreateApplicationPresignedUrl'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetKinesisAnalytics20180523CreateApplicationSnapshotKey() {
  return [
    '#X-Amz-Target=KinesisAnalytics_20180523.CreateApplicationSnapshot',
    '/#X-Amz-Target=KinesisAnalytics_20180523.CreateApplicationSnapshot',
    'POST',
  ] as const
}

export function usePostXAmzTargetKinesisAnalytics20180523CreateApplicationSnapshot<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.CreateApplicationSnapshot']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.CreateApplicationSnapshot']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.CreateApplicationSnapshot']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.CreateApplicationSnapshot']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetKinesisAnalytics20180523CreateApplicationSnapshotKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.CreateApplicationSnapshot']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.CreateApplicationSnapshot']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.CreateApplicationSnapshot']['post']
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
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.CreateApplicationSnapshot']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.CreateApplicationSnapshot']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=KinesisAnalytics_20180523.CreateApplicationSnapshot'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetKinesisAnalytics20180523DeleteApplicationKey() {
  return [
    '#X-Amz-Target=KinesisAnalytics_20180523.DeleteApplication',
    '/#X-Amz-Target=KinesisAnalytics_20180523.DeleteApplication',
    'POST',
  ] as const
}

export function usePostXAmzTargetKinesisAnalytics20180523DeleteApplication<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.DeleteApplication']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.DeleteApplication']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.DeleteApplication']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.DeleteApplication']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetKinesisAnalytics20180523DeleteApplicationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.DeleteApplication']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.DeleteApplication']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.DeleteApplication']['post']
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
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.DeleteApplication']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.DeleteApplication']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=KinesisAnalytics_20180523.DeleteApplication'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetKinesisAnalytics20180523DeleteApplicationCloudWatchLoggingOptionKey() {
  return [
    '#X-Amz-Target=KinesisAnalytics_20180523.DeleteApplicationCloudWatchLoggingOption',
    '/#X-Amz-Target=KinesisAnalytics_20180523.DeleteApplicationCloudWatchLoggingOption',
    'POST',
  ] as const
}

export function usePostXAmzTargetKinesisAnalytics20180523DeleteApplicationCloudWatchLoggingOption<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.DeleteApplicationCloudWatchLoggingOption']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.DeleteApplicationCloudWatchLoggingOption']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.DeleteApplicationCloudWatchLoggingOption']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.DeleteApplicationCloudWatchLoggingOption']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostXAmzTargetKinesisAnalytics20180523DeleteApplicationCloudWatchLoggingOptionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.DeleteApplicationCloudWatchLoggingOption']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.DeleteApplicationCloudWatchLoggingOption']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.DeleteApplicationCloudWatchLoggingOption']['post']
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
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.DeleteApplicationCloudWatchLoggingOption']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.DeleteApplicationCloudWatchLoggingOption']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=KinesisAnalytics_20180523.DeleteApplicationCloudWatchLoggingOption'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetKinesisAnalytics20180523DeleteApplicationInputProcessingConfigurationKey() {
  return [
    '#X-Amz-Target=KinesisAnalytics_20180523.DeleteApplicationInputProcessingConfiguration',
    '/#X-Amz-Target=KinesisAnalytics_20180523.DeleteApplicationInputProcessingConfiguration',
    'POST',
  ] as const
}

export function usePostXAmzTargetKinesisAnalytics20180523DeleteApplicationInputProcessingConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.DeleteApplicationInputProcessingConfiguration']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.DeleteApplicationInputProcessingConfiguration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.DeleteApplicationInputProcessingConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.DeleteApplicationInputProcessingConfiguration']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostXAmzTargetKinesisAnalytics20180523DeleteApplicationInputProcessingConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.DeleteApplicationInputProcessingConfiguration']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.DeleteApplicationInputProcessingConfiguration']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.DeleteApplicationInputProcessingConfiguration']['post']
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
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.DeleteApplicationInputProcessingConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.DeleteApplicationInputProcessingConfiguration']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=KinesisAnalytics_20180523.DeleteApplicationInputProcessingConfiguration'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetKinesisAnalytics20180523DeleteApplicationOutputKey() {
  return [
    '#X-Amz-Target=KinesisAnalytics_20180523.DeleteApplicationOutput',
    '/#X-Amz-Target=KinesisAnalytics_20180523.DeleteApplicationOutput',
    'POST',
  ] as const
}

export function usePostXAmzTargetKinesisAnalytics20180523DeleteApplicationOutput<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.DeleteApplicationOutput']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.DeleteApplicationOutput']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.DeleteApplicationOutput']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.DeleteApplicationOutput']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetKinesisAnalytics20180523DeleteApplicationOutputKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.DeleteApplicationOutput']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.DeleteApplicationOutput']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.DeleteApplicationOutput']['post']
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
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.DeleteApplicationOutput']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.DeleteApplicationOutput']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=KinesisAnalytics_20180523.DeleteApplicationOutput'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetKinesisAnalytics20180523DeleteApplicationReferenceDataSourceKey() {
  return [
    '#X-Amz-Target=KinesisAnalytics_20180523.DeleteApplicationReferenceDataSource',
    '/#X-Amz-Target=KinesisAnalytics_20180523.DeleteApplicationReferenceDataSource',
    'POST',
  ] as const
}

export function usePostXAmzTargetKinesisAnalytics20180523DeleteApplicationReferenceDataSource<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.DeleteApplicationReferenceDataSource']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.DeleteApplicationReferenceDataSource']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.DeleteApplicationReferenceDataSource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.DeleteApplicationReferenceDataSource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetKinesisAnalytics20180523DeleteApplicationReferenceDataSourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.DeleteApplicationReferenceDataSource']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.DeleteApplicationReferenceDataSource']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.DeleteApplicationReferenceDataSource']['post']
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
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.DeleteApplicationReferenceDataSource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.DeleteApplicationReferenceDataSource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=KinesisAnalytics_20180523.DeleteApplicationReferenceDataSource'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetKinesisAnalytics20180523DeleteApplicationSnapshotKey() {
  return [
    '#X-Amz-Target=KinesisAnalytics_20180523.DeleteApplicationSnapshot',
    '/#X-Amz-Target=KinesisAnalytics_20180523.DeleteApplicationSnapshot',
    'POST',
  ] as const
}

export function usePostXAmzTargetKinesisAnalytics20180523DeleteApplicationSnapshot<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.DeleteApplicationSnapshot']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.DeleteApplicationSnapshot']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.DeleteApplicationSnapshot']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.DeleteApplicationSnapshot']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetKinesisAnalytics20180523DeleteApplicationSnapshotKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.DeleteApplicationSnapshot']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.DeleteApplicationSnapshot']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.DeleteApplicationSnapshot']['post']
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
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.DeleteApplicationSnapshot']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.DeleteApplicationSnapshot']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=KinesisAnalytics_20180523.DeleteApplicationSnapshot'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetKinesisAnalytics20180523DeleteApplicationVpcConfigurationKey() {
  return [
    '#X-Amz-Target=KinesisAnalytics_20180523.DeleteApplicationVpcConfiguration',
    '/#X-Amz-Target=KinesisAnalytics_20180523.DeleteApplicationVpcConfiguration',
    'POST',
  ] as const
}

export function usePostXAmzTargetKinesisAnalytics20180523DeleteApplicationVpcConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.DeleteApplicationVpcConfiguration']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.DeleteApplicationVpcConfiguration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.DeleteApplicationVpcConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.DeleteApplicationVpcConfiguration']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetKinesisAnalytics20180523DeleteApplicationVpcConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.DeleteApplicationVpcConfiguration']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.DeleteApplicationVpcConfiguration']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.DeleteApplicationVpcConfiguration']['post']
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
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.DeleteApplicationVpcConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.DeleteApplicationVpcConfiguration']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=KinesisAnalytics_20180523.DeleteApplicationVpcConfiguration'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetKinesisAnalytics20180523DescribeApplicationKey() {
  return [
    '#X-Amz-Target=KinesisAnalytics_20180523.DescribeApplication',
    '/#X-Amz-Target=KinesisAnalytics_20180523.DescribeApplication',
    'POST',
  ] as const
}

export function usePostXAmzTargetKinesisAnalytics20180523DescribeApplication<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.DescribeApplication']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.DescribeApplication']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.DescribeApplication']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.DescribeApplication']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetKinesisAnalytics20180523DescribeApplicationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.DescribeApplication']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.DescribeApplication']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.DescribeApplication']['post']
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
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.DescribeApplication']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.DescribeApplication']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=KinesisAnalytics_20180523.DescribeApplication'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetKinesisAnalytics20180523DescribeApplicationSnapshotKey() {
  return [
    '#X-Amz-Target=KinesisAnalytics_20180523.DescribeApplicationSnapshot',
    '/#X-Amz-Target=KinesisAnalytics_20180523.DescribeApplicationSnapshot',
    'POST',
  ] as const
}

export function usePostXAmzTargetKinesisAnalytics20180523DescribeApplicationSnapshot<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.DescribeApplicationSnapshot']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.DescribeApplicationSnapshot']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.DescribeApplicationSnapshot']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.DescribeApplicationSnapshot']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetKinesisAnalytics20180523DescribeApplicationSnapshotKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.DescribeApplicationSnapshot']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.DescribeApplicationSnapshot']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.DescribeApplicationSnapshot']['post']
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
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.DescribeApplicationSnapshot']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.DescribeApplicationSnapshot']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=KinesisAnalytics_20180523.DescribeApplicationSnapshot'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetKinesisAnalytics20180523DescribeApplicationVersionKey() {
  return [
    '#X-Amz-Target=KinesisAnalytics_20180523.DescribeApplicationVersion',
    '/#X-Amz-Target=KinesisAnalytics_20180523.DescribeApplicationVersion',
    'POST',
  ] as const
}

export function usePostXAmzTargetKinesisAnalytics20180523DescribeApplicationVersion<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.DescribeApplicationVersion']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.DescribeApplicationVersion']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.DescribeApplicationVersion']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.DescribeApplicationVersion']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetKinesisAnalytics20180523DescribeApplicationVersionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.DescribeApplicationVersion']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.DescribeApplicationVersion']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.DescribeApplicationVersion']['post']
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
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.DescribeApplicationVersion']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.DescribeApplicationVersion']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=KinesisAnalytics_20180523.DescribeApplicationVersion'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetKinesisAnalytics20180523DiscoverInputSchemaKey() {
  return [
    '#X-Amz-Target=KinesisAnalytics_20180523.DiscoverInputSchema',
    '/#X-Amz-Target=KinesisAnalytics_20180523.DiscoverInputSchema',
    'POST',
  ] as const
}

export function usePostXAmzTargetKinesisAnalytics20180523DiscoverInputSchema<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.DiscoverInputSchema']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.DiscoverInputSchema']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.DiscoverInputSchema']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.DiscoverInputSchema']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetKinesisAnalytics20180523DiscoverInputSchemaKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.DiscoverInputSchema']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.DiscoverInputSchema']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.DiscoverInputSchema']['post']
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
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.DiscoverInputSchema']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.DiscoverInputSchema']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=KinesisAnalytics_20180523.DiscoverInputSchema'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetKinesisAnalytics20180523ListApplicationSnapshotsKey() {
  return [
    '#X-Amz-Target=KinesisAnalytics_20180523.ListApplicationSnapshots',
    '/#X-Amz-Target=KinesisAnalytics_20180523.ListApplicationSnapshots',
    'POST',
  ] as const
}

export function usePostXAmzTargetKinesisAnalytics20180523ListApplicationSnapshots<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.ListApplicationSnapshots']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.ListApplicationSnapshots']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.ListApplicationSnapshots']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.ListApplicationSnapshots']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetKinesisAnalytics20180523ListApplicationSnapshotsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.ListApplicationSnapshots']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.ListApplicationSnapshots']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.ListApplicationSnapshots']['post']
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
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.ListApplicationSnapshots']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.ListApplicationSnapshots']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=KinesisAnalytics_20180523.ListApplicationSnapshots'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetKinesisAnalytics20180523ListApplicationVersionsKey() {
  return [
    '#X-Amz-Target=KinesisAnalytics_20180523.ListApplicationVersions',
    '/#X-Amz-Target=KinesisAnalytics_20180523.ListApplicationVersions',
    'POST',
  ] as const
}

export function usePostXAmzTargetKinesisAnalytics20180523ListApplicationVersions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.ListApplicationVersions']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.ListApplicationVersions']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.ListApplicationVersions']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.ListApplicationVersions']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetKinesisAnalytics20180523ListApplicationVersionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.ListApplicationVersions']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.ListApplicationVersions']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.ListApplicationVersions']['post']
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
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.ListApplicationVersions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.ListApplicationVersions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=KinesisAnalytics_20180523.ListApplicationVersions'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetKinesisAnalytics20180523ListApplicationsKey() {
  return [
    '#X-Amz-Target=KinesisAnalytics_20180523.ListApplications',
    '/#X-Amz-Target=KinesisAnalytics_20180523.ListApplications',
    'POST',
  ] as const
}

export function usePostXAmzTargetKinesisAnalytics20180523ListApplications<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.ListApplications']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.ListApplications']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.ListApplications']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.ListApplications']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetKinesisAnalytics20180523ListApplicationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.ListApplications']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.ListApplications']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.ListApplications']['post']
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
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.ListApplications']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.ListApplications']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=KinesisAnalytics_20180523.ListApplications'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetKinesisAnalytics20180523ListTagsForResourceKey() {
  return [
    '#X-Amz-Target=KinesisAnalytics_20180523.ListTagsForResource',
    '/#X-Amz-Target=KinesisAnalytics_20180523.ListTagsForResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetKinesisAnalytics20180523ListTagsForResource<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.ListTagsForResource']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.ListTagsForResource']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.ListTagsForResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.ListTagsForResource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetKinesisAnalytics20180523ListTagsForResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.ListTagsForResource']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.ListTagsForResource']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.ListTagsForResource']['post']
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
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.ListTagsForResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.ListTagsForResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=KinesisAnalytics_20180523.ListTagsForResource'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetKinesisAnalytics20180523RollbackApplicationKey() {
  return [
    '#X-Amz-Target=KinesisAnalytics_20180523.RollbackApplication',
    '/#X-Amz-Target=KinesisAnalytics_20180523.RollbackApplication',
    'POST',
  ] as const
}

export function usePostXAmzTargetKinesisAnalytics20180523RollbackApplication<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.RollbackApplication']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.RollbackApplication']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.RollbackApplication']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.RollbackApplication']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetKinesisAnalytics20180523RollbackApplicationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.RollbackApplication']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.RollbackApplication']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.RollbackApplication']['post']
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
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.RollbackApplication']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.RollbackApplication']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=KinesisAnalytics_20180523.RollbackApplication'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetKinesisAnalytics20180523StartApplicationKey() {
  return [
    '#X-Amz-Target=KinesisAnalytics_20180523.StartApplication',
    '/#X-Amz-Target=KinesisAnalytics_20180523.StartApplication',
    'POST',
  ] as const
}

export function usePostXAmzTargetKinesisAnalytics20180523StartApplication<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.StartApplication']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.StartApplication']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.StartApplication']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.StartApplication']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetKinesisAnalytics20180523StartApplicationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.StartApplication']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.StartApplication']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.StartApplication']['post']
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
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.StartApplication']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.StartApplication']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=KinesisAnalytics_20180523.StartApplication'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetKinesisAnalytics20180523StopApplicationKey() {
  return [
    '#X-Amz-Target=KinesisAnalytics_20180523.StopApplication',
    '/#X-Amz-Target=KinesisAnalytics_20180523.StopApplication',
    'POST',
  ] as const
}

export function usePostXAmzTargetKinesisAnalytics20180523StopApplication<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.StopApplication']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.StopApplication']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.StopApplication']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.StopApplication']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetKinesisAnalytics20180523StopApplicationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.StopApplication']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.StopApplication']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.StopApplication']['post']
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
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.StopApplication']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.StopApplication']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=KinesisAnalytics_20180523.StopApplication'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetKinesisAnalytics20180523TagResourceKey() {
  return [
    '#X-Amz-Target=KinesisAnalytics_20180523.TagResource',
    '/#X-Amz-Target=KinesisAnalytics_20180523.TagResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetKinesisAnalytics20180523TagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.TagResource']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.TagResource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.TagResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.TagResource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetKinesisAnalytics20180523TagResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.TagResource']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.TagResource']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.TagResource']['post']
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
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.TagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.TagResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=KinesisAnalytics_20180523.TagResource'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetKinesisAnalytics20180523UntagResourceKey() {
  return [
    '#X-Amz-Target=KinesisAnalytics_20180523.UntagResource',
    '/#X-Amz-Target=KinesisAnalytics_20180523.UntagResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetKinesisAnalytics20180523UntagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.UntagResource']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.UntagResource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.UntagResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.UntagResource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetKinesisAnalytics20180523UntagResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.UntagResource']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.UntagResource']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.UntagResource']['post']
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
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.UntagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.UntagResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=KinesisAnalytics_20180523.UntagResource'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetKinesisAnalytics20180523UpdateApplicationKey() {
  return [
    '#X-Amz-Target=KinesisAnalytics_20180523.UpdateApplication',
    '/#X-Amz-Target=KinesisAnalytics_20180523.UpdateApplication',
    'POST',
  ] as const
}

export function usePostXAmzTargetKinesisAnalytics20180523UpdateApplication<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.UpdateApplication']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.UpdateApplication']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.UpdateApplication']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.UpdateApplication']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetKinesisAnalytics20180523UpdateApplicationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.UpdateApplication']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.UpdateApplication']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.UpdateApplication']['post']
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
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.UpdateApplication']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.UpdateApplication']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=KinesisAnalytics_20180523.UpdateApplication'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetKinesisAnalytics20180523UpdateApplicationMaintenanceConfigurationKey() {
  return [
    '#X-Amz-Target=KinesisAnalytics_20180523.UpdateApplicationMaintenanceConfiguration',
    '/#X-Amz-Target=KinesisAnalytics_20180523.UpdateApplicationMaintenanceConfiguration',
    'POST',
  ] as const
}

export function usePostXAmzTargetKinesisAnalytics20180523UpdateApplicationMaintenanceConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.UpdateApplicationMaintenanceConfiguration']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.UpdateApplicationMaintenanceConfiguration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.UpdateApplicationMaintenanceConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.UpdateApplicationMaintenanceConfiguration']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostXAmzTargetKinesisAnalytics20180523UpdateApplicationMaintenanceConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.UpdateApplicationMaintenanceConfiguration']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.UpdateApplicationMaintenanceConfiguration']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.UpdateApplicationMaintenanceConfiguration']['post']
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
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.UpdateApplicationMaintenanceConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20180523.UpdateApplicationMaintenanceConfiguration']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=KinesisAnalytics_20180523.UpdateApplicationMaintenanceConfiguration'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
