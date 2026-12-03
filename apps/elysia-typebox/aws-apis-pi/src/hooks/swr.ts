import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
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

export function getPostXAmzTargetPerformanceInsightsv20180227DescribeDimensionKeysKey() {
  return [
    '#X-Amz-Target=PerformanceInsightsv20180227.DescribeDimensionKeys',
    '/#X-Amz-Target=PerformanceInsightsv20180227.DescribeDimensionKeys',
    'POST',
  ] as const
}

export function usePostXAmzTargetPerformanceInsightsv20180227DescribeDimensionKeys<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=PerformanceInsightsv20180227.DescribeDimensionKeys']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=PerformanceInsightsv20180227.DescribeDimensionKeys']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PerformanceInsightsv20180227.DescribeDimensionKeys']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PerformanceInsightsv20180227.DescribeDimensionKeys']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetPerformanceInsightsv20180227DescribeDimensionKeysKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=PerformanceInsightsv20180227.DescribeDimensionKeys']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=PerformanceInsightsv20180227.DescribeDimensionKeys']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=PerformanceInsightsv20180227.DescribeDimensionKeys']['post']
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
              (typeof client)['#X-Amz-Target=PerformanceInsightsv20180227.DescribeDimensionKeys']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PerformanceInsightsv20180227.DescribeDimensionKeys']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=PerformanceInsightsv20180227.DescribeDimensionKeys'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetPerformanceInsightsv20180227GetDimensionKeyDetailsKey() {
  return [
    '#X-Amz-Target=PerformanceInsightsv20180227.GetDimensionKeyDetails',
    '/#X-Amz-Target=PerformanceInsightsv20180227.GetDimensionKeyDetails',
    'POST',
  ] as const
}

export function usePostXAmzTargetPerformanceInsightsv20180227GetDimensionKeyDetails<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=PerformanceInsightsv20180227.GetDimensionKeyDetails']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=PerformanceInsightsv20180227.GetDimensionKeyDetails']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PerformanceInsightsv20180227.GetDimensionKeyDetails']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PerformanceInsightsv20180227.GetDimensionKeyDetails']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetPerformanceInsightsv20180227GetDimensionKeyDetailsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=PerformanceInsightsv20180227.GetDimensionKeyDetails']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=PerformanceInsightsv20180227.GetDimensionKeyDetails']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=PerformanceInsightsv20180227.GetDimensionKeyDetails']['post']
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
              (typeof client)['#X-Amz-Target=PerformanceInsightsv20180227.GetDimensionKeyDetails']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PerformanceInsightsv20180227.GetDimensionKeyDetails']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=PerformanceInsightsv20180227.GetDimensionKeyDetails'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetPerformanceInsightsv20180227GetResourceMetadataKey() {
  return [
    '#X-Amz-Target=PerformanceInsightsv20180227.GetResourceMetadata',
    '/#X-Amz-Target=PerformanceInsightsv20180227.GetResourceMetadata',
    'POST',
  ] as const
}

export function usePostXAmzTargetPerformanceInsightsv20180227GetResourceMetadata<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=PerformanceInsightsv20180227.GetResourceMetadata']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=PerformanceInsightsv20180227.GetResourceMetadata']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PerformanceInsightsv20180227.GetResourceMetadata']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PerformanceInsightsv20180227.GetResourceMetadata']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetPerformanceInsightsv20180227GetResourceMetadataKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=PerformanceInsightsv20180227.GetResourceMetadata']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=PerformanceInsightsv20180227.GetResourceMetadata']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=PerformanceInsightsv20180227.GetResourceMetadata']['post']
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
              (typeof client)['#X-Amz-Target=PerformanceInsightsv20180227.GetResourceMetadata']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PerformanceInsightsv20180227.GetResourceMetadata']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=PerformanceInsightsv20180227.GetResourceMetadata'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetPerformanceInsightsv20180227GetResourceMetricsKey() {
  return [
    '#X-Amz-Target=PerformanceInsightsv20180227.GetResourceMetrics',
    '/#X-Amz-Target=PerformanceInsightsv20180227.GetResourceMetrics',
    'POST',
  ] as const
}

export function usePostXAmzTargetPerformanceInsightsv20180227GetResourceMetrics<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=PerformanceInsightsv20180227.GetResourceMetrics']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=PerformanceInsightsv20180227.GetResourceMetrics']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PerformanceInsightsv20180227.GetResourceMetrics']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PerformanceInsightsv20180227.GetResourceMetrics']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetPerformanceInsightsv20180227GetResourceMetricsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=PerformanceInsightsv20180227.GetResourceMetrics']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=PerformanceInsightsv20180227.GetResourceMetrics']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=PerformanceInsightsv20180227.GetResourceMetrics']['post']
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
              (typeof client)['#X-Amz-Target=PerformanceInsightsv20180227.GetResourceMetrics']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PerformanceInsightsv20180227.GetResourceMetrics']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=PerformanceInsightsv20180227.GetResourceMetrics'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetPerformanceInsightsv20180227ListAvailableResourceDimensionsKey() {
  return [
    '#X-Amz-Target=PerformanceInsightsv20180227.ListAvailableResourceDimensions',
    '/#X-Amz-Target=PerformanceInsightsv20180227.ListAvailableResourceDimensions',
    'POST',
  ] as const
}

export function usePostXAmzTargetPerformanceInsightsv20180227ListAvailableResourceDimensions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=PerformanceInsightsv20180227.ListAvailableResourceDimensions']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=PerformanceInsightsv20180227.ListAvailableResourceDimensions']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PerformanceInsightsv20180227.ListAvailableResourceDimensions']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PerformanceInsightsv20180227.ListAvailableResourceDimensions']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetPerformanceInsightsv20180227ListAvailableResourceDimensionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=PerformanceInsightsv20180227.ListAvailableResourceDimensions']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=PerformanceInsightsv20180227.ListAvailableResourceDimensions']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=PerformanceInsightsv20180227.ListAvailableResourceDimensions']['post']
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
              (typeof client)['#X-Amz-Target=PerformanceInsightsv20180227.ListAvailableResourceDimensions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PerformanceInsightsv20180227.ListAvailableResourceDimensions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=PerformanceInsightsv20180227.ListAvailableResourceDimensions'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetPerformanceInsightsv20180227ListAvailableResourceMetricsKey() {
  return [
    '#X-Amz-Target=PerformanceInsightsv20180227.ListAvailableResourceMetrics',
    '/#X-Amz-Target=PerformanceInsightsv20180227.ListAvailableResourceMetrics',
    'POST',
  ] as const
}

export function usePostXAmzTargetPerformanceInsightsv20180227ListAvailableResourceMetrics<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=PerformanceInsightsv20180227.ListAvailableResourceMetrics']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=PerformanceInsightsv20180227.ListAvailableResourceMetrics']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PerformanceInsightsv20180227.ListAvailableResourceMetrics']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PerformanceInsightsv20180227.ListAvailableResourceMetrics']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetPerformanceInsightsv20180227ListAvailableResourceMetricsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=PerformanceInsightsv20180227.ListAvailableResourceMetrics']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=PerformanceInsightsv20180227.ListAvailableResourceMetrics']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=PerformanceInsightsv20180227.ListAvailableResourceMetrics']['post']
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
              (typeof client)['#X-Amz-Target=PerformanceInsightsv20180227.ListAvailableResourceMetrics']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PerformanceInsightsv20180227.ListAvailableResourceMetrics']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=PerformanceInsightsv20180227.ListAvailableResourceMetrics'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
