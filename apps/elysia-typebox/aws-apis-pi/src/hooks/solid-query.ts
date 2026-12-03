import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getXAmzTargetPerformanceInsightsv20180227DescribeDimensionKeysKey() {
  return ['#X-Amz-Target=PerformanceInsightsv20180227.DescribeDimensionKeys'] as const
}

export function getXAmzTargetPerformanceInsightsv20180227GetDimensionKeyDetailsKey() {
  return ['#X-Amz-Target=PerformanceInsightsv20180227.GetDimensionKeyDetails'] as const
}

export function getXAmzTargetPerformanceInsightsv20180227GetResourceMetadataKey() {
  return ['#X-Amz-Target=PerformanceInsightsv20180227.GetResourceMetadata'] as const
}

export function getXAmzTargetPerformanceInsightsv20180227GetResourceMetricsKey() {
  return ['#X-Amz-Target=PerformanceInsightsv20180227.GetResourceMetrics'] as const
}

export function getXAmzTargetPerformanceInsightsv20180227ListAvailableResourceDimensionsKey() {
  return ['#X-Amz-Target=PerformanceInsightsv20180227.ListAvailableResourceDimensions'] as const
}

export function getXAmzTargetPerformanceInsightsv20180227ListAvailableResourceMetricsKey() {
  return ['#X-Amz-Target=PerformanceInsightsv20180227.ListAvailableResourceMetrics'] as const
}

export function getPostXAmzTargetPerformanceInsightsv20180227DescribeDimensionKeysMutationKey() {
  return [
    '#X-Amz-Target=PerformanceInsightsv20180227.DescribeDimensionKeys',
    '/#X-Amz-Target=PerformanceInsightsv20180227.DescribeDimensionKeys',
    'POST',
  ] as const
}

export function getPostXAmzTargetPerformanceInsightsv20180227DescribeDimensionKeysMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=PerformanceInsightsv20180227.DescribeDimensionKeys']['post']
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
          (typeof client)['#X-Amz-Target=PerformanceInsightsv20180227.DescribeDimensionKeys']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PerformanceInsightsv20180227.DescribeDimensionKeys']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PerformanceInsightsv20180227.DescribeDimensionKeys']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetPerformanceInsightsv20180227DescribeDimensionKeysMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=PerformanceInsightsv20180227.DescribeDimensionKeys'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetPerformanceInsightsv20180227DescribeDimensionKeys<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=PerformanceInsightsv20180227.DescribeDimensionKeys']['post']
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
                (typeof client)['#X-Amz-Target=PerformanceInsightsv20180227.DescribeDimensionKeys']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=PerformanceInsightsv20180227.DescribeDimensionKeys']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PerformanceInsightsv20180227.DescribeDimensionKeys']['post']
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
      getPostXAmzTargetPerformanceInsightsv20180227DescribeDimensionKeysMutationOptions<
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

export function getPostXAmzTargetPerformanceInsightsv20180227GetDimensionKeyDetailsMutationKey() {
  return [
    '#X-Amz-Target=PerformanceInsightsv20180227.GetDimensionKeyDetails',
    '/#X-Amz-Target=PerformanceInsightsv20180227.GetDimensionKeyDetails',
    'POST',
  ] as const
}

export function getPostXAmzTargetPerformanceInsightsv20180227GetDimensionKeyDetailsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=PerformanceInsightsv20180227.GetDimensionKeyDetails']['post']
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
          (typeof client)['#X-Amz-Target=PerformanceInsightsv20180227.GetDimensionKeyDetails']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PerformanceInsightsv20180227.GetDimensionKeyDetails']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PerformanceInsightsv20180227.GetDimensionKeyDetails']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetPerformanceInsightsv20180227GetDimensionKeyDetailsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=PerformanceInsightsv20180227.GetDimensionKeyDetails'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetPerformanceInsightsv20180227GetDimensionKeyDetails<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=PerformanceInsightsv20180227.GetDimensionKeyDetails']['post']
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
                (typeof client)['#X-Amz-Target=PerformanceInsightsv20180227.GetDimensionKeyDetails']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=PerformanceInsightsv20180227.GetDimensionKeyDetails']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PerformanceInsightsv20180227.GetDimensionKeyDetails']['post']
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
      getPostXAmzTargetPerformanceInsightsv20180227GetDimensionKeyDetailsMutationOptions<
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

export function getPostXAmzTargetPerformanceInsightsv20180227GetResourceMetadataMutationKey() {
  return [
    '#X-Amz-Target=PerformanceInsightsv20180227.GetResourceMetadata',
    '/#X-Amz-Target=PerformanceInsightsv20180227.GetResourceMetadata',
    'POST',
  ] as const
}

export function getPostXAmzTargetPerformanceInsightsv20180227GetResourceMetadataMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=PerformanceInsightsv20180227.GetResourceMetadata']['post']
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
          (typeof client)['#X-Amz-Target=PerformanceInsightsv20180227.GetResourceMetadata']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PerformanceInsightsv20180227.GetResourceMetadata']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PerformanceInsightsv20180227.GetResourceMetadata']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetPerformanceInsightsv20180227GetResourceMetadataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=PerformanceInsightsv20180227.GetResourceMetadata'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetPerformanceInsightsv20180227GetResourceMetadata<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=PerformanceInsightsv20180227.GetResourceMetadata']['post']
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
                (typeof client)['#X-Amz-Target=PerformanceInsightsv20180227.GetResourceMetadata']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=PerformanceInsightsv20180227.GetResourceMetadata']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PerformanceInsightsv20180227.GetResourceMetadata']['post']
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
      getPostXAmzTargetPerformanceInsightsv20180227GetResourceMetadataMutationOptions<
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

export function getPostXAmzTargetPerformanceInsightsv20180227GetResourceMetricsMutationKey() {
  return [
    '#X-Amz-Target=PerformanceInsightsv20180227.GetResourceMetrics',
    '/#X-Amz-Target=PerformanceInsightsv20180227.GetResourceMetrics',
    'POST',
  ] as const
}

export function getPostXAmzTargetPerformanceInsightsv20180227GetResourceMetricsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=PerformanceInsightsv20180227.GetResourceMetrics']['post']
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
          (typeof client)['#X-Amz-Target=PerformanceInsightsv20180227.GetResourceMetrics']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PerformanceInsightsv20180227.GetResourceMetrics']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PerformanceInsightsv20180227.GetResourceMetrics']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetPerformanceInsightsv20180227GetResourceMetricsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=PerformanceInsightsv20180227.GetResourceMetrics'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetPerformanceInsightsv20180227GetResourceMetrics<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=PerformanceInsightsv20180227.GetResourceMetrics']['post']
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
                (typeof client)['#X-Amz-Target=PerformanceInsightsv20180227.GetResourceMetrics']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=PerformanceInsightsv20180227.GetResourceMetrics']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PerformanceInsightsv20180227.GetResourceMetrics']['post']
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
      getPostXAmzTargetPerformanceInsightsv20180227GetResourceMetricsMutationOptions<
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

export function getPostXAmzTargetPerformanceInsightsv20180227ListAvailableResourceDimensionsMutationKey() {
  return [
    '#X-Amz-Target=PerformanceInsightsv20180227.ListAvailableResourceDimensions',
    '/#X-Amz-Target=PerformanceInsightsv20180227.ListAvailableResourceDimensions',
    'POST',
  ] as const
}

export function getPostXAmzTargetPerformanceInsightsv20180227ListAvailableResourceDimensionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=PerformanceInsightsv20180227.ListAvailableResourceDimensions']['post']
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
          (typeof client)['#X-Amz-Target=PerformanceInsightsv20180227.ListAvailableResourceDimensions']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PerformanceInsightsv20180227.ListAvailableResourceDimensions']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PerformanceInsightsv20180227.ListAvailableResourceDimensions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetPerformanceInsightsv20180227ListAvailableResourceDimensionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=PerformanceInsightsv20180227.ListAvailableResourceDimensions'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetPerformanceInsightsv20180227ListAvailableResourceDimensions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=PerformanceInsightsv20180227.ListAvailableResourceDimensions']['post']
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
                (typeof client)['#X-Amz-Target=PerformanceInsightsv20180227.ListAvailableResourceDimensions']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=PerformanceInsightsv20180227.ListAvailableResourceDimensions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PerformanceInsightsv20180227.ListAvailableResourceDimensions']['post']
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
      getPostXAmzTargetPerformanceInsightsv20180227ListAvailableResourceDimensionsMutationOptions<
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

export function getPostXAmzTargetPerformanceInsightsv20180227ListAvailableResourceMetricsMutationKey() {
  return [
    '#X-Amz-Target=PerformanceInsightsv20180227.ListAvailableResourceMetrics',
    '/#X-Amz-Target=PerformanceInsightsv20180227.ListAvailableResourceMetrics',
    'POST',
  ] as const
}

export function getPostXAmzTargetPerformanceInsightsv20180227ListAvailableResourceMetricsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=PerformanceInsightsv20180227.ListAvailableResourceMetrics']['post']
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
          (typeof client)['#X-Amz-Target=PerformanceInsightsv20180227.ListAvailableResourceMetrics']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PerformanceInsightsv20180227.ListAvailableResourceMetrics']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PerformanceInsightsv20180227.ListAvailableResourceMetrics']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetPerformanceInsightsv20180227ListAvailableResourceMetricsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=PerformanceInsightsv20180227.ListAvailableResourceMetrics'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetPerformanceInsightsv20180227ListAvailableResourceMetrics<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=PerformanceInsightsv20180227.ListAvailableResourceMetrics']['post']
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
                (typeof client)['#X-Amz-Target=PerformanceInsightsv20180227.ListAvailableResourceMetrics']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=PerformanceInsightsv20180227.ListAvailableResourceMetrics']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PerformanceInsightsv20180227.ListAvailableResourceMetrics']['post']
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
      getPostXAmzTargetPerformanceInsightsv20180227ListAvailableResourceMetricsMutationOptions<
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
