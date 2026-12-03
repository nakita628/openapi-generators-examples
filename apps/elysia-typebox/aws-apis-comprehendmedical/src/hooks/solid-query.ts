import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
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

export function getPostXAmzTargetComprehendMedical20181030DescribeEntitiesDetectionV2JobMutationKey() {
  return [
    '#X-Amz-Target=ComprehendMedical_20181030.DescribeEntitiesDetectionV2Job',
    '/#X-Amz-Target=ComprehendMedical_20181030.DescribeEntitiesDetectionV2Job',
    'POST',
  ] as const
}

export function getPostXAmzTargetComprehendMedical20181030DescribeEntitiesDetectionV2JobMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.DescribeEntitiesDetectionV2Job']['post']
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
          (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.DescribeEntitiesDetectionV2Job']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.DescribeEntitiesDetectionV2Job']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.DescribeEntitiesDetectionV2Job']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetComprehendMedical20181030DescribeEntitiesDetectionV2JobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=ComprehendMedical_20181030.DescribeEntitiesDetectionV2Job'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetComprehendMedical20181030DescribeEntitiesDetectionV2Job<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.DescribeEntitiesDetectionV2Job']['post']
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
                (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.DescribeEntitiesDetectionV2Job']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.DescribeEntitiesDetectionV2Job']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.DescribeEntitiesDetectionV2Job']['post']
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
      getPostXAmzTargetComprehendMedical20181030DescribeEntitiesDetectionV2JobMutationOptions<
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

export function getPostXAmzTargetComprehendMedical20181030DescribeICD10CMInferenceJobMutationKey() {
  return [
    '#X-Amz-Target=ComprehendMedical_20181030.DescribeICD10CMInferenceJob',
    '/#X-Amz-Target=ComprehendMedical_20181030.DescribeICD10CMInferenceJob',
    'POST',
  ] as const
}

export function getPostXAmzTargetComprehendMedical20181030DescribeICD10CMInferenceJobMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.DescribeICD10CMInferenceJob']['post']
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
          (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.DescribeICD10CMInferenceJob']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.DescribeICD10CMInferenceJob']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.DescribeICD10CMInferenceJob']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetComprehendMedical20181030DescribeICD10CMInferenceJobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=ComprehendMedical_20181030.DescribeICD10CMInferenceJob'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetComprehendMedical20181030DescribeICD10CMInferenceJob<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.DescribeICD10CMInferenceJob']['post']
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
                (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.DescribeICD10CMInferenceJob']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.DescribeICD10CMInferenceJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.DescribeICD10CMInferenceJob']['post']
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
      getPostXAmzTargetComprehendMedical20181030DescribeICD10CMInferenceJobMutationOptions<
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

export function getPostXAmzTargetComprehendMedical20181030DescribePHIDetectionJobMutationKey() {
  return [
    '#X-Amz-Target=ComprehendMedical_20181030.DescribePHIDetectionJob',
    '/#X-Amz-Target=ComprehendMedical_20181030.DescribePHIDetectionJob',
    'POST',
  ] as const
}

export function getPostXAmzTargetComprehendMedical20181030DescribePHIDetectionJobMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.DescribePHIDetectionJob']['post']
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
          (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.DescribePHIDetectionJob']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.DescribePHIDetectionJob']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.DescribePHIDetectionJob']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetComprehendMedical20181030DescribePHIDetectionJobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=ComprehendMedical_20181030.DescribePHIDetectionJob'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetComprehendMedical20181030DescribePHIDetectionJob<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.DescribePHIDetectionJob']['post']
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
                (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.DescribePHIDetectionJob']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.DescribePHIDetectionJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.DescribePHIDetectionJob']['post']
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
      getPostXAmzTargetComprehendMedical20181030DescribePHIDetectionJobMutationOptions<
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

export function getPostXAmzTargetComprehendMedical20181030DescribeRxNormInferenceJobMutationKey() {
  return [
    '#X-Amz-Target=ComprehendMedical_20181030.DescribeRxNormInferenceJob',
    '/#X-Amz-Target=ComprehendMedical_20181030.DescribeRxNormInferenceJob',
    'POST',
  ] as const
}

export function getPostXAmzTargetComprehendMedical20181030DescribeRxNormInferenceJobMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.DescribeRxNormInferenceJob']['post']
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
          (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.DescribeRxNormInferenceJob']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.DescribeRxNormInferenceJob']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.DescribeRxNormInferenceJob']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetComprehendMedical20181030DescribeRxNormInferenceJobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=ComprehendMedical_20181030.DescribeRxNormInferenceJob'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetComprehendMedical20181030DescribeRxNormInferenceJob<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.DescribeRxNormInferenceJob']['post']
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
                (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.DescribeRxNormInferenceJob']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.DescribeRxNormInferenceJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.DescribeRxNormInferenceJob']['post']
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
      getPostXAmzTargetComprehendMedical20181030DescribeRxNormInferenceJobMutationOptions<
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

export function getPostXAmzTargetComprehendMedical20181030DescribeSNOMEDCTInferenceJobMutationKey() {
  return [
    '#X-Amz-Target=ComprehendMedical_20181030.DescribeSNOMEDCTInferenceJob',
    '/#X-Amz-Target=ComprehendMedical_20181030.DescribeSNOMEDCTInferenceJob',
    'POST',
  ] as const
}

export function getPostXAmzTargetComprehendMedical20181030DescribeSNOMEDCTInferenceJobMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.DescribeSNOMEDCTInferenceJob']['post']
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
          (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.DescribeSNOMEDCTInferenceJob']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.DescribeSNOMEDCTInferenceJob']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.DescribeSNOMEDCTInferenceJob']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetComprehendMedical20181030DescribeSNOMEDCTInferenceJobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=ComprehendMedical_20181030.DescribeSNOMEDCTInferenceJob'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetComprehendMedical20181030DescribeSNOMEDCTInferenceJob<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.DescribeSNOMEDCTInferenceJob']['post']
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
                (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.DescribeSNOMEDCTInferenceJob']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.DescribeSNOMEDCTInferenceJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.DescribeSNOMEDCTInferenceJob']['post']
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
      getPostXAmzTargetComprehendMedical20181030DescribeSNOMEDCTInferenceJobMutationOptions<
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

export function getPostXAmzTargetComprehendMedical20181030DetectEntitiesMutationKey() {
  return [
    '#X-Amz-Target=ComprehendMedical_20181030.DetectEntities',
    '/#X-Amz-Target=ComprehendMedical_20181030.DetectEntities',
    'POST',
  ] as const
}

export function getPostXAmzTargetComprehendMedical20181030DetectEntitiesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ComprehendMedical_20181030.DetectEntities']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.DetectEntities']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.DetectEntities']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.DetectEntities']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetComprehendMedical20181030DetectEntitiesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=ComprehendMedical_20181030.DetectEntities'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetComprehendMedical20181030DetectEntities<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ComprehendMedical_20181030.DetectEntities']['post']>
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
                (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.DetectEntities']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.DetectEntities']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.DetectEntities']['post']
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
      getPostXAmzTargetComprehendMedical20181030DetectEntitiesMutationOptions<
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

export function getPostXAmzTargetComprehendMedical20181030DetectEntitiesV2MutationKey() {
  return [
    '#X-Amz-Target=ComprehendMedical_20181030.DetectEntitiesV2',
    '/#X-Amz-Target=ComprehendMedical_20181030.DetectEntitiesV2',
    'POST',
  ] as const
}

export function getPostXAmzTargetComprehendMedical20181030DetectEntitiesV2MutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.DetectEntitiesV2']['post']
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
          (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.DetectEntitiesV2']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.DetectEntitiesV2']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.DetectEntitiesV2']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetComprehendMedical20181030DetectEntitiesV2MutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=ComprehendMedical_20181030.DetectEntitiesV2'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetComprehendMedical20181030DetectEntitiesV2<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.DetectEntitiesV2']['post']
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
                (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.DetectEntitiesV2']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.DetectEntitiesV2']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.DetectEntitiesV2']['post']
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
      getPostXAmzTargetComprehendMedical20181030DetectEntitiesV2MutationOptions<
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

export function getPostXAmzTargetComprehendMedical20181030DetectPHIMutationKey() {
  return [
    '#X-Amz-Target=ComprehendMedical_20181030.DetectPHI',
    '/#X-Amz-Target=ComprehendMedical_20181030.DetectPHI',
    'POST',
  ] as const
}

export function getPostXAmzTargetComprehendMedical20181030DetectPHIMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ComprehendMedical_20181030.DetectPHI']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=ComprehendMedical_20181030.DetectPHI']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.DetectPHI']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.DetectPHI']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetComprehendMedical20181030DetectPHIMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=ComprehendMedical_20181030.DetectPHI'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetComprehendMedical20181030DetectPHI<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ComprehendMedical_20181030.DetectPHI']['post']>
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
                (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.DetectPHI']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.DetectPHI']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.DetectPHI']['post']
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
    const mutationDefaults = getPostXAmzTargetComprehendMedical20181030DetectPHIMutationOptions<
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

export function getPostXAmzTargetComprehendMedical20181030InferICD10CMMutationKey() {
  return [
    '#X-Amz-Target=ComprehendMedical_20181030.InferICD10CM',
    '/#X-Amz-Target=ComprehendMedical_20181030.InferICD10CM',
    'POST',
  ] as const
}

export function getPostXAmzTargetComprehendMedical20181030InferICD10CMMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ComprehendMedical_20181030.InferICD10CM']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=ComprehendMedical_20181030.InferICD10CM']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.InferICD10CM']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.InferICD10CM']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetComprehendMedical20181030InferICD10CMMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=ComprehendMedical_20181030.InferICD10CM'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetComprehendMedical20181030InferICD10CM<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ComprehendMedical_20181030.InferICD10CM']['post']>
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
                (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.InferICD10CM']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.InferICD10CM']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.InferICD10CM']['post']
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
    const mutationDefaults = getPostXAmzTargetComprehendMedical20181030InferICD10CMMutationOptions<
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

export function getPostXAmzTargetComprehendMedical20181030InferRxNormMutationKey() {
  return [
    '#X-Amz-Target=ComprehendMedical_20181030.InferRxNorm',
    '/#X-Amz-Target=ComprehendMedical_20181030.InferRxNorm',
    'POST',
  ] as const
}

export function getPostXAmzTargetComprehendMedical20181030InferRxNormMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ComprehendMedical_20181030.InferRxNorm']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=ComprehendMedical_20181030.InferRxNorm']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.InferRxNorm']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.InferRxNorm']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetComprehendMedical20181030InferRxNormMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=ComprehendMedical_20181030.InferRxNorm'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetComprehendMedical20181030InferRxNorm<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ComprehendMedical_20181030.InferRxNorm']['post']>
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
                (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.InferRxNorm']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.InferRxNorm']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.InferRxNorm']['post']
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
    const mutationDefaults = getPostXAmzTargetComprehendMedical20181030InferRxNormMutationOptions<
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

export function getPostXAmzTargetComprehendMedical20181030InferSNOMEDCTMutationKey() {
  return [
    '#X-Amz-Target=ComprehendMedical_20181030.InferSNOMEDCT',
    '/#X-Amz-Target=ComprehendMedical_20181030.InferSNOMEDCT',
    'POST',
  ] as const
}

export function getPostXAmzTargetComprehendMedical20181030InferSNOMEDCTMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ComprehendMedical_20181030.InferSNOMEDCT']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.InferSNOMEDCT']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.InferSNOMEDCT']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.InferSNOMEDCT']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetComprehendMedical20181030InferSNOMEDCTMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=ComprehendMedical_20181030.InferSNOMEDCT'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetComprehendMedical20181030InferSNOMEDCT<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ComprehendMedical_20181030.InferSNOMEDCT']['post']>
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
                (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.InferSNOMEDCT']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.InferSNOMEDCT']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.InferSNOMEDCT']['post']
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
    const mutationDefaults = getPostXAmzTargetComprehendMedical20181030InferSNOMEDCTMutationOptions<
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

export function getPostXAmzTargetComprehendMedical20181030ListEntitiesDetectionV2JobsMutationKey() {
  return [
    '#X-Amz-Target=ComprehendMedical_20181030.ListEntitiesDetectionV2Jobs',
    '/#X-Amz-Target=ComprehendMedical_20181030.ListEntitiesDetectionV2Jobs',
    'POST',
  ] as const
}

export function getPostXAmzTargetComprehendMedical20181030ListEntitiesDetectionV2JobsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.ListEntitiesDetectionV2Jobs']['post']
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
          (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.ListEntitiesDetectionV2Jobs']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.ListEntitiesDetectionV2Jobs']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.ListEntitiesDetectionV2Jobs']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetComprehendMedical20181030ListEntitiesDetectionV2JobsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=ComprehendMedical_20181030.ListEntitiesDetectionV2Jobs'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetComprehendMedical20181030ListEntitiesDetectionV2Jobs<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.ListEntitiesDetectionV2Jobs']['post']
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
                (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.ListEntitiesDetectionV2Jobs']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.ListEntitiesDetectionV2Jobs']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.ListEntitiesDetectionV2Jobs']['post']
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
      getPostXAmzTargetComprehendMedical20181030ListEntitiesDetectionV2JobsMutationOptions<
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

export function getPostXAmzTargetComprehendMedical20181030ListICD10CMInferenceJobsMutationKey() {
  return [
    '#X-Amz-Target=ComprehendMedical_20181030.ListICD10CMInferenceJobs',
    '/#X-Amz-Target=ComprehendMedical_20181030.ListICD10CMInferenceJobs',
    'POST',
  ] as const
}

export function getPostXAmzTargetComprehendMedical20181030ListICD10CMInferenceJobsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.ListICD10CMInferenceJobs']['post']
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
          (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.ListICD10CMInferenceJobs']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.ListICD10CMInferenceJobs']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.ListICD10CMInferenceJobs']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetComprehendMedical20181030ListICD10CMInferenceJobsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=ComprehendMedical_20181030.ListICD10CMInferenceJobs'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetComprehendMedical20181030ListICD10CMInferenceJobs<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.ListICD10CMInferenceJobs']['post']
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
                (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.ListICD10CMInferenceJobs']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.ListICD10CMInferenceJobs']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.ListICD10CMInferenceJobs']['post']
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
      getPostXAmzTargetComprehendMedical20181030ListICD10CMInferenceJobsMutationOptions<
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

export function getPostXAmzTargetComprehendMedical20181030ListPHIDetectionJobsMutationKey() {
  return [
    '#X-Amz-Target=ComprehendMedical_20181030.ListPHIDetectionJobs',
    '/#X-Amz-Target=ComprehendMedical_20181030.ListPHIDetectionJobs',
    'POST',
  ] as const
}

export function getPostXAmzTargetComprehendMedical20181030ListPHIDetectionJobsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.ListPHIDetectionJobs']['post']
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
          (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.ListPHIDetectionJobs']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.ListPHIDetectionJobs']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.ListPHIDetectionJobs']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetComprehendMedical20181030ListPHIDetectionJobsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=ComprehendMedical_20181030.ListPHIDetectionJobs'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetComprehendMedical20181030ListPHIDetectionJobs<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.ListPHIDetectionJobs']['post']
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
                (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.ListPHIDetectionJobs']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.ListPHIDetectionJobs']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.ListPHIDetectionJobs']['post']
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
      getPostXAmzTargetComprehendMedical20181030ListPHIDetectionJobsMutationOptions<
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

export function getPostXAmzTargetComprehendMedical20181030ListRxNormInferenceJobsMutationKey() {
  return [
    '#X-Amz-Target=ComprehendMedical_20181030.ListRxNormInferenceJobs',
    '/#X-Amz-Target=ComprehendMedical_20181030.ListRxNormInferenceJobs',
    'POST',
  ] as const
}

export function getPostXAmzTargetComprehendMedical20181030ListRxNormInferenceJobsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.ListRxNormInferenceJobs']['post']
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
          (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.ListRxNormInferenceJobs']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.ListRxNormInferenceJobs']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.ListRxNormInferenceJobs']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetComprehendMedical20181030ListRxNormInferenceJobsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=ComprehendMedical_20181030.ListRxNormInferenceJobs'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetComprehendMedical20181030ListRxNormInferenceJobs<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.ListRxNormInferenceJobs']['post']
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
                (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.ListRxNormInferenceJobs']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.ListRxNormInferenceJobs']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.ListRxNormInferenceJobs']['post']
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
      getPostXAmzTargetComprehendMedical20181030ListRxNormInferenceJobsMutationOptions<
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

export function getPostXAmzTargetComprehendMedical20181030ListSNOMEDCTInferenceJobsMutationKey() {
  return [
    '#X-Amz-Target=ComprehendMedical_20181030.ListSNOMEDCTInferenceJobs',
    '/#X-Amz-Target=ComprehendMedical_20181030.ListSNOMEDCTInferenceJobs',
    'POST',
  ] as const
}

export function getPostXAmzTargetComprehendMedical20181030ListSNOMEDCTInferenceJobsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.ListSNOMEDCTInferenceJobs']['post']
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
          (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.ListSNOMEDCTInferenceJobs']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.ListSNOMEDCTInferenceJobs']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.ListSNOMEDCTInferenceJobs']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetComprehendMedical20181030ListSNOMEDCTInferenceJobsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=ComprehendMedical_20181030.ListSNOMEDCTInferenceJobs'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetComprehendMedical20181030ListSNOMEDCTInferenceJobs<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.ListSNOMEDCTInferenceJobs']['post']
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
                (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.ListSNOMEDCTInferenceJobs']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.ListSNOMEDCTInferenceJobs']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.ListSNOMEDCTInferenceJobs']['post']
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
      getPostXAmzTargetComprehendMedical20181030ListSNOMEDCTInferenceJobsMutationOptions<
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

export function getPostXAmzTargetComprehendMedical20181030StartEntitiesDetectionV2JobMutationKey() {
  return [
    '#X-Amz-Target=ComprehendMedical_20181030.StartEntitiesDetectionV2Job',
    '/#X-Amz-Target=ComprehendMedical_20181030.StartEntitiesDetectionV2Job',
    'POST',
  ] as const
}

export function getPostXAmzTargetComprehendMedical20181030StartEntitiesDetectionV2JobMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StartEntitiesDetectionV2Job']['post']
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
          (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StartEntitiesDetectionV2Job']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StartEntitiesDetectionV2Job']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StartEntitiesDetectionV2Job']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetComprehendMedical20181030StartEntitiesDetectionV2JobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=ComprehendMedical_20181030.StartEntitiesDetectionV2Job'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetComprehendMedical20181030StartEntitiesDetectionV2Job<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StartEntitiesDetectionV2Job']['post']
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
                (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StartEntitiesDetectionV2Job']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StartEntitiesDetectionV2Job']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StartEntitiesDetectionV2Job']['post']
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
      getPostXAmzTargetComprehendMedical20181030StartEntitiesDetectionV2JobMutationOptions<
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

export function getPostXAmzTargetComprehendMedical20181030StartICD10CMInferenceJobMutationKey() {
  return [
    '#X-Amz-Target=ComprehendMedical_20181030.StartICD10CMInferenceJob',
    '/#X-Amz-Target=ComprehendMedical_20181030.StartICD10CMInferenceJob',
    'POST',
  ] as const
}

export function getPostXAmzTargetComprehendMedical20181030StartICD10CMInferenceJobMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StartICD10CMInferenceJob']['post']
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
          (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StartICD10CMInferenceJob']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StartICD10CMInferenceJob']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StartICD10CMInferenceJob']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetComprehendMedical20181030StartICD10CMInferenceJobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=ComprehendMedical_20181030.StartICD10CMInferenceJob'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetComprehendMedical20181030StartICD10CMInferenceJob<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StartICD10CMInferenceJob']['post']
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
                (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StartICD10CMInferenceJob']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StartICD10CMInferenceJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StartICD10CMInferenceJob']['post']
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
      getPostXAmzTargetComprehendMedical20181030StartICD10CMInferenceJobMutationOptions<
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

export function getPostXAmzTargetComprehendMedical20181030StartPHIDetectionJobMutationKey() {
  return [
    '#X-Amz-Target=ComprehendMedical_20181030.StartPHIDetectionJob',
    '/#X-Amz-Target=ComprehendMedical_20181030.StartPHIDetectionJob',
    'POST',
  ] as const
}

export function getPostXAmzTargetComprehendMedical20181030StartPHIDetectionJobMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StartPHIDetectionJob']['post']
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
          (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StartPHIDetectionJob']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StartPHIDetectionJob']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StartPHIDetectionJob']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetComprehendMedical20181030StartPHIDetectionJobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=ComprehendMedical_20181030.StartPHIDetectionJob'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetComprehendMedical20181030StartPHIDetectionJob<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StartPHIDetectionJob']['post']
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
                (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StartPHIDetectionJob']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StartPHIDetectionJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StartPHIDetectionJob']['post']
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
      getPostXAmzTargetComprehendMedical20181030StartPHIDetectionJobMutationOptions<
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

export function getPostXAmzTargetComprehendMedical20181030StartRxNormInferenceJobMutationKey() {
  return [
    '#X-Amz-Target=ComprehendMedical_20181030.StartRxNormInferenceJob',
    '/#X-Amz-Target=ComprehendMedical_20181030.StartRxNormInferenceJob',
    'POST',
  ] as const
}

export function getPostXAmzTargetComprehendMedical20181030StartRxNormInferenceJobMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StartRxNormInferenceJob']['post']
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
          (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StartRxNormInferenceJob']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StartRxNormInferenceJob']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StartRxNormInferenceJob']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetComprehendMedical20181030StartRxNormInferenceJobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=ComprehendMedical_20181030.StartRxNormInferenceJob'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetComprehendMedical20181030StartRxNormInferenceJob<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StartRxNormInferenceJob']['post']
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
                (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StartRxNormInferenceJob']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StartRxNormInferenceJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StartRxNormInferenceJob']['post']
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
      getPostXAmzTargetComprehendMedical20181030StartRxNormInferenceJobMutationOptions<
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

export function getPostXAmzTargetComprehendMedical20181030StartSNOMEDCTInferenceJobMutationKey() {
  return [
    '#X-Amz-Target=ComprehendMedical_20181030.StartSNOMEDCTInferenceJob',
    '/#X-Amz-Target=ComprehendMedical_20181030.StartSNOMEDCTInferenceJob',
    'POST',
  ] as const
}

export function getPostXAmzTargetComprehendMedical20181030StartSNOMEDCTInferenceJobMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StartSNOMEDCTInferenceJob']['post']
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
          (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StartSNOMEDCTInferenceJob']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StartSNOMEDCTInferenceJob']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StartSNOMEDCTInferenceJob']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetComprehendMedical20181030StartSNOMEDCTInferenceJobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=ComprehendMedical_20181030.StartSNOMEDCTInferenceJob'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetComprehendMedical20181030StartSNOMEDCTInferenceJob<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StartSNOMEDCTInferenceJob']['post']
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
                (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StartSNOMEDCTInferenceJob']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StartSNOMEDCTInferenceJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StartSNOMEDCTInferenceJob']['post']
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
      getPostXAmzTargetComprehendMedical20181030StartSNOMEDCTInferenceJobMutationOptions<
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

export function getPostXAmzTargetComprehendMedical20181030StopEntitiesDetectionV2JobMutationKey() {
  return [
    '#X-Amz-Target=ComprehendMedical_20181030.StopEntitiesDetectionV2Job',
    '/#X-Amz-Target=ComprehendMedical_20181030.StopEntitiesDetectionV2Job',
    'POST',
  ] as const
}

export function getPostXAmzTargetComprehendMedical20181030StopEntitiesDetectionV2JobMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StopEntitiesDetectionV2Job']['post']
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
          (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StopEntitiesDetectionV2Job']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StopEntitiesDetectionV2Job']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StopEntitiesDetectionV2Job']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetComprehendMedical20181030StopEntitiesDetectionV2JobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=ComprehendMedical_20181030.StopEntitiesDetectionV2Job'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetComprehendMedical20181030StopEntitiesDetectionV2Job<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StopEntitiesDetectionV2Job']['post']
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
                (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StopEntitiesDetectionV2Job']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StopEntitiesDetectionV2Job']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StopEntitiesDetectionV2Job']['post']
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
      getPostXAmzTargetComprehendMedical20181030StopEntitiesDetectionV2JobMutationOptions<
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

export function getPostXAmzTargetComprehendMedical20181030StopICD10CMInferenceJobMutationKey() {
  return [
    '#X-Amz-Target=ComprehendMedical_20181030.StopICD10CMInferenceJob',
    '/#X-Amz-Target=ComprehendMedical_20181030.StopICD10CMInferenceJob',
    'POST',
  ] as const
}

export function getPostXAmzTargetComprehendMedical20181030StopICD10CMInferenceJobMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StopICD10CMInferenceJob']['post']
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
          (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StopICD10CMInferenceJob']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StopICD10CMInferenceJob']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StopICD10CMInferenceJob']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetComprehendMedical20181030StopICD10CMInferenceJobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=ComprehendMedical_20181030.StopICD10CMInferenceJob'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetComprehendMedical20181030StopICD10CMInferenceJob<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StopICD10CMInferenceJob']['post']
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
                (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StopICD10CMInferenceJob']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StopICD10CMInferenceJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StopICD10CMInferenceJob']['post']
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
      getPostXAmzTargetComprehendMedical20181030StopICD10CMInferenceJobMutationOptions<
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

export function getPostXAmzTargetComprehendMedical20181030StopPHIDetectionJobMutationKey() {
  return [
    '#X-Amz-Target=ComprehendMedical_20181030.StopPHIDetectionJob',
    '/#X-Amz-Target=ComprehendMedical_20181030.StopPHIDetectionJob',
    'POST',
  ] as const
}

export function getPostXAmzTargetComprehendMedical20181030StopPHIDetectionJobMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StopPHIDetectionJob']['post']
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
          (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StopPHIDetectionJob']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StopPHIDetectionJob']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StopPHIDetectionJob']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetComprehendMedical20181030StopPHIDetectionJobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=ComprehendMedical_20181030.StopPHIDetectionJob'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetComprehendMedical20181030StopPHIDetectionJob<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StopPHIDetectionJob']['post']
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
                (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StopPHIDetectionJob']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StopPHIDetectionJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StopPHIDetectionJob']['post']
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
      getPostXAmzTargetComprehendMedical20181030StopPHIDetectionJobMutationOptions<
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

export function getPostXAmzTargetComprehendMedical20181030StopRxNormInferenceJobMutationKey() {
  return [
    '#X-Amz-Target=ComprehendMedical_20181030.StopRxNormInferenceJob',
    '/#X-Amz-Target=ComprehendMedical_20181030.StopRxNormInferenceJob',
    'POST',
  ] as const
}

export function getPostXAmzTargetComprehendMedical20181030StopRxNormInferenceJobMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StopRxNormInferenceJob']['post']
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
          (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StopRxNormInferenceJob']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StopRxNormInferenceJob']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StopRxNormInferenceJob']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetComprehendMedical20181030StopRxNormInferenceJobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=ComprehendMedical_20181030.StopRxNormInferenceJob'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetComprehendMedical20181030StopRxNormInferenceJob<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StopRxNormInferenceJob']['post']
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
                (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StopRxNormInferenceJob']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StopRxNormInferenceJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StopRxNormInferenceJob']['post']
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
      getPostXAmzTargetComprehendMedical20181030StopRxNormInferenceJobMutationOptions<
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

export function getPostXAmzTargetComprehendMedical20181030StopSNOMEDCTInferenceJobMutationKey() {
  return [
    '#X-Amz-Target=ComprehendMedical_20181030.StopSNOMEDCTInferenceJob',
    '/#X-Amz-Target=ComprehendMedical_20181030.StopSNOMEDCTInferenceJob',
    'POST',
  ] as const
}

export function getPostXAmzTargetComprehendMedical20181030StopSNOMEDCTInferenceJobMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StopSNOMEDCTInferenceJob']['post']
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
          (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StopSNOMEDCTInferenceJob']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StopSNOMEDCTInferenceJob']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StopSNOMEDCTInferenceJob']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetComprehendMedical20181030StopSNOMEDCTInferenceJobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=ComprehendMedical_20181030.StopSNOMEDCTInferenceJob'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetComprehendMedical20181030StopSNOMEDCTInferenceJob<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StopSNOMEDCTInferenceJob']['post']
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
                (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StopSNOMEDCTInferenceJob']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StopSNOMEDCTInferenceJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ComprehendMedical_20181030.StopSNOMEDCTInferenceJob']['post']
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
      getPostXAmzTargetComprehendMedical20181030StopSNOMEDCTInferenceJobMutationOptions<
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
