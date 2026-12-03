import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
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

export function getPostXAmzTargetComputeOptimizerServiceDeleteRecommendationPreferencesKey() {
  return [
    '#X-Amz-Target=ComputeOptimizerService.DeleteRecommendationPreferences',
    '/#X-Amz-Target=ComputeOptimizerService.DeleteRecommendationPreferences',
    'POST',
  ] as const
}

export function usePostXAmzTargetComputeOptimizerServiceDeleteRecommendationPreferences<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.DeleteRecommendationPreferences']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=ComputeOptimizerService.DeleteRecommendationPreferences']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.DeleteRecommendationPreferences']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.DeleteRecommendationPreferences']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetComputeOptimizerServiceDeleteRecommendationPreferencesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=ComputeOptimizerService.DeleteRecommendationPreferences']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=ComputeOptimizerService.DeleteRecommendationPreferences']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ComputeOptimizerService.DeleteRecommendationPreferences']['post']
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
              (typeof client)['#X-Amz-Target=ComputeOptimizerService.DeleteRecommendationPreferences']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ComputeOptimizerService.DeleteRecommendationPreferences']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=ComputeOptimizerService.DeleteRecommendationPreferences'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetComputeOptimizerServiceDescribeRecommendationExportJobsKey() {
  return [
    '#X-Amz-Target=ComputeOptimizerService.DescribeRecommendationExportJobs',
    '/#X-Amz-Target=ComputeOptimizerService.DescribeRecommendationExportJobs',
    'POST',
  ] as const
}

export function usePostXAmzTargetComputeOptimizerServiceDescribeRecommendationExportJobs<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.DescribeRecommendationExportJobs']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=ComputeOptimizerService.DescribeRecommendationExportJobs']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.DescribeRecommendationExportJobs']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.DescribeRecommendationExportJobs']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetComputeOptimizerServiceDescribeRecommendationExportJobsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=ComputeOptimizerService.DescribeRecommendationExportJobs']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=ComputeOptimizerService.DescribeRecommendationExportJobs']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ComputeOptimizerService.DescribeRecommendationExportJobs']['post']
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
              (typeof client)['#X-Amz-Target=ComputeOptimizerService.DescribeRecommendationExportJobs']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ComputeOptimizerService.DescribeRecommendationExportJobs']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=ComputeOptimizerService.DescribeRecommendationExportJobs'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetComputeOptimizerServiceExportAutoScalingGroupRecommendationsKey() {
  return [
    '#X-Amz-Target=ComputeOptimizerService.ExportAutoScalingGroupRecommendations',
    '/#X-Amz-Target=ComputeOptimizerService.ExportAutoScalingGroupRecommendations',
    'POST',
  ] as const
}

export function usePostXAmzTargetComputeOptimizerServiceExportAutoScalingGroupRecommendations<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.ExportAutoScalingGroupRecommendations']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=ComputeOptimizerService.ExportAutoScalingGroupRecommendations']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.ExportAutoScalingGroupRecommendations']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.ExportAutoScalingGroupRecommendations']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetComputeOptimizerServiceExportAutoScalingGroupRecommendationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=ComputeOptimizerService.ExportAutoScalingGroupRecommendations']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=ComputeOptimizerService.ExportAutoScalingGroupRecommendations']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ComputeOptimizerService.ExportAutoScalingGroupRecommendations']['post']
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
              (typeof client)['#X-Amz-Target=ComputeOptimizerService.ExportAutoScalingGroupRecommendations']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ComputeOptimizerService.ExportAutoScalingGroupRecommendations']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=ComputeOptimizerService.ExportAutoScalingGroupRecommendations'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetComputeOptimizerServiceExportEBSVolumeRecommendationsKey() {
  return [
    '#X-Amz-Target=ComputeOptimizerService.ExportEBSVolumeRecommendations',
    '/#X-Amz-Target=ComputeOptimizerService.ExportEBSVolumeRecommendations',
    'POST',
  ] as const
}

export function usePostXAmzTargetComputeOptimizerServiceExportEBSVolumeRecommendations<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.ExportEBSVolumeRecommendations']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=ComputeOptimizerService.ExportEBSVolumeRecommendations']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.ExportEBSVolumeRecommendations']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.ExportEBSVolumeRecommendations']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetComputeOptimizerServiceExportEBSVolumeRecommendationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=ComputeOptimizerService.ExportEBSVolumeRecommendations']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=ComputeOptimizerService.ExportEBSVolumeRecommendations']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ComputeOptimizerService.ExportEBSVolumeRecommendations']['post']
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
              (typeof client)['#X-Amz-Target=ComputeOptimizerService.ExportEBSVolumeRecommendations']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ComputeOptimizerService.ExportEBSVolumeRecommendations']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=ComputeOptimizerService.ExportEBSVolumeRecommendations'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetComputeOptimizerServiceExportEC2InstanceRecommendationsKey() {
  return [
    '#X-Amz-Target=ComputeOptimizerService.ExportEC2InstanceRecommendations',
    '/#X-Amz-Target=ComputeOptimizerService.ExportEC2InstanceRecommendations',
    'POST',
  ] as const
}

export function usePostXAmzTargetComputeOptimizerServiceExportEC2InstanceRecommendations<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.ExportEC2InstanceRecommendations']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=ComputeOptimizerService.ExportEC2InstanceRecommendations']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.ExportEC2InstanceRecommendations']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.ExportEC2InstanceRecommendations']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetComputeOptimizerServiceExportEC2InstanceRecommendationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=ComputeOptimizerService.ExportEC2InstanceRecommendations']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=ComputeOptimizerService.ExportEC2InstanceRecommendations']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ComputeOptimizerService.ExportEC2InstanceRecommendations']['post']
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
              (typeof client)['#X-Amz-Target=ComputeOptimizerService.ExportEC2InstanceRecommendations']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ComputeOptimizerService.ExportEC2InstanceRecommendations']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=ComputeOptimizerService.ExportEC2InstanceRecommendations'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetComputeOptimizerServiceExportECSServiceRecommendationsKey() {
  return [
    '#X-Amz-Target=ComputeOptimizerService.ExportECSServiceRecommendations',
    '/#X-Amz-Target=ComputeOptimizerService.ExportECSServiceRecommendations',
    'POST',
  ] as const
}

export function usePostXAmzTargetComputeOptimizerServiceExportECSServiceRecommendations<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.ExportECSServiceRecommendations']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=ComputeOptimizerService.ExportECSServiceRecommendations']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.ExportECSServiceRecommendations']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.ExportECSServiceRecommendations']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetComputeOptimizerServiceExportECSServiceRecommendationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=ComputeOptimizerService.ExportECSServiceRecommendations']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=ComputeOptimizerService.ExportECSServiceRecommendations']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ComputeOptimizerService.ExportECSServiceRecommendations']['post']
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
              (typeof client)['#X-Amz-Target=ComputeOptimizerService.ExportECSServiceRecommendations']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ComputeOptimizerService.ExportECSServiceRecommendations']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=ComputeOptimizerService.ExportECSServiceRecommendations'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetComputeOptimizerServiceExportLambdaFunctionRecommendationsKey() {
  return [
    '#X-Amz-Target=ComputeOptimizerService.ExportLambdaFunctionRecommendations',
    '/#X-Amz-Target=ComputeOptimizerService.ExportLambdaFunctionRecommendations',
    'POST',
  ] as const
}

export function usePostXAmzTargetComputeOptimizerServiceExportLambdaFunctionRecommendations<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.ExportLambdaFunctionRecommendations']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=ComputeOptimizerService.ExportLambdaFunctionRecommendations']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.ExportLambdaFunctionRecommendations']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.ExportLambdaFunctionRecommendations']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetComputeOptimizerServiceExportLambdaFunctionRecommendationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=ComputeOptimizerService.ExportLambdaFunctionRecommendations']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=ComputeOptimizerService.ExportLambdaFunctionRecommendations']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ComputeOptimizerService.ExportLambdaFunctionRecommendations']['post']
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
              (typeof client)['#X-Amz-Target=ComputeOptimizerService.ExportLambdaFunctionRecommendations']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ComputeOptimizerService.ExportLambdaFunctionRecommendations']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=ComputeOptimizerService.ExportLambdaFunctionRecommendations'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetComputeOptimizerServiceGetAutoScalingGroupRecommendationsKey() {
  return [
    '#X-Amz-Target=ComputeOptimizerService.GetAutoScalingGroupRecommendations',
    '/#X-Amz-Target=ComputeOptimizerService.GetAutoScalingGroupRecommendations',
    'POST',
  ] as const
}

export function usePostXAmzTargetComputeOptimizerServiceGetAutoScalingGroupRecommendations<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetAutoScalingGroupRecommendations']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetAutoScalingGroupRecommendations']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetAutoScalingGroupRecommendations']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetAutoScalingGroupRecommendations']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetComputeOptimizerServiceGetAutoScalingGroupRecommendationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetAutoScalingGroupRecommendations']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetAutoScalingGroupRecommendations']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetAutoScalingGroupRecommendations']['post']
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
              (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetAutoScalingGroupRecommendations']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetAutoScalingGroupRecommendations']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=ComputeOptimizerService.GetAutoScalingGroupRecommendations'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetComputeOptimizerServiceGetEBSVolumeRecommendationsKey() {
  return [
    '#X-Amz-Target=ComputeOptimizerService.GetEBSVolumeRecommendations',
    '/#X-Amz-Target=ComputeOptimizerService.GetEBSVolumeRecommendations',
    'POST',
  ] as const
}

export function usePostXAmzTargetComputeOptimizerServiceGetEBSVolumeRecommendations<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetEBSVolumeRecommendations']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetEBSVolumeRecommendations']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetEBSVolumeRecommendations']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetEBSVolumeRecommendations']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetComputeOptimizerServiceGetEBSVolumeRecommendationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetEBSVolumeRecommendations']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetEBSVolumeRecommendations']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetEBSVolumeRecommendations']['post']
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
              (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetEBSVolumeRecommendations']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetEBSVolumeRecommendations']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=ComputeOptimizerService.GetEBSVolumeRecommendations'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetComputeOptimizerServiceGetEC2InstanceRecommendationsKey() {
  return [
    '#X-Amz-Target=ComputeOptimizerService.GetEC2InstanceRecommendations',
    '/#X-Amz-Target=ComputeOptimizerService.GetEC2InstanceRecommendations',
    'POST',
  ] as const
}

export function usePostXAmzTargetComputeOptimizerServiceGetEC2InstanceRecommendations<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetEC2InstanceRecommendations']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetEC2InstanceRecommendations']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetEC2InstanceRecommendations']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetEC2InstanceRecommendations']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetComputeOptimizerServiceGetEC2InstanceRecommendationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetEC2InstanceRecommendations']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetEC2InstanceRecommendations']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetEC2InstanceRecommendations']['post']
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
              (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetEC2InstanceRecommendations']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetEC2InstanceRecommendations']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=ComputeOptimizerService.GetEC2InstanceRecommendations'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetComputeOptimizerServiceGetEC2RecommendationProjectedMetricsKey() {
  return [
    '#X-Amz-Target=ComputeOptimizerService.GetEC2RecommendationProjectedMetrics',
    '/#X-Amz-Target=ComputeOptimizerService.GetEC2RecommendationProjectedMetrics',
    'POST',
  ] as const
}

export function usePostXAmzTargetComputeOptimizerServiceGetEC2RecommendationProjectedMetrics<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetEC2RecommendationProjectedMetrics']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetEC2RecommendationProjectedMetrics']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetEC2RecommendationProjectedMetrics']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetEC2RecommendationProjectedMetrics']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetComputeOptimizerServiceGetEC2RecommendationProjectedMetricsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetEC2RecommendationProjectedMetrics']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetEC2RecommendationProjectedMetrics']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetEC2RecommendationProjectedMetrics']['post']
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
              (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetEC2RecommendationProjectedMetrics']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetEC2RecommendationProjectedMetrics']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=ComputeOptimizerService.GetEC2RecommendationProjectedMetrics'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetComputeOptimizerServiceGetECSServiceRecommendationProjectedMetricsKey() {
  return [
    '#X-Amz-Target=ComputeOptimizerService.GetECSServiceRecommendationProjectedMetrics',
    '/#X-Amz-Target=ComputeOptimizerService.GetECSServiceRecommendationProjectedMetrics',
    'POST',
  ] as const
}

export function usePostXAmzTargetComputeOptimizerServiceGetECSServiceRecommendationProjectedMetrics<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetECSServiceRecommendationProjectedMetrics']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetECSServiceRecommendationProjectedMetrics']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetECSServiceRecommendationProjectedMetrics']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetECSServiceRecommendationProjectedMetrics']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostXAmzTargetComputeOptimizerServiceGetECSServiceRecommendationProjectedMetricsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetECSServiceRecommendationProjectedMetrics']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetECSServiceRecommendationProjectedMetrics']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetECSServiceRecommendationProjectedMetrics']['post']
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
              (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetECSServiceRecommendationProjectedMetrics']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetECSServiceRecommendationProjectedMetrics']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=ComputeOptimizerService.GetECSServiceRecommendationProjectedMetrics'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetComputeOptimizerServiceGetECSServiceRecommendationsKey() {
  return [
    '#X-Amz-Target=ComputeOptimizerService.GetECSServiceRecommendations',
    '/#X-Amz-Target=ComputeOptimizerService.GetECSServiceRecommendations',
    'POST',
  ] as const
}

export function usePostXAmzTargetComputeOptimizerServiceGetECSServiceRecommendations<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetECSServiceRecommendations']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetECSServiceRecommendations']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetECSServiceRecommendations']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetECSServiceRecommendations']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetComputeOptimizerServiceGetECSServiceRecommendationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetECSServiceRecommendations']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetECSServiceRecommendations']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetECSServiceRecommendations']['post']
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
              (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetECSServiceRecommendations']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetECSServiceRecommendations']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=ComputeOptimizerService.GetECSServiceRecommendations'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetComputeOptimizerServiceGetEffectiveRecommendationPreferencesKey() {
  return [
    '#X-Amz-Target=ComputeOptimizerService.GetEffectiveRecommendationPreferences',
    '/#X-Amz-Target=ComputeOptimizerService.GetEffectiveRecommendationPreferences',
    'POST',
  ] as const
}

export function usePostXAmzTargetComputeOptimizerServiceGetEffectiveRecommendationPreferences<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetEffectiveRecommendationPreferences']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetEffectiveRecommendationPreferences']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetEffectiveRecommendationPreferences']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetEffectiveRecommendationPreferences']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetComputeOptimizerServiceGetEffectiveRecommendationPreferencesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetEffectiveRecommendationPreferences']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetEffectiveRecommendationPreferences']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetEffectiveRecommendationPreferences']['post']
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
              (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetEffectiveRecommendationPreferences']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetEffectiveRecommendationPreferences']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=ComputeOptimizerService.GetEffectiveRecommendationPreferences'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetComputeOptimizerServiceGetEnrollmentStatusKey() {
  return [
    '#X-Amz-Target=ComputeOptimizerService.GetEnrollmentStatus',
    '/#X-Amz-Target=ComputeOptimizerService.GetEnrollmentStatus',
    'POST',
  ] as const
}

export function usePostXAmzTargetComputeOptimizerServiceGetEnrollmentStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetEnrollmentStatus']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetEnrollmentStatus']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetEnrollmentStatus']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetEnrollmentStatus']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetComputeOptimizerServiceGetEnrollmentStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetEnrollmentStatus']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetEnrollmentStatus']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetEnrollmentStatus']['post']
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
              (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetEnrollmentStatus']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetEnrollmentStatus']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=ComputeOptimizerService.GetEnrollmentStatus'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetComputeOptimizerServiceGetEnrollmentStatusesForOrganizationKey() {
  return [
    '#X-Amz-Target=ComputeOptimizerService.GetEnrollmentStatusesForOrganization',
    '/#X-Amz-Target=ComputeOptimizerService.GetEnrollmentStatusesForOrganization',
    'POST',
  ] as const
}

export function usePostXAmzTargetComputeOptimizerServiceGetEnrollmentStatusesForOrganization<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetEnrollmentStatusesForOrganization']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetEnrollmentStatusesForOrganization']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetEnrollmentStatusesForOrganization']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetEnrollmentStatusesForOrganization']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetComputeOptimizerServiceGetEnrollmentStatusesForOrganizationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetEnrollmentStatusesForOrganization']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetEnrollmentStatusesForOrganization']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetEnrollmentStatusesForOrganization']['post']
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
              (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetEnrollmentStatusesForOrganization']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetEnrollmentStatusesForOrganization']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=ComputeOptimizerService.GetEnrollmentStatusesForOrganization'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetComputeOptimizerServiceGetLambdaFunctionRecommendationsKey() {
  return [
    '#X-Amz-Target=ComputeOptimizerService.GetLambdaFunctionRecommendations',
    '/#X-Amz-Target=ComputeOptimizerService.GetLambdaFunctionRecommendations',
    'POST',
  ] as const
}

export function usePostXAmzTargetComputeOptimizerServiceGetLambdaFunctionRecommendations<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetLambdaFunctionRecommendations']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetLambdaFunctionRecommendations']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetLambdaFunctionRecommendations']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetLambdaFunctionRecommendations']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetComputeOptimizerServiceGetLambdaFunctionRecommendationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetLambdaFunctionRecommendations']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetLambdaFunctionRecommendations']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetLambdaFunctionRecommendations']['post']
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
              (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetLambdaFunctionRecommendations']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetLambdaFunctionRecommendations']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=ComputeOptimizerService.GetLambdaFunctionRecommendations'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetComputeOptimizerServiceGetRecommendationPreferencesKey() {
  return [
    '#X-Amz-Target=ComputeOptimizerService.GetRecommendationPreferences',
    '/#X-Amz-Target=ComputeOptimizerService.GetRecommendationPreferences',
    'POST',
  ] as const
}

export function usePostXAmzTargetComputeOptimizerServiceGetRecommendationPreferences<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetRecommendationPreferences']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetRecommendationPreferences']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetRecommendationPreferences']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetRecommendationPreferences']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetComputeOptimizerServiceGetRecommendationPreferencesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetRecommendationPreferences']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetRecommendationPreferences']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetRecommendationPreferences']['post']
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
              (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetRecommendationPreferences']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetRecommendationPreferences']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=ComputeOptimizerService.GetRecommendationPreferences'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetComputeOptimizerServiceGetRecommendationSummariesKey() {
  return [
    '#X-Amz-Target=ComputeOptimizerService.GetRecommendationSummaries',
    '/#X-Amz-Target=ComputeOptimizerService.GetRecommendationSummaries',
    'POST',
  ] as const
}

export function usePostXAmzTargetComputeOptimizerServiceGetRecommendationSummaries<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetRecommendationSummaries']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetRecommendationSummaries']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetRecommendationSummaries']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetRecommendationSummaries']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetComputeOptimizerServiceGetRecommendationSummariesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetRecommendationSummaries']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetRecommendationSummaries']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetRecommendationSummaries']['post']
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
              (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetRecommendationSummaries']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ComputeOptimizerService.GetRecommendationSummaries']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=ComputeOptimizerService.GetRecommendationSummaries'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetComputeOptimizerServicePutRecommendationPreferencesKey() {
  return [
    '#X-Amz-Target=ComputeOptimizerService.PutRecommendationPreferences',
    '/#X-Amz-Target=ComputeOptimizerService.PutRecommendationPreferences',
    'POST',
  ] as const
}

export function usePostXAmzTargetComputeOptimizerServicePutRecommendationPreferences<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.PutRecommendationPreferences']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=ComputeOptimizerService.PutRecommendationPreferences']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.PutRecommendationPreferences']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.PutRecommendationPreferences']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetComputeOptimizerServicePutRecommendationPreferencesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=ComputeOptimizerService.PutRecommendationPreferences']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=ComputeOptimizerService.PutRecommendationPreferences']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ComputeOptimizerService.PutRecommendationPreferences']['post']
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
              (typeof client)['#X-Amz-Target=ComputeOptimizerService.PutRecommendationPreferences']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ComputeOptimizerService.PutRecommendationPreferences']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=ComputeOptimizerService.PutRecommendationPreferences'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetComputeOptimizerServiceUpdateEnrollmentStatusKey() {
  return [
    '#X-Amz-Target=ComputeOptimizerService.UpdateEnrollmentStatus',
    '/#X-Amz-Target=ComputeOptimizerService.UpdateEnrollmentStatus',
    'POST',
  ] as const
}

export function usePostXAmzTargetComputeOptimizerServiceUpdateEnrollmentStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.UpdateEnrollmentStatus']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=ComputeOptimizerService.UpdateEnrollmentStatus']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.UpdateEnrollmentStatus']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ComputeOptimizerService.UpdateEnrollmentStatus']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetComputeOptimizerServiceUpdateEnrollmentStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=ComputeOptimizerService.UpdateEnrollmentStatus']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=ComputeOptimizerService.UpdateEnrollmentStatus']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ComputeOptimizerService.UpdateEnrollmentStatus']['post']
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
              (typeof client)['#X-Amz-Target=ComputeOptimizerService.UpdateEnrollmentStatus']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ComputeOptimizerService.UpdateEnrollmentStatus']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=ComputeOptimizerService.UpdateEnrollmentStatus'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
