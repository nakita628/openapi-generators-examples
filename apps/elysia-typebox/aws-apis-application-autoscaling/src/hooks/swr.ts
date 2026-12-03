import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getXAmzTargetAnyScaleFrontendServiceDeleteScalingPolicyKey() {
  return ['#X-Amz-Target=AnyScaleFrontendService.DeleteScalingPolicy'] as const
}

export function getXAmzTargetAnyScaleFrontendServiceDeleteScheduledActionKey() {
  return ['#X-Amz-Target=AnyScaleFrontendService.DeleteScheduledAction'] as const
}

export function getXAmzTargetAnyScaleFrontendServiceDeregisterScalableTargetKey() {
  return ['#X-Amz-Target=AnyScaleFrontendService.DeregisterScalableTarget'] as const
}

export function getXAmzTargetAnyScaleFrontendServiceDescribeScalableTargetsKey() {
  return ['#X-Amz-Target=AnyScaleFrontendService.DescribeScalableTargets'] as const
}

export function getXAmzTargetAnyScaleFrontendServiceDescribeScalingActivitiesKey() {
  return ['#X-Amz-Target=AnyScaleFrontendService.DescribeScalingActivities'] as const
}

export function getXAmzTargetAnyScaleFrontendServiceDescribeScalingPoliciesKey() {
  return ['#X-Amz-Target=AnyScaleFrontendService.DescribeScalingPolicies'] as const
}

export function getXAmzTargetAnyScaleFrontendServiceDescribeScheduledActionsKey() {
  return ['#X-Amz-Target=AnyScaleFrontendService.DescribeScheduledActions'] as const
}

export function getXAmzTargetAnyScaleFrontendServiceListTagsForResourceKey() {
  return ['#X-Amz-Target=AnyScaleFrontendService.ListTagsForResource'] as const
}

export function getXAmzTargetAnyScaleFrontendServicePutScalingPolicyKey() {
  return ['#X-Amz-Target=AnyScaleFrontendService.PutScalingPolicy'] as const
}

export function getXAmzTargetAnyScaleFrontendServicePutScheduledActionKey() {
  return ['#X-Amz-Target=AnyScaleFrontendService.PutScheduledAction'] as const
}

export function getXAmzTargetAnyScaleFrontendServiceRegisterScalableTargetKey() {
  return ['#X-Amz-Target=AnyScaleFrontendService.RegisterScalableTarget'] as const
}

export function getXAmzTargetAnyScaleFrontendServiceTagResourceKey() {
  return ['#X-Amz-Target=AnyScaleFrontendService.TagResource'] as const
}

export function getXAmzTargetAnyScaleFrontendServiceUntagResourceKey() {
  return ['#X-Amz-Target=AnyScaleFrontendService.UntagResource'] as const
}

export function getPostXAmzTargetAnyScaleFrontendServiceDeleteScalingPolicyKey() {
  return [
    '#X-Amz-Target=AnyScaleFrontendService.DeleteScalingPolicy',
    '/#X-Amz-Target=AnyScaleFrontendService.DeleteScalingPolicy',
    'POST',
  ] as const
}

export function usePostXAmzTargetAnyScaleFrontendServiceDeleteScalingPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AnyScaleFrontendService.DeleteScalingPolicy']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AnyScaleFrontendService.DeleteScalingPolicy']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AnyScaleFrontendService.DeleteScalingPolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AnyScaleFrontendService.DeleteScalingPolicy']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAnyScaleFrontendServiceDeleteScalingPolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AnyScaleFrontendService.DeleteScalingPolicy']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AnyScaleFrontendService.DeleteScalingPolicy']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AnyScaleFrontendService.DeleteScalingPolicy']['post']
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
              (typeof client)['#X-Amz-Target=AnyScaleFrontendService.DeleteScalingPolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AnyScaleFrontendService.DeleteScalingPolicy']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AnyScaleFrontendService.DeleteScalingPolicy'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAnyScaleFrontendServiceDeleteScheduledActionKey() {
  return [
    '#X-Amz-Target=AnyScaleFrontendService.DeleteScheduledAction',
    '/#X-Amz-Target=AnyScaleFrontendService.DeleteScheduledAction',
    'POST',
  ] as const
}

export function usePostXAmzTargetAnyScaleFrontendServiceDeleteScheduledAction<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AnyScaleFrontendService.DeleteScheduledAction']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AnyScaleFrontendService.DeleteScheduledAction']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AnyScaleFrontendService.DeleteScheduledAction']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AnyScaleFrontendService.DeleteScheduledAction']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAnyScaleFrontendServiceDeleteScheduledActionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AnyScaleFrontendService.DeleteScheduledAction']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AnyScaleFrontendService.DeleteScheduledAction']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AnyScaleFrontendService.DeleteScheduledAction']['post']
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
              (typeof client)['#X-Amz-Target=AnyScaleFrontendService.DeleteScheduledAction']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AnyScaleFrontendService.DeleteScheduledAction']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AnyScaleFrontendService.DeleteScheduledAction'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAnyScaleFrontendServiceDeregisterScalableTargetKey() {
  return [
    '#X-Amz-Target=AnyScaleFrontendService.DeregisterScalableTarget',
    '/#X-Amz-Target=AnyScaleFrontendService.DeregisterScalableTarget',
    'POST',
  ] as const
}

export function usePostXAmzTargetAnyScaleFrontendServiceDeregisterScalableTarget<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AnyScaleFrontendService.DeregisterScalableTarget']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AnyScaleFrontendService.DeregisterScalableTarget']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AnyScaleFrontendService.DeregisterScalableTarget']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AnyScaleFrontendService.DeregisterScalableTarget']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAnyScaleFrontendServiceDeregisterScalableTargetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AnyScaleFrontendService.DeregisterScalableTarget']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AnyScaleFrontendService.DeregisterScalableTarget']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AnyScaleFrontendService.DeregisterScalableTarget']['post']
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
              (typeof client)['#X-Amz-Target=AnyScaleFrontendService.DeregisterScalableTarget']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AnyScaleFrontendService.DeregisterScalableTarget']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AnyScaleFrontendService.DeregisterScalableTarget'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAnyScaleFrontendServiceDescribeScalableTargetsKey() {
  return [
    '#X-Amz-Target=AnyScaleFrontendService.DescribeScalableTargets',
    '/#X-Amz-Target=AnyScaleFrontendService.DescribeScalableTargets',
    'POST',
  ] as const
}

export function usePostXAmzTargetAnyScaleFrontendServiceDescribeScalableTargets<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AnyScaleFrontendService.DescribeScalableTargets']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AnyScaleFrontendService.DescribeScalableTargets']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AnyScaleFrontendService.DescribeScalableTargets']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AnyScaleFrontendService.DescribeScalableTargets']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAnyScaleFrontendServiceDescribeScalableTargetsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AnyScaleFrontendService.DescribeScalableTargets']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AnyScaleFrontendService.DescribeScalableTargets']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AnyScaleFrontendService.DescribeScalableTargets']['post']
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
              (typeof client)['#X-Amz-Target=AnyScaleFrontendService.DescribeScalableTargets']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AnyScaleFrontendService.DescribeScalableTargets']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AnyScaleFrontendService.DescribeScalableTargets'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAnyScaleFrontendServiceDescribeScalingActivitiesKey() {
  return [
    '#X-Amz-Target=AnyScaleFrontendService.DescribeScalingActivities',
    '/#X-Amz-Target=AnyScaleFrontendService.DescribeScalingActivities',
    'POST',
  ] as const
}

export function usePostXAmzTargetAnyScaleFrontendServiceDescribeScalingActivities<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AnyScaleFrontendService.DescribeScalingActivities']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AnyScaleFrontendService.DescribeScalingActivities']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AnyScaleFrontendService.DescribeScalingActivities']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AnyScaleFrontendService.DescribeScalingActivities']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAnyScaleFrontendServiceDescribeScalingActivitiesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AnyScaleFrontendService.DescribeScalingActivities']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AnyScaleFrontendService.DescribeScalingActivities']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AnyScaleFrontendService.DescribeScalingActivities']['post']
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
              (typeof client)['#X-Amz-Target=AnyScaleFrontendService.DescribeScalingActivities']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AnyScaleFrontendService.DescribeScalingActivities']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AnyScaleFrontendService.DescribeScalingActivities'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAnyScaleFrontendServiceDescribeScalingPoliciesKey() {
  return [
    '#X-Amz-Target=AnyScaleFrontendService.DescribeScalingPolicies',
    '/#X-Amz-Target=AnyScaleFrontendService.DescribeScalingPolicies',
    'POST',
  ] as const
}

export function usePostXAmzTargetAnyScaleFrontendServiceDescribeScalingPolicies<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AnyScaleFrontendService.DescribeScalingPolicies']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AnyScaleFrontendService.DescribeScalingPolicies']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AnyScaleFrontendService.DescribeScalingPolicies']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AnyScaleFrontendService.DescribeScalingPolicies']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAnyScaleFrontendServiceDescribeScalingPoliciesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AnyScaleFrontendService.DescribeScalingPolicies']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AnyScaleFrontendService.DescribeScalingPolicies']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AnyScaleFrontendService.DescribeScalingPolicies']['post']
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
              (typeof client)['#X-Amz-Target=AnyScaleFrontendService.DescribeScalingPolicies']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AnyScaleFrontendService.DescribeScalingPolicies']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AnyScaleFrontendService.DescribeScalingPolicies'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAnyScaleFrontendServiceDescribeScheduledActionsKey() {
  return [
    '#X-Amz-Target=AnyScaleFrontendService.DescribeScheduledActions',
    '/#X-Amz-Target=AnyScaleFrontendService.DescribeScheduledActions',
    'POST',
  ] as const
}

export function usePostXAmzTargetAnyScaleFrontendServiceDescribeScheduledActions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AnyScaleFrontendService.DescribeScheduledActions']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AnyScaleFrontendService.DescribeScheduledActions']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AnyScaleFrontendService.DescribeScheduledActions']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AnyScaleFrontendService.DescribeScheduledActions']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAnyScaleFrontendServiceDescribeScheduledActionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AnyScaleFrontendService.DescribeScheduledActions']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AnyScaleFrontendService.DescribeScheduledActions']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AnyScaleFrontendService.DescribeScheduledActions']['post']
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
              (typeof client)['#X-Amz-Target=AnyScaleFrontendService.DescribeScheduledActions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AnyScaleFrontendService.DescribeScheduledActions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AnyScaleFrontendService.DescribeScheduledActions'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAnyScaleFrontendServiceListTagsForResourceKey() {
  return [
    '#X-Amz-Target=AnyScaleFrontendService.ListTagsForResource',
    '/#X-Amz-Target=AnyScaleFrontendService.ListTagsForResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetAnyScaleFrontendServiceListTagsForResource<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AnyScaleFrontendService.ListTagsForResource']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AnyScaleFrontendService.ListTagsForResource']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AnyScaleFrontendService.ListTagsForResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AnyScaleFrontendService.ListTagsForResource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAnyScaleFrontendServiceListTagsForResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AnyScaleFrontendService.ListTagsForResource']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AnyScaleFrontendService.ListTagsForResource']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AnyScaleFrontendService.ListTagsForResource']['post']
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
              (typeof client)['#X-Amz-Target=AnyScaleFrontendService.ListTagsForResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AnyScaleFrontendService.ListTagsForResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AnyScaleFrontendService.ListTagsForResource'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAnyScaleFrontendServicePutScalingPolicyKey() {
  return [
    '#X-Amz-Target=AnyScaleFrontendService.PutScalingPolicy',
    '/#X-Amz-Target=AnyScaleFrontendService.PutScalingPolicy',
    'POST',
  ] as const
}

export function usePostXAmzTargetAnyScaleFrontendServicePutScalingPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AnyScaleFrontendService.PutScalingPolicy']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AnyScaleFrontendService.PutScalingPolicy']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AnyScaleFrontendService.PutScalingPolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AnyScaleFrontendService.PutScalingPolicy']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAnyScaleFrontendServicePutScalingPolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AnyScaleFrontendService.PutScalingPolicy']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AnyScaleFrontendService.PutScalingPolicy']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AnyScaleFrontendService.PutScalingPolicy']['post']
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
              (typeof client)['#X-Amz-Target=AnyScaleFrontendService.PutScalingPolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AnyScaleFrontendService.PutScalingPolicy']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AnyScaleFrontendService.PutScalingPolicy'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAnyScaleFrontendServicePutScheduledActionKey() {
  return [
    '#X-Amz-Target=AnyScaleFrontendService.PutScheduledAction',
    '/#X-Amz-Target=AnyScaleFrontendService.PutScheduledAction',
    'POST',
  ] as const
}

export function usePostXAmzTargetAnyScaleFrontendServicePutScheduledAction<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AnyScaleFrontendService.PutScheduledAction']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AnyScaleFrontendService.PutScheduledAction']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AnyScaleFrontendService.PutScheduledAction']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AnyScaleFrontendService.PutScheduledAction']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAnyScaleFrontendServicePutScheduledActionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AnyScaleFrontendService.PutScheduledAction']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AnyScaleFrontendService.PutScheduledAction']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AnyScaleFrontendService.PutScheduledAction']['post']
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
              (typeof client)['#X-Amz-Target=AnyScaleFrontendService.PutScheduledAction']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AnyScaleFrontendService.PutScheduledAction']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AnyScaleFrontendService.PutScheduledAction'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAnyScaleFrontendServiceRegisterScalableTargetKey() {
  return [
    '#X-Amz-Target=AnyScaleFrontendService.RegisterScalableTarget',
    '/#X-Amz-Target=AnyScaleFrontendService.RegisterScalableTarget',
    'POST',
  ] as const
}

export function usePostXAmzTargetAnyScaleFrontendServiceRegisterScalableTarget<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AnyScaleFrontendService.RegisterScalableTarget']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AnyScaleFrontendService.RegisterScalableTarget']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AnyScaleFrontendService.RegisterScalableTarget']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AnyScaleFrontendService.RegisterScalableTarget']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAnyScaleFrontendServiceRegisterScalableTargetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AnyScaleFrontendService.RegisterScalableTarget']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AnyScaleFrontendService.RegisterScalableTarget']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AnyScaleFrontendService.RegisterScalableTarget']['post']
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
              (typeof client)['#X-Amz-Target=AnyScaleFrontendService.RegisterScalableTarget']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AnyScaleFrontendService.RegisterScalableTarget']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AnyScaleFrontendService.RegisterScalableTarget'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAnyScaleFrontendServiceTagResourceKey() {
  return [
    '#X-Amz-Target=AnyScaleFrontendService.TagResource',
    '/#X-Amz-Target=AnyScaleFrontendService.TagResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetAnyScaleFrontendServiceTagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AnyScaleFrontendService.TagResource']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AnyScaleFrontendService.TagResource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AnyScaleFrontendService.TagResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AnyScaleFrontendService.TagResource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAnyScaleFrontendServiceTagResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AnyScaleFrontendService.TagResource']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AnyScaleFrontendService.TagResource']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AnyScaleFrontendService.TagResource']['post']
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
              (typeof client)['#X-Amz-Target=AnyScaleFrontendService.TagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AnyScaleFrontendService.TagResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AnyScaleFrontendService.TagResource'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAnyScaleFrontendServiceUntagResourceKey() {
  return [
    '#X-Amz-Target=AnyScaleFrontendService.UntagResource',
    '/#X-Amz-Target=AnyScaleFrontendService.UntagResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetAnyScaleFrontendServiceUntagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AnyScaleFrontendService.UntagResource']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AnyScaleFrontendService.UntagResource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AnyScaleFrontendService.UntagResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AnyScaleFrontendService.UntagResource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAnyScaleFrontendServiceUntagResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AnyScaleFrontendService.UntagResource']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AnyScaleFrontendService.UntagResource']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AnyScaleFrontendService.UntagResource']['post']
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
              (typeof client)['#X-Amz-Target=AnyScaleFrontendService.UntagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AnyScaleFrontendService.UntagResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AnyScaleFrontendService.UntagResource'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
