import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getXAmzTargetComputeOptimizerServiceDeleteRecommendationPreferencesKey() {
  return ['#X-Amz-Target=ComputeOptimizerService.DeleteRecommendationPreferences'] as const
}

export function getXAmzTargetComputeOptimizerServiceDescribeRecommendationExportJobsKey() {
  return ['#X-Amz-Target=ComputeOptimizerService.DescribeRecommendationExportJobs'] as const
}

export function getXAmzTargetComputeOptimizerServiceExportAutoScalingGroupRecommendationsKey() {
  return ['#X-Amz-Target=ComputeOptimizerService.ExportAutoScalingGroupRecommendations'] as const
}

export function getXAmzTargetComputeOptimizerServiceExportEBSVolumeRecommendationsKey() {
  return ['#X-Amz-Target=ComputeOptimizerService.ExportEBSVolumeRecommendations'] as const
}

export function getXAmzTargetComputeOptimizerServiceExportEC2InstanceRecommendationsKey() {
  return ['#X-Amz-Target=ComputeOptimizerService.ExportEC2InstanceRecommendations'] as const
}

export function getXAmzTargetComputeOptimizerServiceExportECSServiceRecommendationsKey() {
  return ['#X-Amz-Target=ComputeOptimizerService.ExportECSServiceRecommendations'] as const
}

export function getXAmzTargetComputeOptimizerServiceExportLambdaFunctionRecommendationsKey() {
  return ['#X-Amz-Target=ComputeOptimizerService.ExportLambdaFunctionRecommendations'] as const
}

export function getXAmzTargetComputeOptimizerServiceGetAutoScalingGroupRecommendationsKey() {
  return ['#X-Amz-Target=ComputeOptimizerService.GetAutoScalingGroupRecommendations'] as const
}

export function getXAmzTargetComputeOptimizerServiceGetEBSVolumeRecommendationsKey() {
  return ['#X-Amz-Target=ComputeOptimizerService.GetEBSVolumeRecommendations'] as const
}

export function getXAmzTargetComputeOptimizerServiceGetEC2InstanceRecommendationsKey() {
  return ['#X-Amz-Target=ComputeOptimizerService.GetEC2InstanceRecommendations'] as const
}

export function getXAmzTargetComputeOptimizerServiceGetEC2RecommendationProjectedMetricsKey() {
  return ['#X-Amz-Target=ComputeOptimizerService.GetEC2RecommendationProjectedMetrics'] as const
}

export function getXAmzTargetComputeOptimizerServiceGetECSServiceRecommendationProjectedMetricsKey() {
  return [
    '#X-Amz-Target=ComputeOptimizerService.GetECSServiceRecommendationProjectedMetrics',
  ] as const
}

export function getXAmzTargetComputeOptimizerServiceGetECSServiceRecommendationsKey() {
  return ['#X-Amz-Target=ComputeOptimizerService.GetECSServiceRecommendations'] as const
}

export function getXAmzTargetComputeOptimizerServiceGetEffectiveRecommendationPreferencesKey() {
  return ['#X-Amz-Target=ComputeOptimizerService.GetEffectiveRecommendationPreferences'] as const
}

export function getXAmzTargetComputeOptimizerServiceGetEnrollmentStatusKey() {
  return ['#X-Amz-Target=ComputeOptimizerService.GetEnrollmentStatus'] as const
}

export function getXAmzTargetComputeOptimizerServiceGetEnrollmentStatusesForOrganizationKey() {
  return ['#X-Amz-Target=ComputeOptimizerService.GetEnrollmentStatusesForOrganization'] as const
}

export function getXAmzTargetComputeOptimizerServiceGetLambdaFunctionRecommendationsKey() {
  return ['#X-Amz-Target=ComputeOptimizerService.GetLambdaFunctionRecommendations'] as const
}

export function getXAmzTargetComputeOptimizerServiceGetRecommendationPreferencesKey() {
  return ['#X-Amz-Target=ComputeOptimizerService.GetRecommendationPreferences'] as const
}

export function getXAmzTargetComputeOptimizerServiceGetRecommendationSummariesKey() {
  return ['#X-Amz-Target=ComputeOptimizerService.GetRecommendationSummaries'] as const
}

export function getXAmzTargetComputeOptimizerServicePutRecommendationPreferencesKey() {
  return ['#X-Amz-Target=ComputeOptimizerService.PutRecommendationPreferences'] as const
}

export function getXAmzTargetComputeOptimizerServiceUpdateEnrollmentStatusKey() {
  return ['#X-Amz-Target=ComputeOptimizerService.UpdateEnrollmentStatus'] as const
}

export function getPostXAmzTargetComputeOptimizerServiceDeleteRecommendationPreferencesMutationKey() {
  return [
    '#X-Amz-Target=ComputeOptimizerService.DeleteRecommendationPreferences',
    '/#X-Amz-Target=ComputeOptimizerService.DeleteRecommendationPreferences',
    'POST',
  ] as const
}

export function getPostXAmzTargetComputeOptimizerServiceDeleteRecommendationPreferencesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.DeleteRecommendationPreferences']['post']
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
          (typeof client)['#X-Amz-Target=ComputeOptimizerService.DeleteRecommendationPreferences']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.DeleteRecommendationPreferences']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.DeleteRecommendationPreferences']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetComputeOptimizerServiceDeleteRecommendationPreferencesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=ComputeOptimizerService.DeleteRecommendationPreferences'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetComputeOptimizerServiceDeleteRecommendationPreferences<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.DeleteRecommendationPreferences']['post']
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
                (typeof client)['#X-Amz-Target=ComputeOptimizerService.DeleteRecommendationPreferences']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ComputeOptimizerService.DeleteRecommendationPreferences']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ComputeOptimizerService.DeleteRecommendationPreferences']['post']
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
      getPostXAmzTargetComputeOptimizerServiceDeleteRecommendationPreferencesMutationOptions<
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

export function getPostXAmzTargetComputeOptimizerServiceDescribeRecommendationExportJobsMutationKey() {
  return [
    '#X-Amz-Target=ComputeOptimizerService.DescribeRecommendationExportJobs',
    '/#X-Amz-Target=ComputeOptimizerService.DescribeRecommendationExportJobs',
    'POST',
  ] as const
}

export function getPostXAmzTargetComputeOptimizerServiceDescribeRecommendationExportJobsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.DescribeRecommendationExportJobs']['post']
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
          (typeof client)['#X-Amz-Target=ComputeOptimizerService.DescribeRecommendationExportJobs']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.DescribeRecommendationExportJobs']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.DescribeRecommendationExportJobs']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetComputeOptimizerServiceDescribeRecommendationExportJobsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=ComputeOptimizerService.DescribeRecommendationExportJobs'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetComputeOptimizerServiceDescribeRecommendationExportJobs<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.DescribeRecommendationExportJobs']['post']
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
                (typeof client)['#X-Amz-Target=ComputeOptimizerService.DescribeRecommendationExportJobs']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ComputeOptimizerService.DescribeRecommendationExportJobs']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ComputeOptimizerService.DescribeRecommendationExportJobs']['post']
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
      getPostXAmzTargetComputeOptimizerServiceDescribeRecommendationExportJobsMutationOptions<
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

export function getPostXAmzTargetComputeOptimizerServiceExportAutoScalingGroupRecommendationsMutationKey() {
  return [
    '#X-Amz-Target=ComputeOptimizerService.ExportAutoScalingGroupRecommendations',
    '/#X-Amz-Target=ComputeOptimizerService.ExportAutoScalingGroupRecommendations',
    'POST',
  ] as const
}

export function getPostXAmzTargetComputeOptimizerServiceExportAutoScalingGroupRecommendationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.ExportAutoScalingGroupRecommendations']['post']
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
          (typeof client)['#X-Amz-Target=ComputeOptimizerService.ExportAutoScalingGroupRecommendations']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.ExportAutoScalingGroupRecommendations']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.ExportAutoScalingGroupRecommendations']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetComputeOptimizerServiceExportAutoScalingGroupRecommendationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=ComputeOptimizerService.ExportAutoScalingGroupRecommendations'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetComputeOptimizerServiceExportAutoScalingGroupRecommendations<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.ExportAutoScalingGroupRecommendations']['post']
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
                (typeof client)['#X-Amz-Target=ComputeOptimizerService.ExportAutoScalingGroupRecommendations']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ComputeOptimizerService.ExportAutoScalingGroupRecommendations']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ComputeOptimizerService.ExportAutoScalingGroupRecommendations']['post']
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
      getPostXAmzTargetComputeOptimizerServiceExportAutoScalingGroupRecommendationsMutationOptions<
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

export function getPostXAmzTargetComputeOptimizerServiceExportEBSVolumeRecommendationsMutationKey() {
  return [
    '#X-Amz-Target=ComputeOptimizerService.ExportEBSVolumeRecommendations',
    '/#X-Amz-Target=ComputeOptimizerService.ExportEBSVolumeRecommendations',
    'POST',
  ] as const
}

export function getPostXAmzTargetComputeOptimizerServiceExportEBSVolumeRecommendationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.ExportEBSVolumeRecommendations']['post']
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
          (typeof client)['#X-Amz-Target=ComputeOptimizerService.ExportEBSVolumeRecommendations']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.ExportEBSVolumeRecommendations']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.ExportEBSVolumeRecommendations']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetComputeOptimizerServiceExportEBSVolumeRecommendationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=ComputeOptimizerService.ExportEBSVolumeRecommendations'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetComputeOptimizerServiceExportEBSVolumeRecommendations<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.ExportEBSVolumeRecommendations']['post']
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
                (typeof client)['#X-Amz-Target=ComputeOptimizerService.ExportEBSVolumeRecommendations']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ComputeOptimizerService.ExportEBSVolumeRecommendations']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ComputeOptimizerService.ExportEBSVolumeRecommendations']['post']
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
      getPostXAmzTargetComputeOptimizerServiceExportEBSVolumeRecommendationsMutationOptions<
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

export function getPostXAmzTargetComputeOptimizerServiceExportEC2InstanceRecommendationsMutationKey() {
  return [
    '#X-Amz-Target=ComputeOptimizerService.ExportEC2InstanceRecommendations',
    '/#X-Amz-Target=ComputeOptimizerService.ExportEC2InstanceRecommendations',
    'POST',
  ] as const
}

export function getPostXAmzTargetComputeOptimizerServiceExportEC2InstanceRecommendationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.ExportEC2InstanceRecommendations']['post']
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
          (typeof client)['#X-Amz-Target=ComputeOptimizerService.ExportEC2InstanceRecommendations']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.ExportEC2InstanceRecommendations']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.ExportEC2InstanceRecommendations']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetComputeOptimizerServiceExportEC2InstanceRecommendationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=ComputeOptimizerService.ExportEC2InstanceRecommendations'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetComputeOptimizerServiceExportEC2InstanceRecommendations<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.ExportEC2InstanceRecommendations']['post']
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
                (typeof client)['#X-Amz-Target=ComputeOptimizerService.ExportEC2InstanceRecommendations']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ComputeOptimizerService.ExportEC2InstanceRecommendations']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ComputeOptimizerService.ExportEC2InstanceRecommendations']['post']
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
      getPostXAmzTargetComputeOptimizerServiceExportEC2InstanceRecommendationsMutationOptions<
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

export function getPostXAmzTargetComputeOptimizerServiceExportECSServiceRecommendationsMutationKey() {
  return [
    '#X-Amz-Target=ComputeOptimizerService.ExportECSServiceRecommendations',
    '/#X-Amz-Target=ComputeOptimizerService.ExportECSServiceRecommendations',
    'POST',
  ] as const
}

export function getPostXAmzTargetComputeOptimizerServiceExportECSServiceRecommendationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.ExportECSServiceRecommendations']['post']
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
          (typeof client)['#X-Amz-Target=ComputeOptimizerService.ExportECSServiceRecommendations']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.ExportECSServiceRecommendations']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.ExportECSServiceRecommendations']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetComputeOptimizerServiceExportECSServiceRecommendationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=ComputeOptimizerService.ExportECSServiceRecommendations'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetComputeOptimizerServiceExportECSServiceRecommendations<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.ExportECSServiceRecommendations']['post']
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
                (typeof client)['#X-Amz-Target=ComputeOptimizerService.ExportECSServiceRecommendations']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ComputeOptimizerService.ExportECSServiceRecommendations']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ComputeOptimizerService.ExportECSServiceRecommendations']['post']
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
      getPostXAmzTargetComputeOptimizerServiceExportECSServiceRecommendationsMutationOptions<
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

export function getPostXAmzTargetComputeOptimizerServiceExportLambdaFunctionRecommendationsMutationKey() {
  return [
    '#X-Amz-Target=ComputeOptimizerService.ExportLambdaFunctionRecommendations',
    '/#X-Amz-Target=ComputeOptimizerService.ExportLambdaFunctionRecommendations',
    'POST',
  ] as const
}

export function getPostXAmzTargetComputeOptimizerServiceExportLambdaFunctionRecommendationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.ExportLambdaFunctionRecommendations']['post']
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
          (typeof client)['#X-Amz-Target=ComputeOptimizerService.ExportLambdaFunctionRecommendations']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.ExportLambdaFunctionRecommendations']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.ExportLambdaFunctionRecommendations']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetComputeOptimizerServiceExportLambdaFunctionRecommendationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=ComputeOptimizerService.ExportLambdaFunctionRecommendations'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetComputeOptimizerServiceExportLambdaFunctionRecommendations<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.ExportLambdaFunctionRecommendations']['post']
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
                (typeof client)['#X-Amz-Target=ComputeOptimizerService.ExportLambdaFunctionRecommendations']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ComputeOptimizerService.ExportLambdaFunctionRecommendations']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ComputeOptimizerService.ExportLambdaFunctionRecommendations']['post']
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
      getPostXAmzTargetComputeOptimizerServiceExportLambdaFunctionRecommendationsMutationOptions<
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

export function getPostXAmzTargetComputeOptimizerServiceGetAutoScalingGroupRecommendationsMutationKey() {
  return [
    '#X-Amz-Target=ComputeOptimizerService.GetAutoScalingGroupRecommendations',
    '/#X-Amz-Target=ComputeOptimizerService.GetAutoScalingGroupRecommendations',
    'POST',
  ] as const
}

export function getPostXAmzTargetComputeOptimizerServiceGetAutoScalingGroupRecommendationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetAutoScalingGroupRecommendations']['post']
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
          (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetAutoScalingGroupRecommendations']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetAutoScalingGroupRecommendations']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetAutoScalingGroupRecommendations']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetComputeOptimizerServiceGetAutoScalingGroupRecommendationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=ComputeOptimizerService.GetAutoScalingGroupRecommendations'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetComputeOptimizerServiceGetAutoScalingGroupRecommendations<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetAutoScalingGroupRecommendations']['post']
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
                (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetAutoScalingGroupRecommendations']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetAutoScalingGroupRecommendations']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetAutoScalingGroupRecommendations']['post']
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
      getPostXAmzTargetComputeOptimizerServiceGetAutoScalingGroupRecommendationsMutationOptions<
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

export function getPostXAmzTargetComputeOptimizerServiceGetEBSVolumeRecommendationsMutationKey() {
  return [
    '#X-Amz-Target=ComputeOptimizerService.GetEBSVolumeRecommendations',
    '/#X-Amz-Target=ComputeOptimizerService.GetEBSVolumeRecommendations',
    'POST',
  ] as const
}

export function getPostXAmzTargetComputeOptimizerServiceGetEBSVolumeRecommendationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetEBSVolumeRecommendations']['post']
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
          (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetEBSVolumeRecommendations']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetEBSVolumeRecommendations']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetEBSVolumeRecommendations']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetComputeOptimizerServiceGetEBSVolumeRecommendationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=ComputeOptimizerService.GetEBSVolumeRecommendations'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetComputeOptimizerServiceGetEBSVolumeRecommendations<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetEBSVolumeRecommendations']['post']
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
                (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetEBSVolumeRecommendations']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetEBSVolumeRecommendations']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetEBSVolumeRecommendations']['post']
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
      getPostXAmzTargetComputeOptimizerServiceGetEBSVolumeRecommendationsMutationOptions<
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

export function getPostXAmzTargetComputeOptimizerServiceGetEC2InstanceRecommendationsMutationKey() {
  return [
    '#X-Amz-Target=ComputeOptimizerService.GetEC2InstanceRecommendations',
    '/#X-Amz-Target=ComputeOptimizerService.GetEC2InstanceRecommendations',
    'POST',
  ] as const
}

export function getPostXAmzTargetComputeOptimizerServiceGetEC2InstanceRecommendationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetEC2InstanceRecommendations']['post']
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
          (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetEC2InstanceRecommendations']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetEC2InstanceRecommendations']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetEC2InstanceRecommendations']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetComputeOptimizerServiceGetEC2InstanceRecommendationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=ComputeOptimizerService.GetEC2InstanceRecommendations'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetComputeOptimizerServiceGetEC2InstanceRecommendations<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetEC2InstanceRecommendations']['post']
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
                (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetEC2InstanceRecommendations']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetEC2InstanceRecommendations']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetEC2InstanceRecommendations']['post']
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
      getPostXAmzTargetComputeOptimizerServiceGetEC2InstanceRecommendationsMutationOptions<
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

export function getPostXAmzTargetComputeOptimizerServiceGetEC2RecommendationProjectedMetricsMutationKey() {
  return [
    '#X-Amz-Target=ComputeOptimizerService.GetEC2RecommendationProjectedMetrics',
    '/#X-Amz-Target=ComputeOptimizerService.GetEC2RecommendationProjectedMetrics',
    'POST',
  ] as const
}

export function getPostXAmzTargetComputeOptimizerServiceGetEC2RecommendationProjectedMetricsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetEC2RecommendationProjectedMetrics']['post']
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
          (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetEC2RecommendationProjectedMetrics']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetEC2RecommendationProjectedMetrics']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetEC2RecommendationProjectedMetrics']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetComputeOptimizerServiceGetEC2RecommendationProjectedMetricsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=ComputeOptimizerService.GetEC2RecommendationProjectedMetrics'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetComputeOptimizerServiceGetEC2RecommendationProjectedMetrics<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetEC2RecommendationProjectedMetrics']['post']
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
                (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetEC2RecommendationProjectedMetrics']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetEC2RecommendationProjectedMetrics']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetEC2RecommendationProjectedMetrics']['post']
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
      getPostXAmzTargetComputeOptimizerServiceGetEC2RecommendationProjectedMetricsMutationOptions<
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

export function getPostXAmzTargetComputeOptimizerServiceGetECSServiceRecommendationProjectedMetricsMutationKey() {
  return [
    '#X-Amz-Target=ComputeOptimizerService.GetECSServiceRecommendationProjectedMetrics',
    '/#X-Amz-Target=ComputeOptimizerService.GetECSServiceRecommendationProjectedMetrics',
    'POST',
  ] as const
}

export function getPostXAmzTargetComputeOptimizerServiceGetECSServiceRecommendationProjectedMetricsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetECSServiceRecommendationProjectedMetrics']['post']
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
          (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetECSServiceRecommendationProjectedMetrics']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetECSServiceRecommendationProjectedMetrics']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetECSServiceRecommendationProjectedMetrics']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetComputeOptimizerServiceGetECSServiceRecommendationProjectedMetricsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=ComputeOptimizerService.GetECSServiceRecommendationProjectedMetrics'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetComputeOptimizerServiceGetECSServiceRecommendationProjectedMetrics<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetECSServiceRecommendationProjectedMetrics']['post']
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
                (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetECSServiceRecommendationProjectedMetrics']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetECSServiceRecommendationProjectedMetrics']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetECSServiceRecommendationProjectedMetrics']['post']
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
      getPostXAmzTargetComputeOptimizerServiceGetECSServiceRecommendationProjectedMetricsMutationOptions<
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

export function getPostXAmzTargetComputeOptimizerServiceGetECSServiceRecommendationsMutationKey() {
  return [
    '#X-Amz-Target=ComputeOptimizerService.GetECSServiceRecommendations',
    '/#X-Amz-Target=ComputeOptimizerService.GetECSServiceRecommendations',
    'POST',
  ] as const
}

export function getPostXAmzTargetComputeOptimizerServiceGetECSServiceRecommendationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetECSServiceRecommendations']['post']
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
          (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetECSServiceRecommendations']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetECSServiceRecommendations']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetECSServiceRecommendations']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetComputeOptimizerServiceGetECSServiceRecommendationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=ComputeOptimizerService.GetECSServiceRecommendations'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetComputeOptimizerServiceGetECSServiceRecommendations<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetECSServiceRecommendations']['post']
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
                (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetECSServiceRecommendations']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetECSServiceRecommendations']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetECSServiceRecommendations']['post']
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
      getPostXAmzTargetComputeOptimizerServiceGetECSServiceRecommendationsMutationOptions<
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

export function getPostXAmzTargetComputeOptimizerServiceGetEffectiveRecommendationPreferencesMutationKey() {
  return [
    '#X-Amz-Target=ComputeOptimizerService.GetEffectiveRecommendationPreferences',
    '/#X-Amz-Target=ComputeOptimizerService.GetEffectiveRecommendationPreferences',
    'POST',
  ] as const
}

export function getPostXAmzTargetComputeOptimizerServiceGetEffectiveRecommendationPreferencesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetEffectiveRecommendationPreferences']['post']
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
          (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetEffectiveRecommendationPreferences']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetEffectiveRecommendationPreferences']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetEffectiveRecommendationPreferences']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetComputeOptimizerServiceGetEffectiveRecommendationPreferencesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=ComputeOptimizerService.GetEffectiveRecommendationPreferences'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetComputeOptimizerServiceGetEffectiveRecommendationPreferences<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetEffectiveRecommendationPreferences']['post']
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
                (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetEffectiveRecommendationPreferences']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetEffectiveRecommendationPreferences']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetEffectiveRecommendationPreferences']['post']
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
      getPostXAmzTargetComputeOptimizerServiceGetEffectiveRecommendationPreferencesMutationOptions<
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

export function getPostXAmzTargetComputeOptimizerServiceGetEnrollmentStatusMutationKey() {
  return [
    '#X-Amz-Target=ComputeOptimizerService.GetEnrollmentStatus',
    '/#X-Amz-Target=ComputeOptimizerService.GetEnrollmentStatus',
    'POST',
  ] as const
}

export function getPostXAmzTargetComputeOptimizerServiceGetEnrollmentStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetEnrollmentStatus']['post']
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
          (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetEnrollmentStatus']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetEnrollmentStatus']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetEnrollmentStatus']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetComputeOptimizerServiceGetEnrollmentStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=ComputeOptimizerService.GetEnrollmentStatus'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetComputeOptimizerServiceGetEnrollmentStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetEnrollmentStatus']['post']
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
                (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetEnrollmentStatus']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetEnrollmentStatus']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetEnrollmentStatus']['post']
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
      getPostXAmzTargetComputeOptimizerServiceGetEnrollmentStatusMutationOptions<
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

export function getPostXAmzTargetComputeOptimizerServiceGetEnrollmentStatusesForOrganizationMutationKey() {
  return [
    '#X-Amz-Target=ComputeOptimizerService.GetEnrollmentStatusesForOrganization',
    '/#X-Amz-Target=ComputeOptimizerService.GetEnrollmentStatusesForOrganization',
    'POST',
  ] as const
}

export function getPostXAmzTargetComputeOptimizerServiceGetEnrollmentStatusesForOrganizationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetEnrollmentStatusesForOrganization']['post']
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
          (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetEnrollmentStatusesForOrganization']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetEnrollmentStatusesForOrganization']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetEnrollmentStatusesForOrganization']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetComputeOptimizerServiceGetEnrollmentStatusesForOrganizationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=ComputeOptimizerService.GetEnrollmentStatusesForOrganization'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetComputeOptimizerServiceGetEnrollmentStatusesForOrganization<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetEnrollmentStatusesForOrganization']['post']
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
                (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetEnrollmentStatusesForOrganization']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetEnrollmentStatusesForOrganization']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetEnrollmentStatusesForOrganization']['post']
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
      getPostXAmzTargetComputeOptimizerServiceGetEnrollmentStatusesForOrganizationMutationOptions<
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

export function getPostXAmzTargetComputeOptimizerServiceGetLambdaFunctionRecommendationsMutationKey() {
  return [
    '#X-Amz-Target=ComputeOptimizerService.GetLambdaFunctionRecommendations',
    '/#X-Amz-Target=ComputeOptimizerService.GetLambdaFunctionRecommendations',
    'POST',
  ] as const
}

export function getPostXAmzTargetComputeOptimizerServiceGetLambdaFunctionRecommendationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetLambdaFunctionRecommendations']['post']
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
          (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetLambdaFunctionRecommendations']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetLambdaFunctionRecommendations']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetLambdaFunctionRecommendations']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetComputeOptimizerServiceGetLambdaFunctionRecommendationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=ComputeOptimizerService.GetLambdaFunctionRecommendations'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetComputeOptimizerServiceGetLambdaFunctionRecommendations<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetLambdaFunctionRecommendations']['post']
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
                (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetLambdaFunctionRecommendations']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetLambdaFunctionRecommendations']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetLambdaFunctionRecommendations']['post']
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
      getPostXAmzTargetComputeOptimizerServiceGetLambdaFunctionRecommendationsMutationOptions<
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

export function getPostXAmzTargetComputeOptimizerServiceGetRecommendationPreferencesMutationKey() {
  return [
    '#X-Amz-Target=ComputeOptimizerService.GetRecommendationPreferences',
    '/#X-Amz-Target=ComputeOptimizerService.GetRecommendationPreferences',
    'POST',
  ] as const
}

export function getPostXAmzTargetComputeOptimizerServiceGetRecommendationPreferencesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetRecommendationPreferences']['post']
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
          (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetRecommendationPreferences']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetRecommendationPreferences']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetRecommendationPreferences']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetComputeOptimizerServiceGetRecommendationPreferencesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=ComputeOptimizerService.GetRecommendationPreferences'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetComputeOptimizerServiceGetRecommendationPreferences<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetRecommendationPreferences']['post']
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
                (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetRecommendationPreferences']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetRecommendationPreferences']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetRecommendationPreferences']['post']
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
      getPostXAmzTargetComputeOptimizerServiceGetRecommendationPreferencesMutationOptions<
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

export function getPostXAmzTargetComputeOptimizerServiceGetRecommendationSummariesMutationKey() {
  return [
    '#X-Amz-Target=ComputeOptimizerService.GetRecommendationSummaries',
    '/#X-Amz-Target=ComputeOptimizerService.GetRecommendationSummaries',
    'POST',
  ] as const
}

export function getPostXAmzTargetComputeOptimizerServiceGetRecommendationSummariesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetRecommendationSummaries']['post']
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
          (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetRecommendationSummaries']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetRecommendationSummaries']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetRecommendationSummaries']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetComputeOptimizerServiceGetRecommendationSummariesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=ComputeOptimizerService.GetRecommendationSummaries'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetComputeOptimizerServiceGetRecommendationSummaries<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetRecommendationSummaries']['post']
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
                (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetRecommendationSummaries']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetRecommendationSummaries']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetRecommendationSummaries']['post']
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
      getPostXAmzTargetComputeOptimizerServiceGetRecommendationSummariesMutationOptions<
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

export function getPostXAmzTargetComputeOptimizerServicePutRecommendationPreferencesMutationKey() {
  return [
    '#X-Amz-Target=ComputeOptimizerService.PutRecommendationPreferences',
    '/#X-Amz-Target=ComputeOptimizerService.PutRecommendationPreferences',
    'POST',
  ] as const
}

export function getPostXAmzTargetComputeOptimizerServicePutRecommendationPreferencesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.PutRecommendationPreferences']['post']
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
          (typeof client)['#X-Amz-Target=ComputeOptimizerService.PutRecommendationPreferences']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.PutRecommendationPreferences']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.PutRecommendationPreferences']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetComputeOptimizerServicePutRecommendationPreferencesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=ComputeOptimizerService.PutRecommendationPreferences'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetComputeOptimizerServicePutRecommendationPreferences<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.PutRecommendationPreferences']['post']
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
                (typeof client)['#X-Amz-Target=ComputeOptimizerService.PutRecommendationPreferences']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ComputeOptimizerService.PutRecommendationPreferences']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ComputeOptimizerService.PutRecommendationPreferences']['post']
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
      getPostXAmzTargetComputeOptimizerServicePutRecommendationPreferencesMutationOptions<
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

export function getPostXAmzTargetComputeOptimizerServiceUpdateEnrollmentStatusMutationKey() {
  return [
    '#X-Amz-Target=ComputeOptimizerService.UpdateEnrollmentStatus',
    '/#X-Amz-Target=ComputeOptimizerService.UpdateEnrollmentStatus',
    'POST',
  ] as const
}

export function getPostXAmzTargetComputeOptimizerServiceUpdateEnrollmentStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.UpdateEnrollmentStatus']['post']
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
          (typeof client)['#X-Amz-Target=ComputeOptimizerService.UpdateEnrollmentStatus']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.UpdateEnrollmentStatus']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.UpdateEnrollmentStatus']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetComputeOptimizerServiceUpdateEnrollmentStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=ComputeOptimizerService.UpdateEnrollmentStatus'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetComputeOptimizerServiceUpdateEnrollmentStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.UpdateEnrollmentStatus']['post']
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
                (typeof client)['#X-Amz-Target=ComputeOptimizerService.UpdateEnrollmentStatus']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ComputeOptimizerService.UpdateEnrollmentStatus']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ComputeOptimizerService.UpdateEnrollmentStatus']['post']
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
      getPostXAmzTargetComputeOptimizerServiceUpdateEnrollmentStatusMutationOptions<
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
