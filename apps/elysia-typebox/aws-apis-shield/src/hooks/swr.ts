import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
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

export function getPostXAmzTargetAWSShield20160616AssociateDRTLogBucketKey() {
  return [
    '#X-Amz-Target=AWSShield_20160616.AssociateDRTLogBucket',
    '/#X-Amz-Target=AWSShield_20160616.AssociateDRTLogBucket',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSShield20160616AssociateDRTLogBucket<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSShield_20160616.AssociateDRTLogBucket']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSShield_20160616.AssociateDRTLogBucket']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.AssociateDRTLogBucket']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.AssociateDRTLogBucket']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSShield20160616AssociateDRTLogBucketKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSShield_20160616.AssociateDRTLogBucket']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSShield_20160616.AssociateDRTLogBucket']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSShield_20160616.AssociateDRTLogBucket']['post']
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
              (typeof client)['#X-Amz-Target=AWSShield_20160616.AssociateDRTLogBucket']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSShield_20160616.AssociateDRTLogBucket']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSShield_20160616.AssociateDRTLogBucket'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSShield20160616AssociateDRTRoleKey() {
  return [
    '#X-Amz-Target=AWSShield_20160616.AssociateDRTRole',
    '/#X-Amz-Target=AWSShield_20160616.AssociateDRTRole',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSShield20160616AssociateDRTRole<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSShield_20160616.AssociateDRTRole']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSShield_20160616.AssociateDRTRole']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.AssociateDRTRole']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.AssociateDRTRole']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSShield20160616AssociateDRTRoleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSShield_20160616.AssociateDRTRole']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSShield_20160616.AssociateDRTRole']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSShield_20160616.AssociateDRTRole']['post']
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
              (typeof client)['#X-Amz-Target=AWSShield_20160616.AssociateDRTRole']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSShield_20160616.AssociateDRTRole']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSShield_20160616.AssociateDRTRole'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSShield20160616AssociateHealthCheckKey() {
  return [
    '#X-Amz-Target=AWSShield_20160616.AssociateHealthCheck',
    '/#X-Amz-Target=AWSShield_20160616.AssociateHealthCheck',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSShield20160616AssociateHealthCheck<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSShield_20160616.AssociateHealthCheck']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSShield_20160616.AssociateHealthCheck']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.AssociateHealthCheck']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.AssociateHealthCheck']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSShield20160616AssociateHealthCheckKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSShield_20160616.AssociateHealthCheck']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSShield_20160616.AssociateHealthCheck']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSShield_20160616.AssociateHealthCheck']['post']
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
              (typeof client)['#X-Amz-Target=AWSShield_20160616.AssociateHealthCheck']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSShield_20160616.AssociateHealthCheck']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSShield_20160616.AssociateHealthCheck'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSShield20160616AssociateProactiveEngagementDetailsKey() {
  return [
    '#X-Amz-Target=AWSShield_20160616.AssociateProactiveEngagementDetails',
    '/#X-Amz-Target=AWSShield_20160616.AssociateProactiveEngagementDetails',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSShield20160616AssociateProactiveEngagementDetails<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.AssociateProactiveEngagementDetails']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSShield_20160616.AssociateProactiveEngagementDetails']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.AssociateProactiveEngagementDetails']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.AssociateProactiveEngagementDetails']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSShield20160616AssociateProactiveEngagementDetailsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSShield_20160616.AssociateProactiveEngagementDetails']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSShield_20160616.AssociateProactiveEngagementDetails']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSShield_20160616.AssociateProactiveEngagementDetails']['post']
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
              (typeof client)['#X-Amz-Target=AWSShield_20160616.AssociateProactiveEngagementDetails']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSShield_20160616.AssociateProactiveEngagementDetails']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSShield_20160616.AssociateProactiveEngagementDetails'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSShield20160616CreateProtectionKey() {
  return [
    '#X-Amz-Target=AWSShield_20160616.CreateProtection',
    '/#X-Amz-Target=AWSShield_20160616.CreateProtection',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSShield20160616CreateProtection<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSShield_20160616.CreateProtection']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSShield_20160616.CreateProtection']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.CreateProtection']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.CreateProtection']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSShield20160616CreateProtectionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSShield_20160616.CreateProtection']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSShield_20160616.CreateProtection']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSShield_20160616.CreateProtection']['post']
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
              (typeof client)['#X-Amz-Target=AWSShield_20160616.CreateProtection']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSShield_20160616.CreateProtection']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSShield_20160616.CreateProtection'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSShield20160616CreateProtectionGroupKey() {
  return [
    '#X-Amz-Target=AWSShield_20160616.CreateProtectionGroup',
    '/#X-Amz-Target=AWSShield_20160616.CreateProtectionGroup',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSShield20160616CreateProtectionGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSShield_20160616.CreateProtectionGroup']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSShield_20160616.CreateProtectionGroup']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.CreateProtectionGroup']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.CreateProtectionGroup']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSShield20160616CreateProtectionGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSShield_20160616.CreateProtectionGroup']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSShield_20160616.CreateProtectionGroup']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSShield_20160616.CreateProtectionGroup']['post']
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
              (typeof client)['#X-Amz-Target=AWSShield_20160616.CreateProtectionGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSShield_20160616.CreateProtectionGroup']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSShield_20160616.CreateProtectionGroup'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSShield20160616CreateSubscriptionKey() {
  return [
    '#X-Amz-Target=AWSShield_20160616.CreateSubscription',
    '/#X-Amz-Target=AWSShield_20160616.CreateSubscription',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSShield20160616CreateSubscription<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSShield_20160616.CreateSubscription']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSShield_20160616.CreateSubscription']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.CreateSubscription']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.CreateSubscription']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSShield20160616CreateSubscriptionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSShield_20160616.CreateSubscription']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSShield_20160616.CreateSubscription']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSShield_20160616.CreateSubscription']['post']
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
              (typeof client)['#X-Amz-Target=AWSShield_20160616.CreateSubscription']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSShield_20160616.CreateSubscription']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSShield_20160616.CreateSubscription'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSShield20160616DeleteProtectionKey() {
  return [
    '#X-Amz-Target=AWSShield_20160616.DeleteProtection',
    '/#X-Amz-Target=AWSShield_20160616.DeleteProtection',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSShield20160616DeleteProtection<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSShield_20160616.DeleteProtection']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSShield_20160616.DeleteProtection']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.DeleteProtection']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.DeleteProtection']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSShield20160616DeleteProtectionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSShield_20160616.DeleteProtection']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSShield_20160616.DeleteProtection']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSShield_20160616.DeleteProtection']['post']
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
              (typeof client)['#X-Amz-Target=AWSShield_20160616.DeleteProtection']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSShield_20160616.DeleteProtection']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSShield_20160616.DeleteProtection'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSShield20160616DeleteProtectionGroupKey() {
  return [
    '#X-Amz-Target=AWSShield_20160616.DeleteProtectionGroup',
    '/#X-Amz-Target=AWSShield_20160616.DeleteProtectionGroup',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSShield20160616DeleteProtectionGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSShield_20160616.DeleteProtectionGroup']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSShield_20160616.DeleteProtectionGroup']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.DeleteProtectionGroup']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.DeleteProtectionGroup']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSShield20160616DeleteProtectionGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSShield_20160616.DeleteProtectionGroup']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSShield_20160616.DeleteProtectionGroup']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSShield_20160616.DeleteProtectionGroup']['post']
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
              (typeof client)['#X-Amz-Target=AWSShield_20160616.DeleteProtectionGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSShield_20160616.DeleteProtectionGroup']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSShield_20160616.DeleteProtectionGroup'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSShield20160616DeleteSubscriptionKey() {
  return [
    '#X-Amz-Target=AWSShield_20160616.DeleteSubscription',
    '/#X-Amz-Target=AWSShield_20160616.DeleteSubscription',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSShield20160616DeleteSubscription<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSShield_20160616.DeleteSubscription']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSShield_20160616.DeleteSubscription']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.DeleteSubscription']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.DeleteSubscription']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSShield20160616DeleteSubscriptionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSShield_20160616.DeleteSubscription']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSShield_20160616.DeleteSubscription']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSShield_20160616.DeleteSubscription']['post']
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
              (typeof client)['#X-Amz-Target=AWSShield_20160616.DeleteSubscription']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSShield_20160616.DeleteSubscription']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSShield_20160616.DeleteSubscription'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSShield20160616DescribeAttackKey() {
  return [
    '#X-Amz-Target=AWSShield_20160616.DescribeAttack',
    '/#X-Amz-Target=AWSShield_20160616.DescribeAttack',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSShield20160616DescribeAttack<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSShield_20160616.DescribeAttack']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSShield_20160616.DescribeAttack']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.DescribeAttack']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.DescribeAttack']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSShield20160616DescribeAttackKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSShield_20160616.DescribeAttack']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSShield_20160616.DescribeAttack']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSShield_20160616.DescribeAttack']['post']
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
              (typeof client)['#X-Amz-Target=AWSShield_20160616.DescribeAttack']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSShield_20160616.DescribeAttack']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSShield_20160616.DescribeAttack'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSShield20160616DescribeAttackStatisticsKey() {
  return [
    '#X-Amz-Target=AWSShield_20160616.DescribeAttackStatistics',
    '/#X-Amz-Target=AWSShield_20160616.DescribeAttackStatistics',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSShield20160616DescribeAttackStatistics<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.DescribeAttackStatistics']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSShield_20160616.DescribeAttackStatistics']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.DescribeAttackStatistics']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.DescribeAttackStatistics']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSShield20160616DescribeAttackStatisticsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSShield_20160616.DescribeAttackStatistics']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSShield_20160616.DescribeAttackStatistics']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSShield_20160616.DescribeAttackStatistics']['post']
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
              (typeof client)['#X-Amz-Target=AWSShield_20160616.DescribeAttackStatistics']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSShield_20160616.DescribeAttackStatistics']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSShield_20160616.DescribeAttackStatistics'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSShield20160616DescribeDRTAccessKey() {
  return [
    '#X-Amz-Target=AWSShield_20160616.DescribeDRTAccess',
    '/#X-Amz-Target=AWSShield_20160616.DescribeDRTAccess',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSShield20160616DescribeDRTAccess<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSShield_20160616.DescribeDRTAccess']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSShield_20160616.DescribeDRTAccess']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.DescribeDRTAccess']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.DescribeDRTAccess']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSShield20160616DescribeDRTAccessKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSShield_20160616.DescribeDRTAccess']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSShield_20160616.DescribeDRTAccess']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSShield_20160616.DescribeDRTAccess']['post']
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
              (typeof client)['#X-Amz-Target=AWSShield_20160616.DescribeDRTAccess']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSShield_20160616.DescribeDRTAccess']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSShield_20160616.DescribeDRTAccess'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSShield20160616DescribeEmergencyContactSettingsKey() {
  return [
    '#X-Amz-Target=AWSShield_20160616.DescribeEmergencyContactSettings',
    '/#X-Amz-Target=AWSShield_20160616.DescribeEmergencyContactSettings',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSShield20160616DescribeEmergencyContactSettings<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.DescribeEmergencyContactSettings']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSShield_20160616.DescribeEmergencyContactSettings']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.DescribeEmergencyContactSettings']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.DescribeEmergencyContactSettings']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSShield20160616DescribeEmergencyContactSettingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSShield_20160616.DescribeEmergencyContactSettings']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSShield_20160616.DescribeEmergencyContactSettings']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSShield_20160616.DescribeEmergencyContactSettings']['post']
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
              (typeof client)['#X-Amz-Target=AWSShield_20160616.DescribeEmergencyContactSettings']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSShield_20160616.DescribeEmergencyContactSettings']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSShield_20160616.DescribeEmergencyContactSettings'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSShield20160616DescribeProtectionKey() {
  return [
    '#X-Amz-Target=AWSShield_20160616.DescribeProtection',
    '/#X-Amz-Target=AWSShield_20160616.DescribeProtection',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSShield20160616DescribeProtection<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSShield_20160616.DescribeProtection']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSShield_20160616.DescribeProtection']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.DescribeProtection']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.DescribeProtection']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSShield20160616DescribeProtectionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSShield_20160616.DescribeProtection']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSShield_20160616.DescribeProtection']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSShield_20160616.DescribeProtection']['post']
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
              (typeof client)['#X-Amz-Target=AWSShield_20160616.DescribeProtection']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSShield_20160616.DescribeProtection']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSShield_20160616.DescribeProtection'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSShield20160616DescribeProtectionGroupKey() {
  return [
    '#X-Amz-Target=AWSShield_20160616.DescribeProtectionGroup',
    '/#X-Amz-Target=AWSShield_20160616.DescribeProtectionGroup',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSShield20160616DescribeProtectionGroup<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.DescribeProtectionGroup']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSShield_20160616.DescribeProtectionGroup']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.DescribeProtectionGroup']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.DescribeProtectionGroup']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSShield20160616DescribeProtectionGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSShield_20160616.DescribeProtectionGroup']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSShield_20160616.DescribeProtectionGroup']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSShield_20160616.DescribeProtectionGroup']['post']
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
              (typeof client)['#X-Amz-Target=AWSShield_20160616.DescribeProtectionGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSShield_20160616.DescribeProtectionGroup']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSShield_20160616.DescribeProtectionGroup'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSShield20160616DescribeSubscriptionKey() {
  return [
    '#X-Amz-Target=AWSShield_20160616.DescribeSubscription',
    '/#X-Amz-Target=AWSShield_20160616.DescribeSubscription',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSShield20160616DescribeSubscription<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSShield_20160616.DescribeSubscription']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSShield_20160616.DescribeSubscription']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.DescribeSubscription']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.DescribeSubscription']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSShield20160616DescribeSubscriptionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSShield_20160616.DescribeSubscription']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSShield_20160616.DescribeSubscription']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSShield_20160616.DescribeSubscription']['post']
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
              (typeof client)['#X-Amz-Target=AWSShield_20160616.DescribeSubscription']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSShield_20160616.DescribeSubscription']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSShield_20160616.DescribeSubscription'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSShield20160616DisableApplicationLayerAutomaticResponseKey() {
  return [
    '#X-Amz-Target=AWSShield_20160616.DisableApplicationLayerAutomaticResponse',
    '/#X-Amz-Target=AWSShield_20160616.DisableApplicationLayerAutomaticResponse',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSShield20160616DisableApplicationLayerAutomaticResponse<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.DisableApplicationLayerAutomaticResponse']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSShield_20160616.DisableApplicationLayerAutomaticResponse']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.DisableApplicationLayerAutomaticResponse']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.DisableApplicationLayerAutomaticResponse']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSShield20160616DisableApplicationLayerAutomaticResponseKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSShield_20160616.DisableApplicationLayerAutomaticResponse']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSShield_20160616.DisableApplicationLayerAutomaticResponse']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSShield_20160616.DisableApplicationLayerAutomaticResponse']['post']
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
              (typeof client)['#X-Amz-Target=AWSShield_20160616.DisableApplicationLayerAutomaticResponse']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSShield_20160616.DisableApplicationLayerAutomaticResponse']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSShield_20160616.DisableApplicationLayerAutomaticResponse'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSShield20160616DisableProactiveEngagementKey() {
  return [
    '#X-Amz-Target=AWSShield_20160616.DisableProactiveEngagement',
    '/#X-Amz-Target=AWSShield_20160616.DisableProactiveEngagement',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSShield20160616DisableProactiveEngagement<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.DisableProactiveEngagement']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSShield_20160616.DisableProactiveEngagement']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.DisableProactiveEngagement']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.DisableProactiveEngagement']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSShield20160616DisableProactiveEngagementKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSShield_20160616.DisableProactiveEngagement']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSShield_20160616.DisableProactiveEngagement']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSShield_20160616.DisableProactiveEngagement']['post']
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
              (typeof client)['#X-Amz-Target=AWSShield_20160616.DisableProactiveEngagement']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSShield_20160616.DisableProactiveEngagement']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSShield_20160616.DisableProactiveEngagement'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSShield20160616DisassociateDRTLogBucketKey() {
  return [
    '#X-Amz-Target=AWSShield_20160616.DisassociateDRTLogBucket',
    '/#X-Amz-Target=AWSShield_20160616.DisassociateDRTLogBucket',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSShield20160616DisassociateDRTLogBucket<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.DisassociateDRTLogBucket']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSShield_20160616.DisassociateDRTLogBucket']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.DisassociateDRTLogBucket']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.DisassociateDRTLogBucket']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSShield20160616DisassociateDRTLogBucketKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSShield_20160616.DisassociateDRTLogBucket']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSShield_20160616.DisassociateDRTLogBucket']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSShield_20160616.DisassociateDRTLogBucket']['post']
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
              (typeof client)['#X-Amz-Target=AWSShield_20160616.DisassociateDRTLogBucket']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSShield_20160616.DisassociateDRTLogBucket']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSShield_20160616.DisassociateDRTLogBucket'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSShield20160616DisassociateDRTRoleKey() {
  return [
    '#X-Amz-Target=AWSShield_20160616.DisassociateDRTRole',
    '/#X-Amz-Target=AWSShield_20160616.DisassociateDRTRole',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSShield20160616DisassociateDRTRole<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSShield_20160616.DisassociateDRTRole']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSShield_20160616.DisassociateDRTRole']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.DisassociateDRTRole']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.DisassociateDRTRole']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSShield20160616DisassociateDRTRoleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSShield_20160616.DisassociateDRTRole']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSShield_20160616.DisassociateDRTRole']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSShield_20160616.DisassociateDRTRole']['post']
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
              (typeof client)['#X-Amz-Target=AWSShield_20160616.DisassociateDRTRole']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSShield_20160616.DisassociateDRTRole']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSShield_20160616.DisassociateDRTRole'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSShield20160616DisassociateHealthCheckKey() {
  return [
    '#X-Amz-Target=AWSShield_20160616.DisassociateHealthCheck',
    '/#X-Amz-Target=AWSShield_20160616.DisassociateHealthCheck',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSShield20160616DisassociateHealthCheck<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.DisassociateHealthCheck']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSShield_20160616.DisassociateHealthCheck']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.DisassociateHealthCheck']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.DisassociateHealthCheck']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSShield20160616DisassociateHealthCheckKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSShield_20160616.DisassociateHealthCheck']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSShield_20160616.DisassociateHealthCheck']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSShield_20160616.DisassociateHealthCheck']['post']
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
              (typeof client)['#X-Amz-Target=AWSShield_20160616.DisassociateHealthCheck']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSShield_20160616.DisassociateHealthCheck']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSShield_20160616.DisassociateHealthCheck'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSShield20160616EnableApplicationLayerAutomaticResponseKey() {
  return [
    '#X-Amz-Target=AWSShield_20160616.EnableApplicationLayerAutomaticResponse',
    '/#X-Amz-Target=AWSShield_20160616.EnableApplicationLayerAutomaticResponse',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSShield20160616EnableApplicationLayerAutomaticResponse<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.EnableApplicationLayerAutomaticResponse']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSShield_20160616.EnableApplicationLayerAutomaticResponse']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.EnableApplicationLayerAutomaticResponse']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.EnableApplicationLayerAutomaticResponse']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSShield20160616EnableApplicationLayerAutomaticResponseKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSShield_20160616.EnableApplicationLayerAutomaticResponse']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSShield_20160616.EnableApplicationLayerAutomaticResponse']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSShield_20160616.EnableApplicationLayerAutomaticResponse']['post']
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
              (typeof client)['#X-Amz-Target=AWSShield_20160616.EnableApplicationLayerAutomaticResponse']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSShield_20160616.EnableApplicationLayerAutomaticResponse']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSShield_20160616.EnableApplicationLayerAutomaticResponse'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSShield20160616EnableProactiveEngagementKey() {
  return [
    '#X-Amz-Target=AWSShield_20160616.EnableProactiveEngagement',
    '/#X-Amz-Target=AWSShield_20160616.EnableProactiveEngagement',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSShield20160616EnableProactiveEngagement<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.EnableProactiveEngagement']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSShield_20160616.EnableProactiveEngagement']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.EnableProactiveEngagement']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.EnableProactiveEngagement']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSShield20160616EnableProactiveEngagementKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSShield_20160616.EnableProactiveEngagement']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSShield_20160616.EnableProactiveEngagement']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSShield_20160616.EnableProactiveEngagement']['post']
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
              (typeof client)['#X-Amz-Target=AWSShield_20160616.EnableProactiveEngagement']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSShield_20160616.EnableProactiveEngagement']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSShield_20160616.EnableProactiveEngagement'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSShield20160616GetSubscriptionStateKey() {
  return [
    '#X-Amz-Target=AWSShield_20160616.GetSubscriptionState',
    '/#X-Amz-Target=AWSShield_20160616.GetSubscriptionState',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSShield20160616GetSubscriptionState<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSShield_20160616.GetSubscriptionState']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSShield_20160616.GetSubscriptionState']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.GetSubscriptionState']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.GetSubscriptionState']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSShield20160616GetSubscriptionStateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSShield_20160616.GetSubscriptionState']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSShield_20160616.GetSubscriptionState']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSShield_20160616.GetSubscriptionState']['post']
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
              (typeof client)['#X-Amz-Target=AWSShield_20160616.GetSubscriptionState']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSShield_20160616.GetSubscriptionState']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSShield_20160616.GetSubscriptionState'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSShield20160616ListAttacksKey() {
  return [
    '#X-Amz-Target=AWSShield_20160616.ListAttacks',
    '/#X-Amz-Target=AWSShield_20160616.ListAttacks',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSShield20160616ListAttacks<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSShield_20160616.ListAttacks']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSShield_20160616.ListAttacks']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSShield_20160616.ListAttacks']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.ListAttacks']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSShield20160616ListAttacksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSShield_20160616.ListAttacks']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSShield_20160616.ListAttacks']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSShield_20160616.ListAttacks']['post']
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
              (typeof client)['#X-Amz-Target=AWSShield_20160616.ListAttacks']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSShield_20160616.ListAttacks']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSShield_20160616.ListAttacks'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSShield20160616ListProtectionGroupsKey() {
  return [
    '#X-Amz-Target=AWSShield_20160616.ListProtectionGroups',
    '/#X-Amz-Target=AWSShield_20160616.ListProtectionGroups',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSShield20160616ListProtectionGroups<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSShield_20160616.ListProtectionGroups']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSShield_20160616.ListProtectionGroups']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.ListProtectionGroups']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.ListProtectionGroups']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSShield20160616ListProtectionGroupsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSShield_20160616.ListProtectionGroups']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSShield_20160616.ListProtectionGroups']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSShield_20160616.ListProtectionGroups']['post']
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
              (typeof client)['#X-Amz-Target=AWSShield_20160616.ListProtectionGroups']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSShield_20160616.ListProtectionGroups']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSShield_20160616.ListProtectionGroups'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSShield20160616ListProtectionsKey() {
  return [
    '#X-Amz-Target=AWSShield_20160616.ListProtections',
    '/#X-Amz-Target=AWSShield_20160616.ListProtections',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSShield20160616ListProtections<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSShield_20160616.ListProtections']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSShield_20160616.ListProtections']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.ListProtections']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.ListProtections']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSShield20160616ListProtectionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSShield_20160616.ListProtections']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSShield_20160616.ListProtections']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSShield_20160616.ListProtections']['post']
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
              (typeof client)['#X-Amz-Target=AWSShield_20160616.ListProtections']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSShield_20160616.ListProtections']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSShield_20160616.ListProtections'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSShield20160616ListResourcesInProtectionGroupKey() {
  return [
    '#X-Amz-Target=AWSShield_20160616.ListResourcesInProtectionGroup',
    '/#X-Amz-Target=AWSShield_20160616.ListResourcesInProtectionGroup',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSShield20160616ListResourcesInProtectionGroup<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.ListResourcesInProtectionGroup']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSShield_20160616.ListResourcesInProtectionGroup']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.ListResourcesInProtectionGroup']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.ListResourcesInProtectionGroup']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSShield20160616ListResourcesInProtectionGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSShield_20160616.ListResourcesInProtectionGroup']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSShield_20160616.ListResourcesInProtectionGroup']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSShield_20160616.ListResourcesInProtectionGroup']['post']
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
              (typeof client)['#X-Amz-Target=AWSShield_20160616.ListResourcesInProtectionGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSShield_20160616.ListResourcesInProtectionGroup']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSShield_20160616.ListResourcesInProtectionGroup'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSShield20160616ListTagsForResourceKey() {
  return [
    '#X-Amz-Target=AWSShield_20160616.ListTagsForResource',
    '/#X-Amz-Target=AWSShield_20160616.ListTagsForResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSShield20160616ListTagsForResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSShield_20160616.ListTagsForResource']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSShield_20160616.ListTagsForResource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.ListTagsForResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.ListTagsForResource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSShield20160616ListTagsForResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSShield_20160616.ListTagsForResource']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSShield_20160616.ListTagsForResource']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSShield_20160616.ListTagsForResource']['post']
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
              (typeof client)['#X-Amz-Target=AWSShield_20160616.ListTagsForResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSShield_20160616.ListTagsForResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSShield_20160616.ListTagsForResource'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSShield20160616TagResourceKey() {
  return [
    '#X-Amz-Target=AWSShield_20160616.TagResource',
    '/#X-Amz-Target=AWSShield_20160616.TagResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSShield20160616TagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSShield_20160616.TagResource']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSShield_20160616.TagResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSShield_20160616.TagResource']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.TagResource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSShield20160616TagResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSShield_20160616.TagResource']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSShield_20160616.TagResource']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSShield_20160616.TagResource']['post']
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
              (typeof client)['#X-Amz-Target=AWSShield_20160616.TagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSShield_20160616.TagResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSShield_20160616.TagResource'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSShield20160616UntagResourceKey() {
  return [
    '#X-Amz-Target=AWSShield_20160616.UntagResource',
    '/#X-Amz-Target=AWSShield_20160616.UntagResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSShield20160616UntagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSShield_20160616.UntagResource']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSShield_20160616.UntagResource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSShield_20160616.UntagResource']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.UntagResource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSShield20160616UntagResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSShield_20160616.UntagResource']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSShield_20160616.UntagResource']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSShield_20160616.UntagResource']['post']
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
              (typeof client)['#X-Amz-Target=AWSShield_20160616.UntagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSShield_20160616.UntagResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSShield_20160616.UntagResource'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSShield20160616UpdateApplicationLayerAutomaticResponseKey() {
  return [
    '#X-Amz-Target=AWSShield_20160616.UpdateApplicationLayerAutomaticResponse',
    '/#X-Amz-Target=AWSShield_20160616.UpdateApplicationLayerAutomaticResponse',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSShield20160616UpdateApplicationLayerAutomaticResponse<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.UpdateApplicationLayerAutomaticResponse']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSShield_20160616.UpdateApplicationLayerAutomaticResponse']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.UpdateApplicationLayerAutomaticResponse']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.UpdateApplicationLayerAutomaticResponse']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSShield20160616UpdateApplicationLayerAutomaticResponseKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSShield_20160616.UpdateApplicationLayerAutomaticResponse']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSShield_20160616.UpdateApplicationLayerAutomaticResponse']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSShield_20160616.UpdateApplicationLayerAutomaticResponse']['post']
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
              (typeof client)['#X-Amz-Target=AWSShield_20160616.UpdateApplicationLayerAutomaticResponse']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSShield_20160616.UpdateApplicationLayerAutomaticResponse']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSShield_20160616.UpdateApplicationLayerAutomaticResponse'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSShield20160616UpdateEmergencyContactSettingsKey() {
  return [
    '#X-Amz-Target=AWSShield_20160616.UpdateEmergencyContactSettings',
    '/#X-Amz-Target=AWSShield_20160616.UpdateEmergencyContactSettings',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSShield20160616UpdateEmergencyContactSettings<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.UpdateEmergencyContactSettings']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSShield_20160616.UpdateEmergencyContactSettings']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.UpdateEmergencyContactSettings']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.UpdateEmergencyContactSettings']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSShield20160616UpdateEmergencyContactSettingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSShield_20160616.UpdateEmergencyContactSettings']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSShield_20160616.UpdateEmergencyContactSettings']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSShield_20160616.UpdateEmergencyContactSettings']['post']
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
              (typeof client)['#X-Amz-Target=AWSShield_20160616.UpdateEmergencyContactSettings']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSShield_20160616.UpdateEmergencyContactSettings']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSShield_20160616.UpdateEmergencyContactSettings'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSShield20160616UpdateProtectionGroupKey() {
  return [
    '#X-Amz-Target=AWSShield_20160616.UpdateProtectionGroup',
    '/#X-Amz-Target=AWSShield_20160616.UpdateProtectionGroup',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSShield20160616UpdateProtectionGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSShield_20160616.UpdateProtectionGroup']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSShield_20160616.UpdateProtectionGroup']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.UpdateProtectionGroup']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.UpdateProtectionGroup']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSShield20160616UpdateProtectionGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSShield_20160616.UpdateProtectionGroup']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSShield_20160616.UpdateProtectionGroup']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSShield_20160616.UpdateProtectionGroup']['post']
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
              (typeof client)['#X-Amz-Target=AWSShield_20160616.UpdateProtectionGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSShield_20160616.UpdateProtectionGroup']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSShield_20160616.UpdateProtectionGroup'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSShield20160616UpdateSubscriptionKey() {
  return [
    '#X-Amz-Target=AWSShield_20160616.UpdateSubscription',
    '/#X-Amz-Target=AWSShield_20160616.UpdateSubscription',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSShield20160616UpdateSubscription<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSShield_20160616.UpdateSubscription']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSShield_20160616.UpdateSubscription']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.UpdateSubscription']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSShield_20160616.UpdateSubscription']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSShield20160616UpdateSubscriptionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSShield_20160616.UpdateSubscription']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSShield_20160616.UpdateSubscription']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSShield_20160616.UpdateSubscription']['post']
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
              (typeof client)['#X-Amz-Target=AWSShield_20160616.UpdateSubscription']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSShield_20160616.UpdateSubscription']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSShield_20160616.UpdateSubscription'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
