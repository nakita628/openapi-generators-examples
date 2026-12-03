import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getXAmzTargetComprehendMedical20181030DescribeEntitiesDetectionV2JobKey() {
  return ['#X-Amz-Target=ComprehendMedical_20181030.DescribeEntitiesDetectionV2Job'] as const
}

export function getXAmzTargetComprehendMedical20181030DescribeICD10CMInferenceJobKey() {
  return ['#X-Amz-Target=ComprehendMedical_20181030.DescribeICD10CMInferenceJob'] as const
}

export function getXAmzTargetComprehendMedical20181030DescribePHIDetectionJobKey() {
  return ['#X-Amz-Target=ComprehendMedical_20181030.DescribePHIDetectionJob'] as const
}

export function getXAmzTargetComprehendMedical20181030DescribeRxNormInferenceJobKey() {
  return ['#X-Amz-Target=ComprehendMedical_20181030.DescribeRxNormInferenceJob'] as const
}

export function getXAmzTargetComprehendMedical20181030DescribeSNOMEDCTInferenceJobKey() {
  return ['#X-Amz-Target=ComprehendMedical_20181030.DescribeSNOMEDCTInferenceJob'] as const
}

export function getXAmzTargetComprehendMedical20181030DetectEntitiesKey() {
  return ['#X-Amz-Target=ComprehendMedical_20181030.DetectEntities'] as const
}

export function getXAmzTargetComprehendMedical20181030DetectEntitiesV2Key() {
  return ['#X-Amz-Target=ComprehendMedical_20181030.DetectEntitiesV2'] as const
}

export function getXAmzTargetComprehendMedical20181030DetectPHIKey() {
  return ['#X-Amz-Target=ComprehendMedical_20181030.DetectPHI'] as const
}

export function getXAmzTargetComprehendMedical20181030InferICD10CMKey() {
  return ['#X-Amz-Target=ComprehendMedical_20181030.InferICD10CM'] as const
}

export function getXAmzTargetComprehendMedical20181030InferRxNormKey() {
  return ['#X-Amz-Target=ComprehendMedical_20181030.InferRxNorm'] as const
}

export function getXAmzTargetComprehendMedical20181030InferSNOMEDCTKey() {
  return ['#X-Amz-Target=ComprehendMedical_20181030.InferSNOMEDCT'] as const
}

export function getXAmzTargetComprehendMedical20181030ListEntitiesDetectionV2JobsKey() {
  return ['#X-Amz-Target=ComprehendMedical_20181030.ListEntitiesDetectionV2Jobs'] as const
}

export function getXAmzTargetComprehendMedical20181030ListICD10CMInferenceJobsKey() {
  return ['#X-Amz-Target=ComprehendMedical_20181030.ListICD10CMInferenceJobs'] as const
}

export function getXAmzTargetComprehendMedical20181030ListPHIDetectionJobsKey() {
  return ['#X-Amz-Target=ComprehendMedical_20181030.ListPHIDetectionJobs'] as const
}

export function getXAmzTargetComprehendMedical20181030ListRxNormInferenceJobsKey() {
  return ['#X-Amz-Target=ComprehendMedical_20181030.ListRxNormInferenceJobs'] as const
}

export function getXAmzTargetComprehendMedical20181030ListSNOMEDCTInferenceJobsKey() {
  return ['#X-Amz-Target=ComprehendMedical_20181030.ListSNOMEDCTInferenceJobs'] as const
}

export function getXAmzTargetComprehendMedical20181030StartEntitiesDetectionV2JobKey() {
  return ['#X-Amz-Target=ComprehendMedical_20181030.StartEntitiesDetectionV2Job'] as const
}

export function getXAmzTargetComprehendMedical20181030StartICD10CMInferenceJobKey() {
  return ['#X-Amz-Target=ComprehendMedical_20181030.StartICD10CMInferenceJob'] as const
}

export function getXAmzTargetComprehendMedical20181030StartPHIDetectionJobKey() {
  return ['#X-Amz-Target=ComprehendMedical_20181030.StartPHIDetectionJob'] as const
}

export function getXAmzTargetComprehendMedical20181030StartRxNormInferenceJobKey() {
  return ['#X-Amz-Target=ComprehendMedical_20181030.StartRxNormInferenceJob'] as const
}

export function getXAmzTargetComprehendMedical20181030StartSNOMEDCTInferenceJobKey() {
  return ['#X-Amz-Target=ComprehendMedical_20181030.StartSNOMEDCTInferenceJob'] as const
}

export function getXAmzTargetComprehendMedical20181030StopEntitiesDetectionV2JobKey() {
  return ['#X-Amz-Target=ComprehendMedical_20181030.StopEntitiesDetectionV2Job'] as const
}

export function getXAmzTargetComprehendMedical20181030StopICD10CMInferenceJobKey() {
  return ['#X-Amz-Target=ComprehendMedical_20181030.StopICD10CMInferenceJob'] as const
}

export function getXAmzTargetComprehendMedical20181030StopPHIDetectionJobKey() {
  return ['#X-Amz-Target=ComprehendMedical_20181030.StopPHIDetectionJob'] as const
}

export function getXAmzTargetComprehendMedical20181030StopRxNormInferenceJobKey() {
  return ['#X-Amz-Target=ComprehendMedical_20181030.StopRxNormInferenceJob'] as const
}

export function getXAmzTargetComprehendMedical20181030StopSNOMEDCTInferenceJobKey() {
  return ['#X-Amz-Target=ComprehendMedical_20181030.StopSNOMEDCTInferenceJob'] as const
}

export function getPostXAmzTargetComprehendMedical20181030DescribeEntitiesDetectionV2JobKey() {
  return [
    '#X-Amz-Target=ComprehendMedical_20181030.DescribeEntitiesDetectionV2Job',
    '/#X-Amz-Target=ComprehendMedical_20181030.DescribeEntitiesDetectionV2Job',
    'POST',
  ] as const
}

export function usePostXAmzTargetComprehendMedical20181030DescribeEntitiesDetectionV2Job<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.DescribeEntitiesDetectionV2Job']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.DescribeEntitiesDetectionV2Job']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.DescribeEntitiesDetectionV2Job']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.DescribeEntitiesDetectionV2Job']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetComprehendMedical20181030DescribeEntitiesDetectionV2JobKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.DescribeEntitiesDetectionV2Job']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.DescribeEntitiesDetectionV2Job']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.DescribeEntitiesDetectionV2Job']['post']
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
              (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.DescribeEntitiesDetectionV2Job']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.DescribeEntitiesDetectionV2Job']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=ComprehendMedical_20181030.DescribeEntitiesDetectionV2Job'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetComprehendMedical20181030DescribeICD10CMInferenceJobKey() {
  return [
    '#X-Amz-Target=ComprehendMedical_20181030.DescribeICD10CMInferenceJob',
    '/#X-Amz-Target=ComprehendMedical_20181030.DescribeICD10CMInferenceJob',
    'POST',
  ] as const
}

export function usePostXAmzTargetComprehendMedical20181030DescribeICD10CMInferenceJob<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.DescribeICD10CMInferenceJob']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.DescribeICD10CMInferenceJob']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.DescribeICD10CMInferenceJob']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.DescribeICD10CMInferenceJob']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetComprehendMedical20181030DescribeICD10CMInferenceJobKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.DescribeICD10CMInferenceJob']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.DescribeICD10CMInferenceJob']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.DescribeICD10CMInferenceJob']['post']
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
              (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.DescribeICD10CMInferenceJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.DescribeICD10CMInferenceJob']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=ComprehendMedical_20181030.DescribeICD10CMInferenceJob'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetComprehendMedical20181030DescribePHIDetectionJobKey() {
  return [
    '#X-Amz-Target=ComprehendMedical_20181030.DescribePHIDetectionJob',
    '/#X-Amz-Target=ComprehendMedical_20181030.DescribePHIDetectionJob',
    'POST',
  ] as const
}

export function usePostXAmzTargetComprehendMedical20181030DescribePHIDetectionJob<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.DescribePHIDetectionJob']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.DescribePHIDetectionJob']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.DescribePHIDetectionJob']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.DescribePHIDetectionJob']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetComprehendMedical20181030DescribePHIDetectionJobKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.DescribePHIDetectionJob']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.DescribePHIDetectionJob']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.DescribePHIDetectionJob']['post']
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
              (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.DescribePHIDetectionJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.DescribePHIDetectionJob']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=ComprehendMedical_20181030.DescribePHIDetectionJob'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetComprehendMedical20181030DescribeRxNormInferenceJobKey() {
  return [
    '#X-Amz-Target=ComprehendMedical_20181030.DescribeRxNormInferenceJob',
    '/#X-Amz-Target=ComprehendMedical_20181030.DescribeRxNormInferenceJob',
    'POST',
  ] as const
}

export function usePostXAmzTargetComprehendMedical20181030DescribeRxNormInferenceJob<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.DescribeRxNormInferenceJob']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.DescribeRxNormInferenceJob']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.DescribeRxNormInferenceJob']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.DescribeRxNormInferenceJob']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetComprehendMedical20181030DescribeRxNormInferenceJobKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.DescribeRxNormInferenceJob']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.DescribeRxNormInferenceJob']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.DescribeRxNormInferenceJob']['post']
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
              (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.DescribeRxNormInferenceJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.DescribeRxNormInferenceJob']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=ComprehendMedical_20181030.DescribeRxNormInferenceJob'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetComprehendMedical20181030DescribeSNOMEDCTInferenceJobKey() {
  return [
    '#X-Amz-Target=ComprehendMedical_20181030.DescribeSNOMEDCTInferenceJob',
    '/#X-Amz-Target=ComprehendMedical_20181030.DescribeSNOMEDCTInferenceJob',
    'POST',
  ] as const
}

export function usePostXAmzTargetComprehendMedical20181030DescribeSNOMEDCTInferenceJob<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.DescribeSNOMEDCTInferenceJob']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.DescribeSNOMEDCTInferenceJob']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.DescribeSNOMEDCTInferenceJob']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.DescribeSNOMEDCTInferenceJob']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetComprehendMedical20181030DescribeSNOMEDCTInferenceJobKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.DescribeSNOMEDCTInferenceJob']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.DescribeSNOMEDCTInferenceJob']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.DescribeSNOMEDCTInferenceJob']['post']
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
              (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.DescribeSNOMEDCTInferenceJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.DescribeSNOMEDCTInferenceJob']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=ComprehendMedical_20181030.DescribeSNOMEDCTInferenceJob'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetComprehendMedical20181030DetectEntitiesKey() {
  return [
    '#X-Amz-Target=ComprehendMedical_20181030.DetectEntities',
    '/#X-Amz-Target=ComprehendMedical_20181030.DetectEntities',
    'POST',
  ] as const
}

export function usePostXAmzTargetComprehendMedical20181030DetectEntities<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ComprehendMedical_20181030.DetectEntities']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.DetectEntities']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.DetectEntities']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.DetectEntities']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetComprehendMedical20181030DetectEntitiesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.DetectEntities']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.DetectEntities']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.DetectEntities']['post']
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
              (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.DetectEntities']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.DetectEntities']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=ComprehendMedical_20181030.DetectEntities'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetComprehendMedical20181030DetectEntitiesV2Key() {
  return [
    '#X-Amz-Target=ComprehendMedical_20181030.DetectEntitiesV2',
    '/#X-Amz-Target=ComprehendMedical_20181030.DetectEntitiesV2',
    'POST',
  ] as const
}

export function usePostXAmzTargetComprehendMedical20181030DetectEntitiesV2<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.DetectEntitiesV2']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.DetectEntitiesV2']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.DetectEntitiesV2']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.DetectEntitiesV2']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetComprehendMedical20181030DetectEntitiesV2Key()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.DetectEntitiesV2']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.DetectEntitiesV2']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.DetectEntitiesV2']['post']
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
              (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.DetectEntitiesV2']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.DetectEntitiesV2']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=ComprehendMedical_20181030.DetectEntitiesV2'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetComprehendMedical20181030DetectPHIKey() {
  return [
    '#X-Amz-Target=ComprehendMedical_20181030.DetectPHI',
    '/#X-Amz-Target=ComprehendMedical_20181030.DetectPHI',
    'POST',
  ] as const
}

export function usePostXAmzTargetComprehendMedical20181030DetectPHI<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ComprehendMedical_20181030.DetectPHI']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=ComprehendMedical_20181030.DetectPHI']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.DetectPHI']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.DetectPHI']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetComprehendMedical20181030DetectPHIKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=ComprehendMedical_20181030.DetectPHI']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.DetectPHI']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.DetectPHI']['post']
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
              (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.DetectPHI']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.DetectPHI']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=ComprehendMedical_20181030.DetectPHI'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetComprehendMedical20181030InferICD10CMKey() {
  return [
    '#X-Amz-Target=ComprehendMedical_20181030.InferICD10CM',
    '/#X-Amz-Target=ComprehendMedical_20181030.InferICD10CM',
    'POST',
  ] as const
}

export function usePostXAmzTargetComprehendMedical20181030InferICD10CM<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ComprehendMedical_20181030.InferICD10CM']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=ComprehendMedical_20181030.InferICD10CM']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.InferICD10CM']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.InferICD10CM']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetComprehendMedical20181030InferICD10CMKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.InferICD10CM']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.InferICD10CM']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.InferICD10CM']['post']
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
              (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.InferICD10CM']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.InferICD10CM']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=ComprehendMedical_20181030.InferICD10CM'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetComprehendMedical20181030InferRxNormKey() {
  return [
    '#X-Amz-Target=ComprehendMedical_20181030.InferRxNorm',
    '/#X-Amz-Target=ComprehendMedical_20181030.InferRxNorm',
    'POST',
  ] as const
}

export function usePostXAmzTargetComprehendMedical20181030InferRxNorm<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ComprehendMedical_20181030.InferRxNorm']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=ComprehendMedical_20181030.InferRxNorm']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.InferRxNorm']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.InferRxNorm']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetComprehendMedical20181030InferRxNormKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.InferRxNorm']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.InferRxNorm']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.InferRxNorm']['post']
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
              (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.InferRxNorm']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.InferRxNorm']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=ComprehendMedical_20181030.InferRxNorm'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetComprehendMedical20181030InferSNOMEDCTKey() {
  return [
    '#X-Amz-Target=ComprehendMedical_20181030.InferSNOMEDCT',
    '/#X-Amz-Target=ComprehendMedical_20181030.InferSNOMEDCT',
    'POST',
  ] as const
}

export function usePostXAmzTargetComprehendMedical20181030InferSNOMEDCT<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ComprehendMedical_20181030.InferSNOMEDCT']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.InferSNOMEDCT']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.InferSNOMEDCT']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.InferSNOMEDCT']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetComprehendMedical20181030InferSNOMEDCTKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.InferSNOMEDCT']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.InferSNOMEDCT']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.InferSNOMEDCT']['post']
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
              (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.InferSNOMEDCT']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.InferSNOMEDCT']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=ComprehendMedical_20181030.InferSNOMEDCT'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetComprehendMedical20181030ListEntitiesDetectionV2JobsKey() {
  return [
    '#X-Amz-Target=ComprehendMedical_20181030.ListEntitiesDetectionV2Jobs',
    '/#X-Amz-Target=ComprehendMedical_20181030.ListEntitiesDetectionV2Jobs',
    'POST',
  ] as const
}

export function usePostXAmzTargetComprehendMedical20181030ListEntitiesDetectionV2Jobs<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.ListEntitiesDetectionV2Jobs']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.ListEntitiesDetectionV2Jobs']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.ListEntitiesDetectionV2Jobs']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.ListEntitiesDetectionV2Jobs']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetComprehendMedical20181030ListEntitiesDetectionV2JobsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.ListEntitiesDetectionV2Jobs']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.ListEntitiesDetectionV2Jobs']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.ListEntitiesDetectionV2Jobs']['post']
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
              (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.ListEntitiesDetectionV2Jobs']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.ListEntitiesDetectionV2Jobs']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=ComprehendMedical_20181030.ListEntitiesDetectionV2Jobs'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetComprehendMedical20181030ListICD10CMInferenceJobsKey() {
  return [
    '#X-Amz-Target=ComprehendMedical_20181030.ListICD10CMInferenceJobs',
    '/#X-Amz-Target=ComprehendMedical_20181030.ListICD10CMInferenceJobs',
    'POST',
  ] as const
}

export function usePostXAmzTargetComprehendMedical20181030ListICD10CMInferenceJobs<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.ListICD10CMInferenceJobs']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.ListICD10CMInferenceJobs']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.ListICD10CMInferenceJobs']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.ListICD10CMInferenceJobs']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetComprehendMedical20181030ListICD10CMInferenceJobsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.ListICD10CMInferenceJobs']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.ListICD10CMInferenceJobs']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.ListICD10CMInferenceJobs']['post']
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
              (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.ListICD10CMInferenceJobs']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.ListICD10CMInferenceJobs']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=ComprehendMedical_20181030.ListICD10CMInferenceJobs'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetComprehendMedical20181030ListPHIDetectionJobsKey() {
  return [
    '#X-Amz-Target=ComprehendMedical_20181030.ListPHIDetectionJobs',
    '/#X-Amz-Target=ComprehendMedical_20181030.ListPHIDetectionJobs',
    'POST',
  ] as const
}

export function usePostXAmzTargetComprehendMedical20181030ListPHIDetectionJobs<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.ListPHIDetectionJobs']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.ListPHIDetectionJobs']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.ListPHIDetectionJobs']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.ListPHIDetectionJobs']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetComprehendMedical20181030ListPHIDetectionJobsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.ListPHIDetectionJobs']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.ListPHIDetectionJobs']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.ListPHIDetectionJobs']['post']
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
              (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.ListPHIDetectionJobs']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.ListPHIDetectionJobs']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=ComprehendMedical_20181030.ListPHIDetectionJobs'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetComprehendMedical20181030ListRxNormInferenceJobsKey() {
  return [
    '#X-Amz-Target=ComprehendMedical_20181030.ListRxNormInferenceJobs',
    '/#X-Amz-Target=ComprehendMedical_20181030.ListRxNormInferenceJobs',
    'POST',
  ] as const
}

export function usePostXAmzTargetComprehendMedical20181030ListRxNormInferenceJobs<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.ListRxNormInferenceJobs']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.ListRxNormInferenceJobs']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.ListRxNormInferenceJobs']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.ListRxNormInferenceJobs']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetComprehendMedical20181030ListRxNormInferenceJobsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.ListRxNormInferenceJobs']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.ListRxNormInferenceJobs']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.ListRxNormInferenceJobs']['post']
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
              (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.ListRxNormInferenceJobs']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.ListRxNormInferenceJobs']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=ComprehendMedical_20181030.ListRxNormInferenceJobs'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetComprehendMedical20181030ListSNOMEDCTInferenceJobsKey() {
  return [
    '#X-Amz-Target=ComprehendMedical_20181030.ListSNOMEDCTInferenceJobs',
    '/#X-Amz-Target=ComprehendMedical_20181030.ListSNOMEDCTInferenceJobs',
    'POST',
  ] as const
}

export function usePostXAmzTargetComprehendMedical20181030ListSNOMEDCTInferenceJobs<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.ListSNOMEDCTInferenceJobs']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.ListSNOMEDCTInferenceJobs']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.ListSNOMEDCTInferenceJobs']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.ListSNOMEDCTInferenceJobs']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetComprehendMedical20181030ListSNOMEDCTInferenceJobsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.ListSNOMEDCTInferenceJobs']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.ListSNOMEDCTInferenceJobs']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.ListSNOMEDCTInferenceJobs']['post']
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
              (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.ListSNOMEDCTInferenceJobs']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.ListSNOMEDCTInferenceJobs']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=ComprehendMedical_20181030.ListSNOMEDCTInferenceJobs'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetComprehendMedical20181030StartEntitiesDetectionV2JobKey() {
  return [
    '#X-Amz-Target=ComprehendMedical_20181030.StartEntitiesDetectionV2Job',
    '/#X-Amz-Target=ComprehendMedical_20181030.StartEntitiesDetectionV2Job',
    'POST',
  ] as const
}

export function usePostXAmzTargetComprehendMedical20181030StartEntitiesDetectionV2Job<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StartEntitiesDetectionV2Job']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StartEntitiesDetectionV2Job']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StartEntitiesDetectionV2Job']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StartEntitiesDetectionV2Job']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetComprehendMedical20181030StartEntitiesDetectionV2JobKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StartEntitiesDetectionV2Job']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StartEntitiesDetectionV2Job']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StartEntitiesDetectionV2Job']['post']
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
              (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StartEntitiesDetectionV2Job']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StartEntitiesDetectionV2Job']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=ComprehendMedical_20181030.StartEntitiesDetectionV2Job'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetComprehendMedical20181030StartICD10CMInferenceJobKey() {
  return [
    '#X-Amz-Target=ComprehendMedical_20181030.StartICD10CMInferenceJob',
    '/#X-Amz-Target=ComprehendMedical_20181030.StartICD10CMInferenceJob',
    'POST',
  ] as const
}

export function usePostXAmzTargetComprehendMedical20181030StartICD10CMInferenceJob<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StartICD10CMInferenceJob']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StartICD10CMInferenceJob']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StartICD10CMInferenceJob']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StartICD10CMInferenceJob']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetComprehendMedical20181030StartICD10CMInferenceJobKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StartICD10CMInferenceJob']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StartICD10CMInferenceJob']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StartICD10CMInferenceJob']['post']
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
              (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StartICD10CMInferenceJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StartICD10CMInferenceJob']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=ComprehendMedical_20181030.StartICD10CMInferenceJob'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetComprehendMedical20181030StartPHIDetectionJobKey() {
  return [
    '#X-Amz-Target=ComprehendMedical_20181030.StartPHIDetectionJob',
    '/#X-Amz-Target=ComprehendMedical_20181030.StartPHIDetectionJob',
    'POST',
  ] as const
}

export function usePostXAmzTargetComprehendMedical20181030StartPHIDetectionJob<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StartPHIDetectionJob']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StartPHIDetectionJob']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StartPHIDetectionJob']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StartPHIDetectionJob']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetComprehendMedical20181030StartPHIDetectionJobKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StartPHIDetectionJob']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StartPHIDetectionJob']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StartPHIDetectionJob']['post']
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
              (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StartPHIDetectionJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StartPHIDetectionJob']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=ComprehendMedical_20181030.StartPHIDetectionJob'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetComprehendMedical20181030StartRxNormInferenceJobKey() {
  return [
    '#X-Amz-Target=ComprehendMedical_20181030.StartRxNormInferenceJob',
    '/#X-Amz-Target=ComprehendMedical_20181030.StartRxNormInferenceJob',
    'POST',
  ] as const
}

export function usePostXAmzTargetComprehendMedical20181030StartRxNormInferenceJob<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StartRxNormInferenceJob']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StartRxNormInferenceJob']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StartRxNormInferenceJob']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StartRxNormInferenceJob']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetComprehendMedical20181030StartRxNormInferenceJobKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StartRxNormInferenceJob']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StartRxNormInferenceJob']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StartRxNormInferenceJob']['post']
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
              (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StartRxNormInferenceJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StartRxNormInferenceJob']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=ComprehendMedical_20181030.StartRxNormInferenceJob'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetComprehendMedical20181030StartSNOMEDCTInferenceJobKey() {
  return [
    '#X-Amz-Target=ComprehendMedical_20181030.StartSNOMEDCTInferenceJob',
    '/#X-Amz-Target=ComprehendMedical_20181030.StartSNOMEDCTInferenceJob',
    'POST',
  ] as const
}

export function usePostXAmzTargetComprehendMedical20181030StartSNOMEDCTInferenceJob<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StartSNOMEDCTInferenceJob']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StartSNOMEDCTInferenceJob']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StartSNOMEDCTInferenceJob']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StartSNOMEDCTInferenceJob']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetComprehendMedical20181030StartSNOMEDCTInferenceJobKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StartSNOMEDCTInferenceJob']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StartSNOMEDCTInferenceJob']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StartSNOMEDCTInferenceJob']['post']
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
              (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StartSNOMEDCTInferenceJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StartSNOMEDCTInferenceJob']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=ComprehendMedical_20181030.StartSNOMEDCTInferenceJob'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetComprehendMedical20181030StopEntitiesDetectionV2JobKey() {
  return [
    '#X-Amz-Target=ComprehendMedical_20181030.StopEntitiesDetectionV2Job',
    '/#X-Amz-Target=ComprehendMedical_20181030.StopEntitiesDetectionV2Job',
    'POST',
  ] as const
}

export function usePostXAmzTargetComprehendMedical20181030StopEntitiesDetectionV2Job<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StopEntitiesDetectionV2Job']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StopEntitiesDetectionV2Job']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StopEntitiesDetectionV2Job']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StopEntitiesDetectionV2Job']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetComprehendMedical20181030StopEntitiesDetectionV2JobKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StopEntitiesDetectionV2Job']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StopEntitiesDetectionV2Job']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StopEntitiesDetectionV2Job']['post']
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
              (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StopEntitiesDetectionV2Job']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StopEntitiesDetectionV2Job']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=ComprehendMedical_20181030.StopEntitiesDetectionV2Job'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetComprehendMedical20181030StopICD10CMInferenceJobKey() {
  return [
    '#X-Amz-Target=ComprehendMedical_20181030.StopICD10CMInferenceJob',
    '/#X-Amz-Target=ComprehendMedical_20181030.StopICD10CMInferenceJob',
    'POST',
  ] as const
}

export function usePostXAmzTargetComprehendMedical20181030StopICD10CMInferenceJob<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StopICD10CMInferenceJob']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StopICD10CMInferenceJob']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StopICD10CMInferenceJob']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StopICD10CMInferenceJob']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetComprehendMedical20181030StopICD10CMInferenceJobKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StopICD10CMInferenceJob']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StopICD10CMInferenceJob']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StopICD10CMInferenceJob']['post']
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
              (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StopICD10CMInferenceJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StopICD10CMInferenceJob']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=ComprehendMedical_20181030.StopICD10CMInferenceJob'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetComprehendMedical20181030StopPHIDetectionJobKey() {
  return [
    '#X-Amz-Target=ComprehendMedical_20181030.StopPHIDetectionJob',
    '/#X-Amz-Target=ComprehendMedical_20181030.StopPHIDetectionJob',
    'POST',
  ] as const
}

export function usePostXAmzTargetComprehendMedical20181030StopPHIDetectionJob<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StopPHIDetectionJob']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StopPHIDetectionJob']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StopPHIDetectionJob']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StopPHIDetectionJob']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetComprehendMedical20181030StopPHIDetectionJobKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StopPHIDetectionJob']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StopPHIDetectionJob']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StopPHIDetectionJob']['post']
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
              (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StopPHIDetectionJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StopPHIDetectionJob']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=ComprehendMedical_20181030.StopPHIDetectionJob'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetComprehendMedical20181030StopRxNormInferenceJobKey() {
  return [
    '#X-Amz-Target=ComprehendMedical_20181030.StopRxNormInferenceJob',
    '/#X-Amz-Target=ComprehendMedical_20181030.StopRxNormInferenceJob',
    'POST',
  ] as const
}

export function usePostXAmzTargetComprehendMedical20181030StopRxNormInferenceJob<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StopRxNormInferenceJob']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StopRxNormInferenceJob']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StopRxNormInferenceJob']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StopRxNormInferenceJob']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetComprehendMedical20181030StopRxNormInferenceJobKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StopRxNormInferenceJob']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StopRxNormInferenceJob']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StopRxNormInferenceJob']['post']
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
              (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StopRxNormInferenceJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StopRxNormInferenceJob']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=ComprehendMedical_20181030.StopRxNormInferenceJob'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetComprehendMedical20181030StopSNOMEDCTInferenceJobKey() {
  return [
    '#X-Amz-Target=ComprehendMedical_20181030.StopSNOMEDCTInferenceJob',
    '/#X-Amz-Target=ComprehendMedical_20181030.StopSNOMEDCTInferenceJob',
    'POST',
  ] as const
}

export function usePostXAmzTargetComprehendMedical20181030StopSNOMEDCTInferenceJob<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StopSNOMEDCTInferenceJob']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StopSNOMEDCTInferenceJob']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StopSNOMEDCTInferenceJob']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StopSNOMEDCTInferenceJob']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetComprehendMedical20181030StopSNOMEDCTInferenceJobKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StopSNOMEDCTInferenceJob']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StopSNOMEDCTInferenceJob']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StopSNOMEDCTInferenceJob']['post']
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
              (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StopSNOMEDCTInferenceJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StopSNOMEDCTInferenceJob']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=ComprehendMedical_20181030.StopSNOMEDCTInferenceJob'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
