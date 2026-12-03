import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getXAmzTargetKinesisAnalytics20150814AddApplicationCloudWatchLoggingOptionKey() {
  return ['#X-Amz-Target=KinesisAnalytics_20150814.AddApplicationCloudWatchLoggingOption'] as const
}

export function getXAmzTargetKinesisAnalytics20150814AddApplicationInputKey() {
  return ['#X-Amz-Target=KinesisAnalytics_20150814.AddApplicationInput'] as const
}

export function getXAmzTargetKinesisAnalytics20150814AddApplicationInputProcessingConfigurationKey() {
  return [
    '#X-Amz-Target=KinesisAnalytics_20150814.AddApplicationInputProcessingConfiguration',
  ] as const
}

export function getXAmzTargetKinesisAnalytics20150814AddApplicationOutputKey() {
  return ['#X-Amz-Target=KinesisAnalytics_20150814.AddApplicationOutput'] as const
}

export function getXAmzTargetKinesisAnalytics20150814AddApplicationReferenceDataSourceKey() {
  return ['#X-Amz-Target=KinesisAnalytics_20150814.AddApplicationReferenceDataSource'] as const
}

export function getXAmzTargetKinesisAnalytics20150814CreateApplicationKey() {
  return ['#X-Amz-Target=KinesisAnalytics_20150814.CreateApplication'] as const
}

export function getXAmzTargetKinesisAnalytics20150814DeleteApplicationKey() {
  return ['#X-Amz-Target=KinesisAnalytics_20150814.DeleteApplication'] as const
}

export function getXAmzTargetKinesisAnalytics20150814DeleteApplicationCloudWatchLoggingOptionKey() {
  return [
    '#X-Amz-Target=KinesisAnalytics_20150814.DeleteApplicationCloudWatchLoggingOption',
  ] as const
}

export function getXAmzTargetKinesisAnalytics20150814DeleteApplicationInputProcessingConfigurationKey() {
  return [
    '#X-Amz-Target=KinesisAnalytics_20150814.DeleteApplicationInputProcessingConfiguration',
  ] as const
}

export function getXAmzTargetKinesisAnalytics20150814DeleteApplicationOutputKey() {
  return ['#X-Amz-Target=KinesisAnalytics_20150814.DeleteApplicationOutput'] as const
}

export function getXAmzTargetKinesisAnalytics20150814DeleteApplicationReferenceDataSourceKey() {
  return ['#X-Amz-Target=KinesisAnalytics_20150814.DeleteApplicationReferenceDataSource'] as const
}

export function getXAmzTargetKinesisAnalytics20150814DescribeApplicationKey() {
  return ['#X-Amz-Target=KinesisAnalytics_20150814.DescribeApplication'] as const
}

export function getXAmzTargetKinesisAnalytics20150814DiscoverInputSchemaKey() {
  return ['#X-Amz-Target=KinesisAnalytics_20150814.DiscoverInputSchema'] as const
}

export function getXAmzTargetKinesisAnalytics20150814ListApplicationsKey() {
  return ['#X-Amz-Target=KinesisAnalytics_20150814.ListApplications'] as const
}

export function getXAmzTargetKinesisAnalytics20150814ListTagsForResourceKey() {
  return ['#X-Amz-Target=KinesisAnalytics_20150814.ListTagsForResource'] as const
}

export function getXAmzTargetKinesisAnalytics20150814StartApplicationKey() {
  return ['#X-Amz-Target=KinesisAnalytics_20150814.StartApplication'] as const
}

export function getXAmzTargetKinesisAnalytics20150814StopApplicationKey() {
  return ['#X-Amz-Target=KinesisAnalytics_20150814.StopApplication'] as const
}

export function getXAmzTargetKinesisAnalytics20150814TagResourceKey() {
  return ['#X-Amz-Target=KinesisAnalytics_20150814.TagResource'] as const
}

export function getXAmzTargetKinesisAnalytics20150814UntagResourceKey() {
  return ['#X-Amz-Target=KinesisAnalytics_20150814.UntagResource'] as const
}

export function getXAmzTargetKinesisAnalytics20150814UpdateApplicationKey() {
  return ['#X-Amz-Target=KinesisAnalytics_20150814.UpdateApplication'] as const
}

export function getPostXAmzTargetKinesisAnalytics20150814AddApplicationCloudWatchLoggingOptionKey() {
  return [
    '#X-Amz-Target=KinesisAnalytics_20150814.AddApplicationCloudWatchLoggingOption',
    '/#X-Amz-Target=KinesisAnalytics_20150814.AddApplicationCloudWatchLoggingOption',
    'POST',
  ] as const
}

export function usePostXAmzTargetKinesisAnalytics20150814AddApplicationCloudWatchLoggingOption<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.AddApplicationCloudWatchLoggingOption']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.AddApplicationCloudWatchLoggingOption']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.AddApplicationCloudWatchLoggingOption']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.AddApplicationCloudWatchLoggingOption']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetKinesisAnalytics20150814AddApplicationCloudWatchLoggingOptionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.AddApplicationCloudWatchLoggingOption']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.AddApplicationCloudWatchLoggingOption']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.AddApplicationCloudWatchLoggingOption']['post']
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
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.AddApplicationCloudWatchLoggingOption']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.AddApplicationCloudWatchLoggingOption']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=KinesisAnalytics_20150814.AddApplicationCloudWatchLoggingOption'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetKinesisAnalytics20150814AddApplicationInputKey() {
  return [
    '#X-Amz-Target=KinesisAnalytics_20150814.AddApplicationInput',
    '/#X-Amz-Target=KinesisAnalytics_20150814.AddApplicationInput',
    'POST',
  ] as const
}

export function usePostXAmzTargetKinesisAnalytics20150814AddApplicationInput<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.AddApplicationInput']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.AddApplicationInput']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.AddApplicationInput']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.AddApplicationInput']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetKinesisAnalytics20150814AddApplicationInputKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.AddApplicationInput']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.AddApplicationInput']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.AddApplicationInput']['post']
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
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.AddApplicationInput']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.AddApplicationInput']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=KinesisAnalytics_20150814.AddApplicationInput'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetKinesisAnalytics20150814AddApplicationInputProcessingConfigurationKey() {
  return [
    '#X-Amz-Target=KinesisAnalytics_20150814.AddApplicationInputProcessingConfiguration',
    '/#X-Amz-Target=KinesisAnalytics_20150814.AddApplicationInputProcessingConfiguration',
    'POST',
  ] as const
}

export function usePostXAmzTargetKinesisAnalytics20150814AddApplicationInputProcessingConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.AddApplicationInputProcessingConfiguration']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.AddApplicationInputProcessingConfiguration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.AddApplicationInputProcessingConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.AddApplicationInputProcessingConfiguration']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostXAmzTargetKinesisAnalytics20150814AddApplicationInputProcessingConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.AddApplicationInputProcessingConfiguration']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.AddApplicationInputProcessingConfiguration']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.AddApplicationInputProcessingConfiguration']['post']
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
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.AddApplicationInputProcessingConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.AddApplicationInputProcessingConfiguration']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=KinesisAnalytics_20150814.AddApplicationInputProcessingConfiguration'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetKinesisAnalytics20150814AddApplicationOutputKey() {
  return [
    '#X-Amz-Target=KinesisAnalytics_20150814.AddApplicationOutput',
    '/#X-Amz-Target=KinesisAnalytics_20150814.AddApplicationOutput',
    'POST',
  ] as const
}

export function usePostXAmzTargetKinesisAnalytics20150814AddApplicationOutput<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.AddApplicationOutput']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.AddApplicationOutput']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.AddApplicationOutput']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.AddApplicationOutput']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetKinesisAnalytics20150814AddApplicationOutputKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.AddApplicationOutput']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.AddApplicationOutput']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.AddApplicationOutput']['post']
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
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.AddApplicationOutput']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.AddApplicationOutput']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=KinesisAnalytics_20150814.AddApplicationOutput'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetKinesisAnalytics20150814AddApplicationReferenceDataSourceKey() {
  return [
    '#X-Amz-Target=KinesisAnalytics_20150814.AddApplicationReferenceDataSource',
    '/#X-Amz-Target=KinesisAnalytics_20150814.AddApplicationReferenceDataSource',
    'POST',
  ] as const
}

export function usePostXAmzTargetKinesisAnalytics20150814AddApplicationReferenceDataSource<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.AddApplicationReferenceDataSource']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.AddApplicationReferenceDataSource']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.AddApplicationReferenceDataSource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.AddApplicationReferenceDataSource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetKinesisAnalytics20150814AddApplicationReferenceDataSourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.AddApplicationReferenceDataSource']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.AddApplicationReferenceDataSource']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.AddApplicationReferenceDataSource']['post']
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
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.AddApplicationReferenceDataSource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.AddApplicationReferenceDataSource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=KinesisAnalytics_20150814.AddApplicationReferenceDataSource'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetKinesisAnalytics20150814CreateApplicationKey() {
  return [
    '#X-Amz-Target=KinesisAnalytics_20150814.CreateApplication',
    '/#X-Amz-Target=KinesisAnalytics_20150814.CreateApplication',
    'POST',
  ] as const
}

export function usePostXAmzTargetKinesisAnalytics20150814CreateApplication<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.CreateApplication']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.CreateApplication']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.CreateApplication']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.CreateApplication']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetKinesisAnalytics20150814CreateApplicationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.CreateApplication']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.CreateApplication']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.CreateApplication']['post']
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
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.CreateApplication']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.CreateApplication']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=KinesisAnalytics_20150814.CreateApplication'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetKinesisAnalytics20150814DeleteApplicationKey() {
  return [
    '#X-Amz-Target=KinesisAnalytics_20150814.DeleteApplication',
    '/#X-Amz-Target=KinesisAnalytics_20150814.DeleteApplication',
    'POST',
  ] as const
}

export function usePostXAmzTargetKinesisAnalytics20150814DeleteApplication<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.DeleteApplication']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.DeleteApplication']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.DeleteApplication']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.DeleteApplication']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetKinesisAnalytics20150814DeleteApplicationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.DeleteApplication']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.DeleteApplication']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.DeleteApplication']['post']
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
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.DeleteApplication']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.DeleteApplication']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=KinesisAnalytics_20150814.DeleteApplication'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetKinesisAnalytics20150814DeleteApplicationCloudWatchLoggingOptionKey() {
  return [
    '#X-Amz-Target=KinesisAnalytics_20150814.DeleteApplicationCloudWatchLoggingOption',
    '/#X-Amz-Target=KinesisAnalytics_20150814.DeleteApplicationCloudWatchLoggingOption',
    'POST',
  ] as const
}

export function usePostXAmzTargetKinesisAnalytics20150814DeleteApplicationCloudWatchLoggingOption<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.DeleteApplicationCloudWatchLoggingOption']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.DeleteApplicationCloudWatchLoggingOption']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.DeleteApplicationCloudWatchLoggingOption']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.DeleteApplicationCloudWatchLoggingOption']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostXAmzTargetKinesisAnalytics20150814DeleteApplicationCloudWatchLoggingOptionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.DeleteApplicationCloudWatchLoggingOption']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.DeleteApplicationCloudWatchLoggingOption']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.DeleteApplicationCloudWatchLoggingOption']['post']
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
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.DeleteApplicationCloudWatchLoggingOption']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.DeleteApplicationCloudWatchLoggingOption']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=KinesisAnalytics_20150814.DeleteApplicationCloudWatchLoggingOption'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetKinesisAnalytics20150814DeleteApplicationInputProcessingConfigurationKey() {
  return [
    '#X-Amz-Target=KinesisAnalytics_20150814.DeleteApplicationInputProcessingConfiguration',
    '/#X-Amz-Target=KinesisAnalytics_20150814.DeleteApplicationInputProcessingConfiguration',
    'POST',
  ] as const
}

export function usePostXAmzTargetKinesisAnalytics20150814DeleteApplicationInputProcessingConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.DeleteApplicationInputProcessingConfiguration']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.DeleteApplicationInputProcessingConfiguration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.DeleteApplicationInputProcessingConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.DeleteApplicationInputProcessingConfiguration']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostXAmzTargetKinesisAnalytics20150814DeleteApplicationInputProcessingConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.DeleteApplicationInputProcessingConfiguration']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.DeleteApplicationInputProcessingConfiguration']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.DeleteApplicationInputProcessingConfiguration']['post']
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
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.DeleteApplicationInputProcessingConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.DeleteApplicationInputProcessingConfiguration']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=KinesisAnalytics_20150814.DeleteApplicationInputProcessingConfiguration'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetKinesisAnalytics20150814DeleteApplicationOutputKey() {
  return [
    '#X-Amz-Target=KinesisAnalytics_20150814.DeleteApplicationOutput',
    '/#X-Amz-Target=KinesisAnalytics_20150814.DeleteApplicationOutput',
    'POST',
  ] as const
}

export function usePostXAmzTargetKinesisAnalytics20150814DeleteApplicationOutput<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.DeleteApplicationOutput']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.DeleteApplicationOutput']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.DeleteApplicationOutput']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.DeleteApplicationOutput']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetKinesisAnalytics20150814DeleteApplicationOutputKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.DeleteApplicationOutput']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.DeleteApplicationOutput']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.DeleteApplicationOutput']['post']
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
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.DeleteApplicationOutput']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.DeleteApplicationOutput']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=KinesisAnalytics_20150814.DeleteApplicationOutput'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetKinesisAnalytics20150814DeleteApplicationReferenceDataSourceKey() {
  return [
    '#X-Amz-Target=KinesisAnalytics_20150814.DeleteApplicationReferenceDataSource',
    '/#X-Amz-Target=KinesisAnalytics_20150814.DeleteApplicationReferenceDataSource',
    'POST',
  ] as const
}

export function usePostXAmzTargetKinesisAnalytics20150814DeleteApplicationReferenceDataSource<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.DeleteApplicationReferenceDataSource']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.DeleteApplicationReferenceDataSource']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.DeleteApplicationReferenceDataSource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.DeleteApplicationReferenceDataSource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetKinesisAnalytics20150814DeleteApplicationReferenceDataSourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.DeleteApplicationReferenceDataSource']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.DeleteApplicationReferenceDataSource']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.DeleteApplicationReferenceDataSource']['post']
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
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.DeleteApplicationReferenceDataSource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.DeleteApplicationReferenceDataSource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=KinesisAnalytics_20150814.DeleteApplicationReferenceDataSource'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetKinesisAnalytics20150814DescribeApplicationKey() {
  return [
    '#X-Amz-Target=KinesisAnalytics_20150814.DescribeApplication',
    '/#X-Amz-Target=KinesisAnalytics_20150814.DescribeApplication',
    'POST',
  ] as const
}

export function usePostXAmzTargetKinesisAnalytics20150814DescribeApplication<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.DescribeApplication']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.DescribeApplication']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.DescribeApplication']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.DescribeApplication']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetKinesisAnalytics20150814DescribeApplicationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.DescribeApplication']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.DescribeApplication']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.DescribeApplication']['post']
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
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.DescribeApplication']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.DescribeApplication']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=KinesisAnalytics_20150814.DescribeApplication'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetKinesisAnalytics20150814DiscoverInputSchemaKey() {
  return [
    '#X-Amz-Target=KinesisAnalytics_20150814.DiscoverInputSchema',
    '/#X-Amz-Target=KinesisAnalytics_20150814.DiscoverInputSchema',
    'POST',
  ] as const
}

export function usePostXAmzTargetKinesisAnalytics20150814DiscoverInputSchema<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.DiscoverInputSchema']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.DiscoverInputSchema']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.DiscoverInputSchema']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.DiscoverInputSchema']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetKinesisAnalytics20150814DiscoverInputSchemaKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.DiscoverInputSchema']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.DiscoverInputSchema']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.DiscoverInputSchema']['post']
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
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.DiscoverInputSchema']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.DiscoverInputSchema']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=KinesisAnalytics_20150814.DiscoverInputSchema'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetKinesisAnalytics20150814ListApplicationsKey() {
  return [
    '#X-Amz-Target=KinesisAnalytics_20150814.ListApplications',
    '/#X-Amz-Target=KinesisAnalytics_20150814.ListApplications',
    'POST',
  ] as const
}

export function usePostXAmzTargetKinesisAnalytics20150814ListApplications<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.ListApplications']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.ListApplications']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.ListApplications']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.ListApplications']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetKinesisAnalytics20150814ListApplicationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.ListApplications']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.ListApplications']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.ListApplications']['post']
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
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.ListApplications']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.ListApplications']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=KinesisAnalytics_20150814.ListApplications'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetKinesisAnalytics20150814ListTagsForResourceKey() {
  return [
    '#X-Amz-Target=KinesisAnalytics_20150814.ListTagsForResource',
    '/#X-Amz-Target=KinesisAnalytics_20150814.ListTagsForResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetKinesisAnalytics20150814ListTagsForResource<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.ListTagsForResource']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.ListTagsForResource']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.ListTagsForResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.ListTagsForResource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetKinesisAnalytics20150814ListTagsForResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.ListTagsForResource']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.ListTagsForResource']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.ListTagsForResource']['post']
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
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.ListTagsForResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.ListTagsForResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=KinesisAnalytics_20150814.ListTagsForResource'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetKinesisAnalytics20150814StartApplicationKey() {
  return [
    '#X-Amz-Target=KinesisAnalytics_20150814.StartApplication',
    '/#X-Amz-Target=KinesisAnalytics_20150814.StartApplication',
    'POST',
  ] as const
}

export function usePostXAmzTargetKinesisAnalytics20150814StartApplication<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.StartApplication']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.StartApplication']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.StartApplication']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.StartApplication']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetKinesisAnalytics20150814StartApplicationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.StartApplication']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.StartApplication']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.StartApplication']['post']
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
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.StartApplication']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.StartApplication']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=KinesisAnalytics_20150814.StartApplication'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetKinesisAnalytics20150814StopApplicationKey() {
  return [
    '#X-Amz-Target=KinesisAnalytics_20150814.StopApplication',
    '/#X-Amz-Target=KinesisAnalytics_20150814.StopApplication',
    'POST',
  ] as const
}

export function usePostXAmzTargetKinesisAnalytics20150814StopApplication<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.StopApplication']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.StopApplication']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.StopApplication']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.StopApplication']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetKinesisAnalytics20150814StopApplicationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.StopApplication']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.StopApplication']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.StopApplication']['post']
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
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.StopApplication']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.StopApplication']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=KinesisAnalytics_20150814.StopApplication'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetKinesisAnalytics20150814TagResourceKey() {
  return [
    '#X-Amz-Target=KinesisAnalytics_20150814.TagResource',
    '/#X-Amz-Target=KinesisAnalytics_20150814.TagResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetKinesisAnalytics20150814TagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.TagResource']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.TagResource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.TagResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.TagResource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetKinesisAnalytics20150814TagResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.TagResource']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.TagResource']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.TagResource']['post']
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
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.TagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.TagResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=KinesisAnalytics_20150814.TagResource'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetKinesisAnalytics20150814UntagResourceKey() {
  return [
    '#X-Amz-Target=KinesisAnalytics_20150814.UntagResource',
    '/#X-Amz-Target=KinesisAnalytics_20150814.UntagResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetKinesisAnalytics20150814UntagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.UntagResource']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.UntagResource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.UntagResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.UntagResource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetKinesisAnalytics20150814UntagResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.UntagResource']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.UntagResource']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.UntagResource']['post']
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
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.UntagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.UntagResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=KinesisAnalytics_20150814.UntagResource'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetKinesisAnalytics20150814UpdateApplicationKey() {
  return [
    '#X-Amz-Target=KinesisAnalytics_20150814.UpdateApplication',
    '/#X-Amz-Target=KinesisAnalytics_20150814.UpdateApplication',
    'POST',
  ] as const
}

export function usePostXAmzTargetKinesisAnalytics20150814UpdateApplication<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.UpdateApplication']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.UpdateApplication']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.UpdateApplication']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.UpdateApplication']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetKinesisAnalytics20150814UpdateApplicationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.UpdateApplication']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.UpdateApplication']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.UpdateApplication']['post']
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
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.UpdateApplication']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.UpdateApplication']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=KinesisAnalytics_20150814.UpdateApplication'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
