import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getXAmzTargetAWSShield20160616AssociateDRTLogBucketKey() {
  return ['#X-Amz-Target=AWSShield_20160616.AssociateDRTLogBucket'] as const
}

export function getXAmzTargetAWSShield20160616AssociateDRTRoleKey() {
  return ['#X-Amz-Target=AWSShield_20160616.AssociateDRTRole'] as const
}

export function getXAmzTargetAWSShield20160616AssociateHealthCheckKey() {
  return ['#X-Amz-Target=AWSShield_20160616.AssociateHealthCheck'] as const
}

export function getXAmzTargetAWSShield20160616AssociateProactiveEngagementDetailsKey() {
  return ['#X-Amz-Target=AWSShield_20160616.AssociateProactiveEngagementDetails'] as const
}

export function getXAmzTargetAWSShield20160616CreateProtectionKey() {
  return ['#X-Amz-Target=AWSShield_20160616.CreateProtection'] as const
}

export function getXAmzTargetAWSShield20160616CreateProtectionGroupKey() {
  return ['#X-Amz-Target=AWSShield_20160616.CreateProtectionGroup'] as const
}

export function getXAmzTargetAWSShield20160616CreateSubscriptionKey() {
  return ['#X-Amz-Target=AWSShield_20160616.CreateSubscription'] as const
}

export function getXAmzTargetAWSShield20160616DeleteProtectionKey() {
  return ['#X-Amz-Target=AWSShield_20160616.DeleteProtection'] as const
}

export function getXAmzTargetAWSShield20160616DeleteProtectionGroupKey() {
  return ['#X-Amz-Target=AWSShield_20160616.DeleteProtectionGroup'] as const
}

export function getXAmzTargetAWSShield20160616DeleteSubscriptionKey() {
  return ['#X-Amz-Target=AWSShield_20160616.DeleteSubscription'] as const
}

export function getXAmzTargetAWSShield20160616DescribeAttackKey() {
  return ['#X-Amz-Target=AWSShield_20160616.DescribeAttack'] as const
}

export function getXAmzTargetAWSShield20160616DescribeAttackStatisticsKey() {
  return ['#X-Amz-Target=AWSShield_20160616.DescribeAttackStatistics'] as const
}

export function getXAmzTargetAWSShield20160616DescribeDRTAccessKey() {
  return ['#X-Amz-Target=AWSShield_20160616.DescribeDRTAccess'] as const
}

export function getXAmzTargetAWSShield20160616DescribeEmergencyContactSettingsKey() {
  return ['#X-Amz-Target=AWSShield_20160616.DescribeEmergencyContactSettings'] as const
}

export function getXAmzTargetAWSShield20160616DescribeProtectionKey() {
  return ['#X-Amz-Target=AWSShield_20160616.DescribeProtection'] as const
}

export function getXAmzTargetAWSShield20160616DescribeProtectionGroupKey() {
  return ['#X-Amz-Target=AWSShield_20160616.DescribeProtectionGroup'] as const
}

export function getXAmzTargetAWSShield20160616DescribeSubscriptionKey() {
  return ['#X-Amz-Target=AWSShield_20160616.DescribeSubscription'] as const
}

export function getXAmzTargetAWSShield20160616DisableApplicationLayerAutomaticResponseKey() {
  return ['#X-Amz-Target=AWSShield_20160616.DisableApplicationLayerAutomaticResponse'] as const
}

export function getXAmzTargetAWSShield20160616DisableProactiveEngagementKey() {
  return ['#X-Amz-Target=AWSShield_20160616.DisableProactiveEngagement'] as const
}

export function getXAmzTargetAWSShield20160616DisassociateDRTLogBucketKey() {
  return ['#X-Amz-Target=AWSShield_20160616.DisassociateDRTLogBucket'] as const
}

export function getXAmzTargetAWSShield20160616DisassociateDRTRoleKey() {
  return ['#X-Amz-Target=AWSShield_20160616.DisassociateDRTRole'] as const
}

export function getXAmzTargetAWSShield20160616DisassociateHealthCheckKey() {
  return ['#X-Amz-Target=AWSShield_20160616.DisassociateHealthCheck'] as const
}

export function getXAmzTargetAWSShield20160616EnableApplicationLayerAutomaticResponseKey() {
  return ['#X-Amz-Target=AWSShield_20160616.EnableApplicationLayerAutomaticResponse'] as const
}

export function getXAmzTargetAWSShield20160616EnableProactiveEngagementKey() {
  return ['#X-Amz-Target=AWSShield_20160616.EnableProactiveEngagement'] as const
}

export function getXAmzTargetAWSShield20160616GetSubscriptionStateKey() {
  return ['#X-Amz-Target=AWSShield_20160616.GetSubscriptionState'] as const
}

export function getXAmzTargetAWSShield20160616ListAttacksKey() {
  return ['#X-Amz-Target=AWSShield_20160616.ListAttacks'] as const
}

export function getXAmzTargetAWSShield20160616ListProtectionGroupsKey() {
  return ['#X-Amz-Target=AWSShield_20160616.ListProtectionGroups'] as const
}

export function getXAmzTargetAWSShield20160616ListProtectionsKey() {
  return ['#X-Amz-Target=AWSShield_20160616.ListProtections'] as const
}

export function getXAmzTargetAWSShield20160616ListResourcesInProtectionGroupKey() {
  return ['#X-Amz-Target=AWSShield_20160616.ListResourcesInProtectionGroup'] as const
}

export function getXAmzTargetAWSShield20160616ListTagsForResourceKey() {
  return ['#X-Amz-Target=AWSShield_20160616.ListTagsForResource'] as const
}

export function getXAmzTargetAWSShield20160616TagResourceKey() {
  return ['#X-Amz-Target=AWSShield_20160616.TagResource'] as const
}

export function getXAmzTargetAWSShield20160616UntagResourceKey() {
  return ['#X-Amz-Target=AWSShield_20160616.UntagResource'] as const
}

export function getXAmzTargetAWSShield20160616UpdateApplicationLayerAutomaticResponseKey() {
  return ['#X-Amz-Target=AWSShield_20160616.UpdateApplicationLayerAutomaticResponse'] as const
}

export function getXAmzTargetAWSShield20160616UpdateEmergencyContactSettingsKey() {
  return ['#X-Amz-Target=AWSShield_20160616.UpdateEmergencyContactSettings'] as const
}

export function getXAmzTargetAWSShield20160616UpdateProtectionGroupKey() {
  return ['#X-Amz-Target=AWSShield_20160616.UpdateProtectionGroup'] as const
}

export function getXAmzTargetAWSShield20160616UpdateSubscriptionKey() {
  return ['#X-Amz-Target=AWSShield_20160616.UpdateSubscription'] as const
}

export function getPostXAmzTargetAWSShield20160616AssociateDRTLogBucketMutationKey() {
  return [
    '#X-Amz-Target=AWSShield_20160616.AssociateDRTLogBucket',
    '/#X-Amz-Target=AWSShield_20160616.AssociateDRTLogBucket',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSShield20160616AssociateDRTLogBucketMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSShield_20160616.AssociateDRTLogBucket']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSShield_20160616.AssociateDRTLogBucket']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.AssociateDRTLogBucket']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.AssociateDRTLogBucket']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSShield20160616AssociateDRTLogBucketMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSShield_20160616.AssociateDRTLogBucket'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSShield20160616AssociateDRTLogBucket<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSShield_20160616.AssociateDRTLogBucket']['post']>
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
                (typeof client)['#X-Amz-Target=AWSShield_20160616.AssociateDRTLogBucket']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSShield_20160616.AssociateDRTLogBucket']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSShield_20160616.AssociateDRTLogBucket']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSShield20160616AssociateDRTLogBucketMutationOptions<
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

export function getPostXAmzTargetAWSShield20160616AssociateDRTRoleMutationKey() {
  return [
    '#X-Amz-Target=AWSShield_20160616.AssociateDRTRole',
    '/#X-Amz-Target=AWSShield_20160616.AssociateDRTRole',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSShield20160616AssociateDRTRoleMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSShield_20160616.AssociateDRTRole']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSShield_20160616.AssociateDRTRole']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.AssociateDRTRole']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.AssociateDRTRole']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSShield20160616AssociateDRTRoleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSShield_20160616.AssociateDRTRole'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSShield20160616AssociateDRTRole<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSShield_20160616.AssociateDRTRole']['post']>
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
                (typeof client)['#X-Amz-Target=AWSShield_20160616.AssociateDRTRole']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSShield_20160616.AssociateDRTRole']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSShield_20160616.AssociateDRTRole']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSShield20160616AssociateDRTRoleMutationOptions<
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

export function getPostXAmzTargetAWSShield20160616AssociateHealthCheckMutationKey() {
  return [
    '#X-Amz-Target=AWSShield_20160616.AssociateHealthCheck',
    '/#X-Amz-Target=AWSShield_20160616.AssociateHealthCheck',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSShield20160616AssociateHealthCheckMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSShield_20160616.AssociateHealthCheck']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSShield_20160616.AssociateHealthCheck']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.AssociateHealthCheck']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.AssociateHealthCheck']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSShield20160616AssociateHealthCheckMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSShield_20160616.AssociateHealthCheck'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSShield20160616AssociateHealthCheck<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSShield_20160616.AssociateHealthCheck']['post']>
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
                (typeof client)['#X-Amz-Target=AWSShield_20160616.AssociateHealthCheck']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSShield_20160616.AssociateHealthCheck']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSShield_20160616.AssociateHealthCheck']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSShield20160616AssociateHealthCheckMutationOptions<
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

export function getPostXAmzTargetAWSShield20160616AssociateProactiveEngagementDetailsMutationKey() {
  return [
    '#X-Amz-Target=AWSShield_20160616.AssociateProactiveEngagementDetails',
    '/#X-Amz-Target=AWSShield_20160616.AssociateProactiveEngagementDetails',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSShield20160616AssociateProactiveEngagementDetailsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.AssociateProactiveEngagementDetails']['post']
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
          (typeof client)['#X-Amz-Target=AWSShield_20160616.AssociateProactiveEngagementDetails']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.AssociateProactiveEngagementDetails']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.AssociateProactiveEngagementDetails']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSShield20160616AssociateProactiveEngagementDetailsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSShield_20160616.AssociateProactiveEngagementDetails'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSShield20160616AssociateProactiveEngagementDetails<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.AssociateProactiveEngagementDetails']['post']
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
                (typeof client)['#X-Amz-Target=AWSShield_20160616.AssociateProactiveEngagementDetails']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSShield_20160616.AssociateProactiveEngagementDetails']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSShield_20160616.AssociateProactiveEngagementDetails']['post']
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
      getPostXAmzTargetAWSShield20160616AssociateProactiveEngagementDetailsMutationOptions<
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

export function getPostXAmzTargetAWSShield20160616CreateProtectionMutationKey() {
  return [
    '#X-Amz-Target=AWSShield_20160616.CreateProtection',
    '/#X-Amz-Target=AWSShield_20160616.CreateProtection',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSShield20160616CreateProtectionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSShield_20160616.CreateProtection']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSShield_20160616.CreateProtection']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.CreateProtection']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.CreateProtection']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSShield20160616CreateProtectionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSShield_20160616.CreateProtection'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSShield20160616CreateProtection<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSShield_20160616.CreateProtection']['post']>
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
                (typeof client)['#X-Amz-Target=AWSShield_20160616.CreateProtection']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSShield_20160616.CreateProtection']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSShield_20160616.CreateProtection']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSShield20160616CreateProtectionMutationOptions<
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

export function getPostXAmzTargetAWSShield20160616CreateProtectionGroupMutationKey() {
  return [
    '#X-Amz-Target=AWSShield_20160616.CreateProtectionGroup',
    '/#X-Amz-Target=AWSShield_20160616.CreateProtectionGroup',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSShield20160616CreateProtectionGroupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSShield_20160616.CreateProtectionGroup']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSShield_20160616.CreateProtectionGroup']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.CreateProtectionGroup']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.CreateProtectionGroup']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSShield20160616CreateProtectionGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSShield_20160616.CreateProtectionGroup'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSShield20160616CreateProtectionGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSShield_20160616.CreateProtectionGroup']['post']>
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
                (typeof client)['#X-Amz-Target=AWSShield_20160616.CreateProtectionGroup']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSShield_20160616.CreateProtectionGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSShield_20160616.CreateProtectionGroup']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSShield20160616CreateProtectionGroupMutationOptions<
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

export function getPostXAmzTargetAWSShield20160616CreateSubscriptionMutationKey() {
  return [
    '#X-Amz-Target=AWSShield_20160616.CreateSubscription',
    '/#X-Amz-Target=AWSShield_20160616.CreateSubscription',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSShield20160616CreateSubscriptionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSShield_20160616.CreateSubscription']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSShield_20160616.CreateSubscription']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.CreateSubscription']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.CreateSubscription']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSShield20160616CreateSubscriptionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSShield_20160616.CreateSubscription'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSShield20160616CreateSubscription<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSShield_20160616.CreateSubscription']['post']>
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
                (typeof client)['#X-Amz-Target=AWSShield_20160616.CreateSubscription']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSShield_20160616.CreateSubscription']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSShield_20160616.CreateSubscription']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSShield20160616CreateSubscriptionMutationOptions<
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

export function getPostXAmzTargetAWSShield20160616DeleteProtectionMutationKey() {
  return [
    '#X-Amz-Target=AWSShield_20160616.DeleteProtection',
    '/#X-Amz-Target=AWSShield_20160616.DeleteProtection',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSShield20160616DeleteProtectionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSShield_20160616.DeleteProtection']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSShield_20160616.DeleteProtection']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.DeleteProtection']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.DeleteProtection']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSShield20160616DeleteProtectionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSShield_20160616.DeleteProtection'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSShield20160616DeleteProtection<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSShield_20160616.DeleteProtection']['post']>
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
                (typeof client)['#X-Amz-Target=AWSShield_20160616.DeleteProtection']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSShield_20160616.DeleteProtection']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSShield_20160616.DeleteProtection']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSShield20160616DeleteProtectionMutationOptions<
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

export function getPostXAmzTargetAWSShield20160616DeleteProtectionGroupMutationKey() {
  return [
    '#X-Amz-Target=AWSShield_20160616.DeleteProtectionGroup',
    '/#X-Amz-Target=AWSShield_20160616.DeleteProtectionGroup',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSShield20160616DeleteProtectionGroupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSShield_20160616.DeleteProtectionGroup']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSShield_20160616.DeleteProtectionGroup']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.DeleteProtectionGroup']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.DeleteProtectionGroup']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSShield20160616DeleteProtectionGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSShield_20160616.DeleteProtectionGroup'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSShield20160616DeleteProtectionGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSShield_20160616.DeleteProtectionGroup']['post']>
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
                (typeof client)['#X-Amz-Target=AWSShield_20160616.DeleteProtectionGroup']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSShield_20160616.DeleteProtectionGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSShield_20160616.DeleteProtectionGroup']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSShield20160616DeleteProtectionGroupMutationOptions<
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

export function getPostXAmzTargetAWSShield20160616DeleteSubscriptionMutationKey() {
  return [
    '#X-Amz-Target=AWSShield_20160616.DeleteSubscription',
    '/#X-Amz-Target=AWSShield_20160616.DeleteSubscription',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSShield20160616DeleteSubscriptionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSShield_20160616.DeleteSubscription']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSShield_20160616.DeleteSubscription']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.DeleteSubscription']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.DeleteSubscription']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSShield20160616DeleteSubscriptionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSShield_20160616.DeleteSubscription'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSShield20160616DeleteSubscription<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSShield_20160616.DeleteSubscription']['post']>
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
                (typeof client)['#X-Amz-Target=AWSShield_20160616.DeleteSubscription']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSShield_20160616.DeleteSubscription']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSShield_20160616.DeleteSubscription']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSShield20160616DeleteSubscriptionMutationOptions<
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

export function getPostXAmzTargetAWSShield20160616DescribeAttackMutationKey() {
  return [
    '#X-Amz-Target=AWSShield_20160616.DescribeAttack',
    '/#X-Amz-Target=AWSShield_20160616.DescribeAttack',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSShield20160616DescribeAttackMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSShield_20160616.DescribeAttack']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSShield_20160616.DescribeAttack']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.DescribeAttack']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.DescribeAttack']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSShield20160616DescribeAttackMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSShield_20160616.DescribeAttack'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSShield20160616DescribeAttack<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSShield_20160616.DescribeAttack']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSShield_20160616.DescribeAttack']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSShield_20160616.DescribeAttack']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSShield_20160616.DescribeAttack']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSShield20160616DescribeAttackMutationOptions<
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

export function getPostXAmzTargetAWSShield20160616DescribeAttackStatisticsMutationKey() {
  return [
    '#X-Amz-Target=AWSShield_20160616.DescribeAttackStatistics',
    '/#X-Amz-Target=AWSShield_20160616.DescribeAttackStatistics',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSShield20160616DescribeAttackStatisticsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.DescribeAttackStatistics']['post']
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
          (typeof client)['#X-Amz-Target=AWSShield_20160616.DescribeAttackStatistics']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.DescribeAttackStatistics']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.DescribeAttackStatistics']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSShield20160616DescribeAttackStatisticsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSShield_20160616.DescribeAttackStatistics'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSShield20160616DescribeAttackStatistics<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.DescribeAttackStatistics']['post']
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
                (typeof client)['#X-Amz-Target=AWSShield_20160616.DescribeAttackStatistics']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSShield_20160616.DescribeAttackStatistics']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSShield_20160616.DescribeAttackStatistics']['post']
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
      getPostXAmzTargetAWSShield20160616DescribeAttackStatisticsMutationOptions<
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

export function getPostXAmzTargetAWSShield20160616DescribeDRTAccessMutationKey() {
  return [
    '#X-Amz-Target=AWSShield_20160616.DescribeDRTAccess',
    '/#X-Amz-Target=AWSShield_20160616.DescribeDRTAccess',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSShield20160616DescribeDRTAccessMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSShield_20160616.DescribeDRTAccess']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSShield_20160616.DescribeDRTAccess']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.DescribeDRTAccess']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.DescribeDRTAccess']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSShield20160616DescribeDRTAccessMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSShield_20160616.DescribeDRTAccess'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSShield20160616DescribeDRTAccess<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSShield_20160616.DescribeDRTAccess']['post']>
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
                (typeof client)['#X-Amz-Target=AWSShield_20160616.DescribeDRTAccess']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSShield_20160616.DescribeDRTAccess']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSShield_20160616.DescribeDRTAccess']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSShield20160616DescribeDRTAccessMutationOptions<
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

export function getPostXAmzTargetAWSShield20160616DescribeEmergencyContactSettingsMutationKey() {
  return [
    '#X-Amz-Target=AWSShield_20160616.DescribeEmergencyContactSettings',
    '/#X-Amz-Target=AWSShield_20160616.DescribeEmergencyContactSettings',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSShield20160616DescribeEmergencyContactSettingsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.DescribeEmergencyContactSettings']['post']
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
          (typeof client)['#X-Amz-Target=AWSShield_20160616.DescribeEmergencyContactSettings']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.DescribeEmergencyContactSettings']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.DescribeEmergencyContactSettings']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSShield20160616DescribeEmergencyContactSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSShield_20160616.DescribeEmergencyContactSettings'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSShield20160616DescribeEmergencyContactSettings<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.DescribeEmergencyContactSettings']['post']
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
                (typeof client)['#X-Amz-Target=AWSShield_20160616.DescribeEmergencyContactSettings']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSShield_20160616.DescribeEmergencyContactSettings']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSShield_20160616.DescribeEmergencyContactSettings']['post']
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
      getPostXAmzTargetAWSShield20160616DescribeEmergencyContactSettingsMutationOptions<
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

export function getPostXAmzTargetAWSShield20160616DescribeProtectionMutationKey() {
  return [
    '#X-Amz-Target=AWSShield_20160616.DescribeProtection',
    '/#X-Amz-Target=AWSShield_20160616.DescribeProtection',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSShield20160616DescribeProtectionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSShield_20160616.DescribeProtection']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSShield_20160616.DescribeProtection']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.DescribeProtection']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.DescribeProtection']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSShield20160616DescribeProtectionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSShield_20160616.DescribeProtection'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSShield20160616DescribeProtection<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSShield_20160616.DescribeProtection']['post']>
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
                (typeof client)['#X-Amz-Target=AWSShield_20160616.DescribeProtection']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSShield_20160616.DescribeProtection']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSShield_20160616.DescribeProtection']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSShield20160616DescribeProtectionMutationOptions<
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

export function getPostXAmzTargetAWSShield20160616DescribeProtectionGroupMutationKey() {
  return [
    '#X-Amz-Target=AWSShield_20160616.DescribeProtectionGroup',
    '/#X-Amz-Target=AWSShield_20160616.DescribeProtectionGroup',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSShield20160616DescribeProtectionGroupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.DescribeProtectionGroup']['post']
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
          (typeof client)['#X-Amz-Target=AWSShield_20160616.DescribeProtectionGroup']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.DescribeProtectionGroup']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.DescribeProtectionGroup']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSShield20160616DescribeProtectionGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSShield_20160616.DescribeProtectionGroup'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSShield20160616DescribeProtectionGroup<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.DescribeProtectionGroup']['post']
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
                (typeof client)['#X-Amz-Target=AWSShield_20160616.DescribeProtectionGroup']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSShield_20160616.DescribeProtectionGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSShield_20160616.DescribeProtectionGroup']['post']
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
      getPostXAmzTargetAWSShield20160616DescribeProtectionGroupMutationOptions<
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

export function getPostXAmzTargetAWSShield20160616DescribeSubscriptionMutationKey() {
  return [
    '#X-Amz-Target=AWSShield_20160616.DescribeSubscription',
    '/#X-Amz-Target=AWSShield_20160616.DescribeSubscription',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSShield20160616DescribeSubscriptionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSShield_20160616.DescribeSubscription']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSShield_20160616.DescribeSubscription']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.DescribeSubscription']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.DescribeSubscription']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSShield20160616DescribeSubscriptionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSShield_20160616.DescribeSubscription'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSShield20160616DescribeSubscription<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSShield_20160616.DescribeSubscription']['post']>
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
                (typeof client)['#X-Amz-Target=AWSShield_20160616.DescribeSubscription']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSShield_20160616.DescribeSubscription']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSShield_20160616.DescribeSubscription']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSShield20160616DescribeSubscriptionMutationOptions<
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

export function getPostXAmzTargetAWSShield20160616DisableApplicationLayerAutomaticResponseMutationKey() {
  return [
    '#X-Amz-Target=AWSShield_20160616.DisableApplicationLayerAutomaticResponse',
    '/#X-Amz-Target=AWSShield_20160616.DisableApplicationLayerAutomaticResponse',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSShield20160616DisableApplicationLayerAutomaticResponseMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.DisableApplicationLayerAutomaticResponse']['post']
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
          (typeof client)['#X-Amz-Target=AWSShield_20160616.DisableApplicationLayerAutomaticResponse']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.DisableApplicationLayerAutomaticResponse']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.DisableApplicationLayerAutomaticResponse']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSShield20160616DisableApplicationLayerAutomaticResponseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSShield_20160616.DisableApplicationLayerAutomaticResponse'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSShield20160616DisableApplicationLayerAutomaticResponse<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.DisableApplicationLayerAutomaticResponse']['post']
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
                (typeof client)['#X-Amz-Target=AWSShield_20160616.DisableApplicationLayerAutomaticResponse']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSShield_20160616.DisableApplicationLayerAutomaticResponse']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSShield_20160616.DisableApplicationLayerAutomaticResponse']['post']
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
      getPostXAmzTargetAWSShield20160616DisableApplicationLayerAutomaticResponseMutationOptions<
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

export function getPostXAmzTargetAWSShield20160616DisableProactiveEngagementMutationKey() {
  return [
    '#X-Amz-Target=AWSShield_20160616.DisableProactiveEngagement',
    '/#X-Amz-Target=AWSShield_20160616.DisableProactiveEngagement',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSShield20160616DisableProactiveEngagementMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.DisableProactiveEngagement']['post']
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
          (typeof client)['#X-Amz-Target=AWSShield_20160616.DisableProactiveEngagement']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.DisableProactiveEngagement']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.DisableProactiveEngagement']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSShield20160616DisableProactiveEngagementMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSShield_20160616.DisableProactiveEngagement'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSShield20160616DisableProactiveEngagement<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.DisableProactiveEngagement']['post']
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
                (typeof client)['#X-Amz-Target=AWSShield_20160616.DisableProactiveEngagement']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSShield_20160616.DisableProactiveEngagement']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSShield_20160616.DisableProactiveEngagement']['post']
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
      getPostXAmzTargetAWSShield20160616DisableProactiveEngagementMutationOptions<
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

export function getPostXAmzTargetAWSShield20160616DisassociateDRTLogBucketMutationKey() {
  return [
    '#X-Amz-Target=AWSShield_20160616.DisassociateDRTLogBucket',
    '/#X-Amz-Target=AWSShield_20160616.DisassociateDRTLogBucket',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSShield20160616DisassociateDRTLogBucketMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.DisassociateDRTLogBucket']['post']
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
          (typeof client)['#X-Amz-Target=AWSShield_20160616.DisassociateDRTLogBucket']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.DisassociateDRTLogBucket']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.DisassociateDRTLogBucket']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSShield20160616DisassociateDRTLogBucketMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSShield_20160616.DisassociateDRTLogBucket'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSShield20160616DisassociateDRTLogBucket<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.DisassociateDRTLogBucket']['post']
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
                (typeof client)['#X-Amz-Target=AWSShield_20160616.DisassociateDRTLogBucket']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSShield_20160616.DisassociateDRTLogBucket']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSShield_20160616.DisassociateDRTLogBucket']['post']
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
      getPostXAmzTargetAWSShield20160616DisassociateDRTLogBucketMutationOptions<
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

export function getPostXAmzTargetAWSShield20160616DisassociateDRTRoleMutationKey() {
  return [
    '#X-Amz-Target=AWSShield_20160616.DisassociateDRTRole',
    '/#X-Amz-Target=AWSShield_20160616.DisassociateDRTRole',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSShield20160616DisassociateDRTRoleMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSShield_20160616.DisassociateDRTRole']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSShield_20160616.DisassociateDRTRole']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.DisassociateDRTRole']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.DisassociateDRTRole']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSShield20160616DisassociateDRTRoleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSShield_20160616.DisassociateDRTRole'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSShield20160616DisassociateDRTRole<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSShield_20160616.DisassociateDRTRole']['post']>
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
                (typeof client)['#X-Amz-Target=AWSShield_20160616.DisassociateDRTRole']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSShield_20160616.DisassociateDRTRole']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSShield_20160616.DisassociateDRTRole']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSShield20160616DisassociateDRTRoleMutationOptions<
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

export function getPostXAmzTargetAWSShield20160616DisassociateHealthCheckMutationKey() {
  return [
    '#X-Amz-Target=AWSShield_20160616.DisassociateHealthCheck',
    '/#X-Amz-Target=AWSShield_20160616.DisassociateHealthCheck',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSShield20160616DisassociateHealthCheckMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.DisassociateHealthCheck']['post']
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
          (typeof client)['#X-Amz-Target=AWSShield_20160616.DisassociateHealthCheck']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.DisassociateHealthCheck']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.DisassociateHealthCheck']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSShield20160616DisassociateHealthCheckMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSShield_20160616.DisassociateHealthCheck'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSShield20160616DisassociateHealthCheck<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.DisassociateHealthCheck']['post']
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
                (typeof client)['#X-Amz-Target=AWSShield_20160616.DisassociateHealthCheck']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSShield_20160616.DisassociateHealthCheck']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSShield_20160616.DisassociateHealthCheck']['post']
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
      getPostXAmzTargetAWSShield20160616DisassociateHealthCheckMutationOptions<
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

export function getPostXAmzTargetAWSShield20160616EnableApplicationLayerAutomaticResponseMutationKey() {
  return [
    '#X-Amz-Target=AWSShield_20160616.EnableApplicationLayerAutomaticResponse',
    '/#X-Amz-Target=AWSShield_20160616.EnableApplicationLayerAutomaticResponse',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSShield20160616EnableApplicationLayerAutomaticResponseMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.EnableApplicationLayerAutomaticResponse']['post']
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
          (typeof client)['#X-Amz-Target=AWSShield_20160616.EnableApplicationLayerAutomaticResponse']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.EnableApplicationLayerAutomaticResponse']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.EnableApplicationLayerAutomaticResponse']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSShield20160616EnableApplicationLayerAutomaticResponseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSShield_20160616.EnableApplicationLayerAutomaticResponse'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSShield20160616EnableApplicationLayerAutomaticResponse<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.EnableApplicationLayerAutomaticResponse']['post']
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
                (typeof client)['#X-Amz-Target=AWSShield_20160616.EnableApplicationLayerAutomaticResponse']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSShield_20160616.EnableApplicationLayerAutomaticResponse']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSShield_20160616.EnableApplicationLayerAutomaticResponse']['post']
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
      getPostXAmzTargetAWSShield20160616EnableApplicationLayerAutomaticResponseMutationOptions<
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

export function getPostXAmzTargetAWSShield20160616EnableProactiveEngagementMutationKey() {
  return [
    '#X-Amz-Target=AWSShield_20160616.EnableProactiveEngagement',
    '/#X-Amz-Target=AWSShield_20160616.EnableProactiveEngagement',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSShield20160616EnableProactiveEngagementMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.EnableProactiveEngagement']['post']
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
          (typeof client)['#X-Amz-Target=AWSShield_20160616.EnableProactiveEngagement']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.EnableProactiveEngagement']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.EnableProactiveEngagement']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSShield20160616EnableProactiveEngagementMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSShield_20160616.EnableProactiveEngagement'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSShield20160616EnableProactiveEngagement<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.EnableProactiveEngagement']['post']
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
                (typeof client)['#X-Amz-Target=AWSShield_20160616.EnableProactiveEngagement']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSShield_20160616.EnableProactiveEngagement']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSShield_20160616.EnableProactiveEngagement']['post']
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
      getPostXAmzTargetAWSShield20160616EnableProactiveEngagementMutationOptions<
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

export function getPostXAmzTargetAWSShield20160616GetSubscriptionStateMutationKey() {
  return [
    '#X-Amz-Target=AWSShield_20160616.GetSubscriptionState',
    '/#X-Amz-Target=AWSShield_20160616.GetSubscriptionState',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSShield20160616GetSubscriptionStateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSShield_20160616.GetSubscriptionState']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSShield_20160616.GetSubscriptionState']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.GetSubscriptionState']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.GetSubscriptionState']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSShield20160616GetSubscriptionStateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSShield_20160616.GetSubscriptionState'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSShield20160616GetSubscriptionState<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSShield_20160616.GetSubscriptionState']['post']>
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
                (typeof client)['#X-Amz-Target=AWSShield_20160616.GetSubscriptionState']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSShield_20160616.GetSubscriptionState']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSShield_20160616.GetSubscriptionState']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSShield20160616GetSubscriptionStateMutationOptions<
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

export function getPostXAmzTargetAWSShield20160616ListAttacksMutationKey() {
  return [
    '#X-Amz-Target=AWSShield_20160616.ListAttacks',
    '/#X-Amz-Target=AWSShield_20160616.ListAttacks',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSShield20160616ListAttacksMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSShield_20160616.ListAttacks']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSShield_20160616.ListAttacks']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSShield_20160616.ListAttacks']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.ListAttacks']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSShield20160616ListAttacksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSShield_20160616.ListAttacks'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSShield20160616ListAttacks<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSShield_20160616.ListAttacks']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSShield_20160616.ListAttacks']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSShield_20160616.ListAttacks']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSShield_20160616.ListAttacks']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSShield20160616ListAttacksMutationOptions<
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

export function getPostXAmzTargetAWSShield20160616ListProtectionGroupsMutationKey() {
  return [
    '#X-Amz-Target=AWSShield_20160616.ListProtectionGroups',
    '/#X-Amz-Target=AWSShield_20160616.ListProtectionGroups',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSShield20160616ListProtectionGroupsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSShield_20160616.ListProtectionGroups']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSShield_20160616.ListProtectionGroups']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.ListProtectionGroups']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.ListProtectionGroups']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSShield20160616ListProtectionGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSShield_20160616.ListProtectionGroups'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSShield20160616ListProtectionGroups<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSShield_20160616.ListProtectionGroups']['post']>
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
                (typeof client)['#X-Amz-Target=AWSShield_20160616.ListProtectionGroups']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSShield_20160616.ListProtectionGroups']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSShield_20160616.ListProtectionGroups']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSShield20160616ListProtectionGroupsMutationOptions<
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

export function getPostXAmzTargetAWSShield20160616ListProtectionsMutationKey() {
  return [
    '#X-Amz-Target=AWSShield_20160616.ListProtections',
    '/#X-Amz-Target=AWSShield_20160616.ListProtections',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSShield20160616ListProtectionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSShield_20160616.ListProtections']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSShield_20160616.ListProtections']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.ListProtections']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.ListProtections']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSShield20160616ListProtectionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSShield_20160616.ListProtections'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSShield20160616ListProtections<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSShield_20160616.ListProtections']['post']>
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
                (typeof client)['#X-Amz-Target=AWSShield_20160616.ListProtections']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSShield_20160616.ListProtections']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSShield_20160616.ListProtections']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSShield20160616ListProtectionsMutationOptions<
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

export function getPostXAmzTargetAWSShield20160616ListResourcesInProtectionGroupMutationKey() {
  return [
    '#X-Amz-Target=AWSShield_20160616.ListResourcesInProtectionGroup',
    '/#X-Amz-Target=AWSShield_20160616.ListResourcesInProtectionGroup',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSShield20160616ListResourcesInProtectionGroupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.ListResourcesInProtectionGroup']['post']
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
          (typeof client)['#X-Amz-Target=AWSShield_20160616.ListResourcesInProtectionGroup']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.ListResourcesInProtectionGroup']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.ListResourcesInProtectionGroup']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSShield20160616ListResourcesInProtectionGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSShield_20160616.ListResourcesInProtectionGroup'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSShield20160616ListResourcesInProtectionGroup<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.ListResourcesInProtectionGroup']['post']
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
                (typeof client)['#X-Amz-Target=AWSShield_20160616.ListResourcesInProtectionGroup']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSShield_20160616.ListResourcesInProtectionGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSShield_20160616.ListResourcesInProtectionGroup']['post']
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
      getPostXAmzTargetAWSShield20160616ListResourcesInProtectionGroupMutationOptions<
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

export function getPostXAmzTargetAWSShield20160616ListTagsForResourceMutationKey() {
  return [
    '#X-Amz-Target=AWSShield_20160616.ListTagsForResource',
    '/#X-Amz-Target=AWSShield_20160616.ListTagsForResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSShield20160616ListTagsForResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSShield_20160616.ListTagsForResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSShield_20160616.ListTagsForResource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.ListTagsForResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.ListTagsForResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSShield20160616ListTagsForResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSShield_20160616.ListTagsForResource'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSShield20160616ListTagsForResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSShield_20160616.ListTagsForResource']['post']>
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
                (typeof client)['#X-Amz-Target=AWSShield_20160616.ListTagsForResource']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSShield_20160616.ListTagsForResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSShield_20160616.ListTagsForResource']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSShield20160616ListTagsForResourceMutationOptions<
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

export function getPostXAmzTargetAWSShield20160616TagResourceMutationKey() {
  return [
    '#X-Amz-Target=AWSShield_20160616.TagResource',
    '/#X-Amz-Target=AWSShield_20160616.TagResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSShield20160616TagResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSShield_20160616.TagResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSShield_20160616.TagResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSShield_20160616.TagResource']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.TagResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSShield20160616TagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSShield_20160616.TagResource'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSShield20160616TagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSShield_20160616.TagResource']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSShield_20160616.TagResource']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSShield_20160616.TagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSShield_20160616.TagResource']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSShield20160616TagResourceMutationOptions<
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

export function getPostXAmzTargetAWSShield20160616UntagResourceMutationKey() {
  return [
    '#X-Amz-Target=AWSShield_20160616.UntagResource',
    '/#X-Amz-Target=AWSShield_20160616.UntagResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSShield20160616UntagResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSShield_20160616.UntagResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSShield_20160616.UntagResource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSShield_20160616.UntagResource']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.UntagResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSShield20160616UntagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSShield_20160616.UntagResource'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSShield20160616UntagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSShield_20160616.UntagResource']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSShield_20160616.UntagResource']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSShield_20160616.UntagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSShield_20160616.UntagResource']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSShield20160616UntagResourceMutationOptions<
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

export function getPostXAmzTargetAWSShield20160616UpdateApplicationLayerAutomaticResponseMutationKey() {
  return [
    '#X-Amz-Target=AWSShield_20160616.UpdateApplicationLayerAutomaticResponse',
    '/#X-Amz-Target=AWSShield_20160616.UpdateApplicationLayerAutomaticResponse',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSShield20160616UpdateApplicationLayerAutomaticResponseMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.UpdateApplicationLayerAutomaticResponse']['post']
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
          (typeof client)['#X-Amz-Target=AWSShield_20160616.UpdateApplicationLayerAutomaticResponse']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.UpdateApplicationLayerAutomaticResponse']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.UpdateApplicationLayerAutomaticResponse']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSShield20160616UpdateApplicationLayerAutomaticResponseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSShield_20160616.UpdateApplicationLayerAutomaticResponse'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSShield20160616UpdateApplicationLayerAutomaticResponse<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.UpdateApplicationLayerAutomaticResponse']['post']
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
                (typeof client)['#X-Amz-Target=AWSShield_20160616.UpdateApplicationLayerAutomaticResponse']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSShield_20160616.UpdateApplicationLayerAutomaticResponse']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSShield_20160616.UpdateApplicationLayerAutomaticResponse']['post']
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
      getPostXAmzTargetAWSShield20160616UpdateApplicationLayerAutomaticResponseMutationOptions<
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

export function getPostXAmzTargetAWSShield20160616UpdateEmergencyContactSettingsMutationKey() {
  return [
    '#X-Amz-Target=AWSShield_20160616.UpdateEmergencyContactSettings',
    '/#X-Amz-Target=AWSShield_20160616.UpdateEmergencyContactSettings',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSShield20160616UpdateEmergencyContactSettingsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.UpdateEmergencyContactSettings']['post']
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
          (typeof client)['#X-Amz-Target=AWSShield_20160616.UpdateEmergencyContactSettings']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.UpdateEmergencyContactSettings']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.UpdateEmergencyContactSettings']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSShield20160616UpdateEmergencyContactSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSShield_20160616.UpdateEmergencyContactSettings'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSShield20160616UpdateEmergencyContactSettings<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.UpdateEmergencyContactSettings']['post']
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
                (typeof client)['#X-Amz-Target=AWSShield_20160616.UpdateEmergencyContactSettings']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSShield_20160616.UpdateEmergencyContactSettings']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSShield_20160616.UpdateEmergencyContactSettings']['post']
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
      getPostXAmzTargetAWSShield20160616UpdateEmergencyContactSettingsMutationOptions<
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

export function getPostXAmzTargetAWSShield20160616UpdateProtectionGroupMutationKey() {
  return [
    '#X-Amz-Target=AWSShield_20160616.UpdateProtectionGroup',
    '/#X-Amz-Target=AWSShield_20160616.UpdateProtectionGroup',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSShield20160616UpdateProtectionGroupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSShield_20160616.UpdateProtectionGroup']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSShield_20160616.UpdateProtectionGroup']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.UpdateProtectionGroup']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.UpdateProtectionGroup']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSShield20160616UpdateProtectionGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSShield_20160616.UpdateProtectionGroup'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSShield20160616UpdateProtectionGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSShield_20160616.UpdateProtectionGroup']['post']>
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
                (typeof client)['#X-Amz-Target=AWSShield_20160616.UpdateProtectionGroup']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSShield_20160616.UpdateProtectionGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSShield_20160616.UpdateProtectionGroup']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSShield20160616UpdateProtectionGroupMutationOptions<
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

export function getPostXAmzTargetAWSShield20160616UpdateSubscriptionMutationKey() {
  return [
    '#X-Amz-Target=AWSShield_20160616.UpdateSubscription',
    '/#X-Amz-Target=AWSShield_20160616.UpdateSubscription',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSShield20160616UpdateSubscriptionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSShield_20160616.UpdateSubscription']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSShield_20160616.UpdateSubscription']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.UpdateSubscription']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.UpdateSubscription']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSShield20160616UpdateSubscriptionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSShield_20160616.UpdateSubscription'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSShield20160616UpdateSubscription<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSShield_20160616.UpdateSubscription']['post']>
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
                (typeof client)['#X-Amz-Target=AWSShield_20160616.UpdateSubscription']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSShield_20160616.UpdateSubscription']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSShield_20160616.UpdateSubscription']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSShield20160616UpdateSubscriptionMutationOptions<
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
