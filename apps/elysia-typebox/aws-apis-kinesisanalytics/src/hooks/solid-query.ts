import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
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

export function getPostXAmzTargetKinesisAnalytics20150814AddApplicationCloudWatchLoggingOptionMutationKey() {
  return [
    '#X-Amz-Target=KinesisAnalytics_20150814.AddApplicationCloudWatchLoggingOption',
    '/#X-Amz-Target=KinesisAnalytics_20150814.AddApplicationCloudWatchLoggingOption',
    'POST',
  ] as const
}

export function getPostXAmzTargetKinesisAnalytics20150814AddApplicationCloudWatchLoggingOptionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.AddApplicationCloudWatchLoggingOption']['post']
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
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.AddApplicationCloudWatchLoggingOption']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.AddApplicationCloudWatchLoggingOption']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.AddApplicationCloudWatchLoggingOption']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetKinesisAnalytics20150814AddApplicationCloudWatchLoggingOptionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=KinesisAnalytics_20150814.AddApplicationCloudWatchLoggingOption'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetKinesisAnalytics20150814AddApplicationCloudWatchLoggingOption<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.AddApplicationCloudWatchLoggingOption']['post']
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
                (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.AddApplicationCloudWatchLoggingOption']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.AddApplicationCloudWatchLoggingOption']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.AddApplicationCloudWatchLoggingOption']['post']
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
      getPostXAmzTargetKinesisAnalytics20150814AddApplicationCloudWatchLoggingOptionMutationOptions<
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

export function getPostXAmzTargetKinesisAnalytics20150814AddApplicationInputMutationKey() {
  return [
    '#X-Amz-Target=KinesisAnalytics_20150814.AddApplicationInput',
    '/#X-Amz-Target=KinesisAnalytics_20150814.AddApplicationInput',
    'POST',
  ] as const
}

export function getPostXAmzTargetKinesisAnalytics20150814AddApplicationInputMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.AddApplicationInput']['post']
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
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.AddApplicationInput']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.AddApplicationInput']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.AddApplicationInput']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetKinesisAnalytics20150814AddApplicationInputMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=KinesisAnalytics_20150814.AddApplicationInput'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetKinesisAnalytics20150814AddApplicationInput<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.AddApplicationInput']['post']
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
                (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.AddApplicationInput']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.AddApplicationInput']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.AddApplicationInput']['post']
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
      getPostXAmzTargetKinesisAnalytics20150814AddApplicationInputMutationOptions<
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

export function getPostXAmzTargetKinesisAnalytics20150814AddApplicationInputProcessingConfigurationMutationKey() {
  return [
    '#X-Amz-Target=KinesisAnalytics_20150814.AddApplicationInputProcessingConfiguration',
    '/#X-Amz-Target=KinesisAnalytics_20150814.AddApplicationInputProcessingConfiguration',
    'POST',
  ] as const
}

export function getPostXAmzTargetKinesisAnalytics20150814AddApplicationInputProcessingConfigurationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.AddApplicationInputProcessingConfiguration']['post']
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
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.AddApplicationInputProcessingConfiguration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.AddApplicationInputProcessingConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.AddApplicationInputProcessingConfiguration']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetKinesisAnalytics20150814AddApplicationInputProcessingConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=KinesisAnalytics_20150814.AddApplicationInputProcessingConfiguration'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetKinesisAnalytics20150814AddApplicationInputProcessingConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.AddApplicationInputProcessingConfiguration']['post']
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
                (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.AddApplicationInputProcessingConfiguration']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.AddApplicationInputProcessingConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.AddApplicationInputProcessingConfiguration']['post']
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
      getPostXAmzTargetKinesisAnalytics20150814AddApplicationInputProcessingConfigurationMutationOptions<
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

export function getPostXAmzTargetKinesisAnalytics20150814AddApplicationOutputMutationKey() {
  return [
    '#X-Amz-Target=KinesisAnalytics_20150814.AddApplicationOutput',
    '/#X-Amz-Target=KinesisAnalytics_20150814.AddApplicationOutput',
    'POST',
  ] as const
}

export function getPostXAmzTargetKinesisAnalytics20150814AddApplicationOutputMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.AddApplicationOutput']['post']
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
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.AddApplicationOutput']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.AddApplicationOutput']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.AddApplicationOutput']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetKinesisAnalytics20150814AddApplicationOutputMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=KinesisAnalytics_20150814.AddApplicationOutput'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetKinesisAnalytics20150814AddApplicationOutput<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.AddApplicationOutput']['post']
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
                (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.AddApplicationOutput']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.AddApplicationOutput']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.AddApplicationOutput']['post']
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
      getPostXAmzTargetKinesisAnalytics20150814AddApplicationOutputMutationOptions<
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

export function getPostXAmzTargetKinesisAnalytics20150814AddApplicationReferenceDataSourceMutationKey() {
  return [
    '#X-Amz-Target=KinesisAnalytics_20150814.AddApplicationReferenceDataSource',
    '/#X-Amz-Target=KinesisAnalytics_20150814.AddApplicationReferenceDataSource',
    'POST',
  ] as const
}

export function getPostXAmzTargetKinesisAnalytics20150814AddApplicationReferenceDataSourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.AddApplicationReferenceDataSource']['post']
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
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.AddApplicationReferenceDataSource']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.AddApplicationReferenceDataSource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.AddApplicationReferenceDataSource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetKinesisAnalytics20150814AddApplicationReferenceDataSourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=KinesisAnalytics_20150814.AddApplicationReferenceDataSource'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetKinesisAnalytics20150814AddApplicationReferenceDataSource<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.AddApplicationReferenceDataSource']['post']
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
                (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.AddApplicationReferenceDataSource']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.AddApplicationReferenceDataSource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.AddApplicationReferenceDataSource']['post']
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
      getPostXAmzTargetKinesisAnalytics20150814AddApplicationReferenceDataSourceMutationOptions<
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

export function getPostXAmzTargetKinesisAnalytics20150814CreateApplicationMutationKey() {
  return [
    '#X-Amz-Target=KinesisAnalytics_20150814.CreateApplication',
    '/#X-Amz-Target=KinesisAnalytics_20150814.CreateApplication',
    'POST',
  ] as const
}

export function getPostXAmzTargetKinesisAnalytics20150814CreateApplicationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.CreateApplication']['post']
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
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.CreateApplication']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.CreateApplication']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.CreateApplication']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetKinesisAnalytics20150814CreateApplicationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=KinesisAnalytics_20150814.CreateApplication'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetKinesisAnalytics20150814CreateApplication<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.CreateApplication']['post']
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
                (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.CreateApplication']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.CreateApplication']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.CreateApplication']['post']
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
      getPostXAmzTargetKinesisAnalytics20150814CreateApplicationMutationOptions<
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

export function getPostXAmzTargetKinesisAnalytics20150814DeleteApplicationMutationKey() {
  return [
    '#X-Amz-Target=KinesisAnalytics_20150814.DeleteApplication',
    '/#X-Amz-Target=KinesisAnalytics_20150814.DeleteApplication',
    'POST',
  ] as const
}

export function getPostXAmzTargetKinesisAnalytics20150814DeleteApplicationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.DeleteApplication']['post']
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
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.DeleteApplication']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.DeleteApplication']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.DeleteApplication']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetKinesisAnalytics20150814DeleteApplicationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=KinesisAnalytics_20150814.DeleteApplication'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetKinesisAnalytics20150814DeleteApplication<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.DeleteApplication']['post']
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
                (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.DeleteApplication']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.DeleteApplication']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.DeleteApplication']['post']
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
      getPostXAmzTargetKinesisAnalytics20150814DeleteApplicationMutationOptions<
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

export function getPostXAmzTargetKinesisAnalytics20150814DeleteApplicationCloudWatchLoggingOptionMutationKey() {
  return [
    '#X-Amz-Target=KinesisAnalytics_20150814.DeleteApplicationCloudWatchLoggingOption',
    '/#X-Amz-Target=KinesisAnalytics_20150814.DeleteApplicationCloudWatchLoggingOption',
    'POST',
  ] as const
}

export function getPostXAmzTargetKinesisAnalytics20150814DeleteApplicationCloudWatchLoggingOptionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.DeleteApplicationCloudWatchLoggingOption']['post']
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
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.DeleteApplicationCloudWatchLoggingOption']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.DeleteApplicationCloudWatchLoggingOption']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.DeleteApplicationCloudWatchLoggingOption']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetKinesisAnalytics20150814DeleteApplicationCloudWatchLoggingOptionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=KinesisAnalytics_20150814.DeleteApplicationCloudWatchLoggingOption'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetKinesisAnalytics20150814DeleteApplicationCloudWatchLoggingOption<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.DeleteApplicationCloudWatchLoggingOption']['post']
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
                (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.DeleteApplicationCloudWatchLoggingOption']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.DeleteApplicationCloudWatchLoggingOption']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.DeleteApplicationCloudWatchLoggingOption']['post']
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
      getPostXAmzTargetKinesisAnalytics20150814DeleteApplicationCloudWatchLoggingOptionMutationOptions<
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

export function getPostXAmzTargetKinesisAnalytics20150814DeleteApplicationInputProcessingConfigurationMutationKey() {
  return [
    '#X-Amz-Target=KinesisAnalytics_20150814.DeleteApplicationInputProcessingConfiguration',
    '/#X-Amz-Target=KinesisAnalytics_20150814.DeleteApplicationInputProcessingConfiguration',
    'POST',
  ] as const
}

export function getPostXAmzTargetKinesisAnalytics20150814DeleteApplicationInputProcessingConfigurationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.DeleteApplicationInputProcessingConfiguration']['post']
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
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.DeleteApplicationInputProcessingConfiguration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.DeleteApplicationInputProcessingConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.DeleteApplicationInputProcessingConfiguration']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetKinesisAnalytics20150814DeleteApplicationInputProcessingConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=KinesisAnalytics_20150814.DeleteApplicationInputProcessingConfiguration'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetKinesisAnalytics20150814DeleteApplicationInputProcessingConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.DeleteApplicationInputProcessingConfiguration']['post']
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
                (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.DeleteApplicationInputProcessingConfiguration']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.DeleteApplicationInputProcessingConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.DeleteApplicationInputProcessingConfiguration']['post']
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
      getPostXAmzTargetKinesisAnalytics20150814DeleteApplicationInputProcessingConfigurationMutationOptions<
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

export function getPostXAmzTargetKinesisAnalytics20150814DeleteApplicationOutputMutationKey() {
  return [
    '#X-Amz-Target=KinesisAnalytics_20150814.DeleteApplicationOutput',
    '/#X-Amz-Target=KinesisAnalytics_20150814.DeleteApplicationOutput',
    'POST',
  ] as const
}

export function getPostXAmzTargetKinesisAnalytics20150814DeleteApplicationOutputMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.DeleteApplicationOutput']['post']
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
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.DeleteApplicationOutput']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.DeleteApplicationOutput']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.DeleteApplicationOutput']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetKinesisAnalytics20150814DeleteApplicationOutputMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=KinesisAnalytics_20150814.DeleteApplicationOutput'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetKinesisAnalytics20150814DeleteApplicationOutput<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.DeleteApplicationOutput']['post']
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
                (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.DeleteApplicationOutput']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.DeleteApplicationOutput']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.DeleteApplicationOutput']['post']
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
      getPostXAmzTargetKinesisAnalytics20150814DeleteApplicationOutputMutationOptions<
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

export function getPostXAmzTargetKinesisAnalytics20150814DeleteApplicationReferenceDataSourceMutationKey() {
  return [
    '#X-Amz-Target=KinesisAnalytics_20150814.DeleteApplicationReferenceDataSource',
    '/#X-Amz-Target=KinesisAnalytics_20150814.DeleteApplicationReferenceDataSource',
    'POST',
  ] as const
}

export function getPostXAmzTargetKinesisAnalytics20150814DeleteApplicationReferenceDataSourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.DeleteApplicationReferenceDataSource']['post']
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
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.DeleteApplicationReferenceDataSource']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.DeleteApplicationReferenceDataSource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.DeleteApplicationReferenceDataSource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetKinesisAnalytics20150814DeleteApplicationReferenceDataSourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=KinesisAnalytics_20150814.DeleteApplicationReferenceDataSource'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetKinesisAnalytics20150814DeleteApplicationReferenceDataSource<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.DeleteApplicationReferenceDataSource']['post']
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
                (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.DeleteApplicationReferenceDataSource']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.DeleteApplicationReferenceDataSource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.DeleteApplicationReferenceDataSource']['post']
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
      getPostXAmzTargetKinesisAnalytics20150814DeleteApplicationReferenceDataSourceMutationOptions<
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

export function getPostXAmzTargetKinesisAnalytics20150814DescribeApplicationMutationKey() {
  return [
    '#X-Amz-Target=KinesisAnalytics_20150814.DescribeApplication',
    '/#X-Amz-Target=KinesisAnalytics_20150814.DescribeApplication',
    'POST',
  ] as const
}

export function getPostXAmzTargetKinesisAnalytics20150814DescribeApplicationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.DescribeApplication']['post']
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
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.DescribeApplication']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.DescribeApplication']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.DescribeApplication']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetKinesisAnalytics20150814DescribeApplicationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=KinesisAnalytics_20150814.DescribeApplication'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetKinesisAnalytics20150814DescribeApplication<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.DescribeApplication']['post']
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
                (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.DescribeApplication']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.DescribeApplication']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.DescribeApplication']['post']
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
      getPostXAmzTargetKinesisAnalytics20150814DescribeApplicationMutationOptions<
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

export function getPostXAmzTargetKinesisAnalytics20150814DiscoverInputSchemaMutationKey() {
  return [
    '#X-Amz-Target=KinesisAnalytics_20150814.DiscoverInputSchema',
    '/#X-Amz-Target=KinesisAnalytics_20150814.DiscoverInputSchema',
    'POST',
  ] as const
}

export function getPostXAmzTargetKinesisAnalytics20150814DiscoverInputSchemaMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.DiscoverInputSchema']['post']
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
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.DiscoverInputSchema']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.DiscoverInputSchema']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.DiscoverInputSchema']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetKinesisAnalytics20150814DiscoverInputSchemaMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=KinesisAnalytics_20150814.DiscoverInputSchema'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetKinesisAnalytics20150814DiscoverInputSchema<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.DiscoverInputSchema']['post']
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
                (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.DiscoverInputSchema']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.DiscoverInputSchema']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.DiscoverInputSchema']['post']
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
      getPostXAmzTargetKinesisAnalytics20150814DiscoverInputSchemaMutationOptions<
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

export function getPostXAmzTargetKinesisAnalytics20150814ListApplicationsMutationKey() {
  return [
    '#X-Amz-Target=KinesisAnalytics_20150814.ListApplications',
    '/#X-Amz-Target=KinesisAnalytics_20150814.ListApplications',
    'POST',
  ] as const
}

export function getPostXAmzTargetKinesisAnalytics20150814ListApplicationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.ListApplications']['post']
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
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.ListApplications']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.ListApplications']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.ListApplications']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetKinesisAnalytics20150814ListApplicationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=KinesisAnalytics_20150814.ListApplications'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetKinesisAnalytics20150814ListApplications<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.ListApplications']['post']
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
                (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.ListApplications']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.ListApplications']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.ListApplications']['post']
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
      getPostXAmzTargetKinesisAnalytics20150814ListApplicationsMutationOptions<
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

export function getPostXAmzTargetKinesisAnalytics20150814ListTagsForResourceMutationKey() {
  return [
    '#X-Amz-Target=KinesisAnalytics_20150814.ListTagsForResource',
    '/#X-Amz-Target=KinesisAnalytics_20150814.ListTagsForResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetKinesisAnalytics20150814ListTagsForResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.ListTagsForResource']['post']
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
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.ListTagsForResource']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.ListTagsForResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.ListTagsForResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetKinesisAnalytics20150814ListTagsForResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=KinesisAnalytics_20150814.ListTagsForResource'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetKinesisAnalytics20150814ListTagsForResource<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.ListTagsForResource']['post']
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
                (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.ListTagsForResource']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.ListTagsForResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.ListTagsForResource']['post']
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
      getPostXAmzTargetKinesisAnalytics20150814ListTagsForResourceMutationOptions<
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

export function getPostXAmzTargetKinesisAnalytics20150814StartApplicationMutationKey() {
  return [
    '#X-Amz-Target=KinesisAnalytics_20150814.StartApplication',
    '/#X-Amz-Target=KinesisAnalytics_20150814.StartApplication',
    'POST',
  ] as const
}

export function getPostXAmzTargetKinesisAnalytics20150814StartApplicationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.StartApplication']['post']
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
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.StartApplication']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.StartApplication']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.StartApplication']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetKinesisAnalytics20150814StartApplicationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=KinesisAnalytics_20150814.StartApplication'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetKinesisAnalytics20150814StartApplication<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.StartApplication']['post']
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
                (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.StartApplication']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.StartApplication']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.StartApplication']['post']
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
      getPostXAmzTargetKinesisAnalytics20150814StartApplicationMutationOptions<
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

export function getPostXAmzTargetKinesisAnalytics20150814StopApplicationMutationKey() {
  return [
    '#X-Amz-Target=KinesisAnalytics_20150814.StopApplication',
    '/#X-Amz-Target=KinesisAnalytics_20150814.StopApplication',
    'POST',
  ] as const
}

export function getPostXAmzTargetKinesisAnalytics20150814StopApplicationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.StopApplication']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.StopApplication']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.StopApplication']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.StopApplication']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetKinesisAnalytics20150814StopApplicationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=KinesisAnalytics_20150814.StopApplication'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetKinesisAnalytics20150814StopApplication<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.StopApplication']['post']>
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
                (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.StopApplication']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.StopApplication']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.StopApplication']['post']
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
      getPostXAmzTargetKinesisAnalytics20150814StopApplicationMutationOptions<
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

export function getPostXAmzTargetKinesisAnalytics20150814TagResourceMutationKey() {
  return [
    '#X-Amz-Target=KinesisAnalytics_20150814.TagResource',
    '/#X-Amz-Target=KinesisAnalytics_20150814.TagResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetKinesisAnalytics20150814TagResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.TagResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.TagResource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.TagResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.TagResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetKinesisAnalytics20150814TagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=KinesisAnalytics_20150814.TagResource'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetKinesisAnalytics20150814TagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.TagResource']['post']>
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
                (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.TagResource']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.TagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.TagResource']['post']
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
    const mutationDefaults = getPostXAmzTargetKinesisAnalytics20150814TagResourceMutationOptions<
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

export function getPostXAmzTargetKinesisAnalytics20150814UntagResourceMutationKey() {
  return [
    '#X-Amz-Target=KinesisAnalytics_20150814.UntagResource',
    '/#X-Amz-Target=KinesisAnalytics_20150814.UntagResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetKinesisAnalytics20150814UntagResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.UntagResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.UntagResource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.UntagResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.UntagResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetKinesisAnalytics20150814UntagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=KinesisAnalytics_20150814.UntagResource'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetKinesisAnalytics20150814UntagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.UntagResource']['post']>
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
                (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.UntagResource']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.UntagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.UntagResource']['post']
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
    const mutationDefaults = getPostXAmzTargetKinesisAnalytics20150814UntagResourceMutationOptions<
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

export function getPostXAmzTargetKinesisAnalytics20150814UpdateApplicationMutationKey() {
  return [
    '#X-Amz-Target=KinesisAnalytics_20150814.UpdateApplication',
    '/#X-Amz-Target=KinesisAnalytics_20150814.UpdateApplication',
    'POST',
  ] as const
}

export function getPostXAmzTargetKinesisAnalytics20150814UpdateApplicationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.UpdateApplication']['post']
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
          (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.UpdateApplication']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.UpdateApplication']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.UpdateApplication']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetKinesisAnalytics20150814UpdateApplicationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=KinesisAnalytics_20150814.UpdateApplication'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetKinesisAnalytics20150814UpdateApplication<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.UpdateApplication']['post']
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
                (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.UpdateApplication']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.UpdateApplication']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=KinesisAnalytics_20150814.UpdateApplication']['post']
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
      getPostXAmzTargetKinesisAnalytics20150814UpdateApplicationMutationOptions<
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
