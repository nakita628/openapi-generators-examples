import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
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

export function getPostXAmzTargetAnyScaleFrontendServiceDeleteScalingPolicyMutationKey() {
  return [
    '#X-Amz-Target=AnyScaleFrontendService.DeleteScalingPolicy',
    '/#X-Amz-Target=AnyScaleFrontendService.DeleteScalingPolicy',
    'POST',
  ] as const
}

export function getPostXAmzTargetAnyScaleFrontendServiceDeleteScalingPolicyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AnyScaleFrontendService.DeleteScalingPolicy']['post']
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
          (typeof client)['#X-Amz-Target=AnyScaleFrontendService.DeleteScalingPolicy']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AnyScaleFrontendService.DeleteScalingPolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AnyScaleFrontendService.DeleteScalingPolicy']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAnyScaleFrontendServiceDeleteScalingPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AnyScaleFrontendService.DeleteScalingPolicy'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAnyScaleFrontendServiceDeleteScalingPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AnyScaleFrontendService.DeleteScalingPolicy']['post']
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
                (typeof client)['#X-Amz-Target=AnyScaleFrontendService.DeleteScalingPolicy']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AnyScaleFrontendService.DeleteScalingPolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AnyScaleFrontendService.DeleteScalingPolicy']['post']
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
      getPostXAmzTargetAnyScaleFrontendServiceDeleteScalingPolicyMutationOptions<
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

export function getPostXAmzTargetAnyScaleFrontendServiceDeleteScheduledActionMutationKey() {
  return [
    '#X-Amz-Target=AnyScaleFrontendService.DeleteScheduledAction',
    '/#X-Amz-Target=AnyScaleFrontendService.DeleteScheduledAction',
    'POST',
  ] as const
}

export function getPostXAmzTargetAnyScaleFrontendServiceDeleteScheduledActionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AnyScaleFrontendService.DeleteScheduledAction']['post']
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
          (typeof client)['#X-Amz-Target=AnyScaleFrontendService.DeleteScheduledAction']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AnyScaleFrontendService.DeleteScheduledAction']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AnyScaleFrontendService.DeleteScheduledAction']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAnyScaleFrontendServiceDeleteScheduledActionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AnyScaleFrontendService.DeleteScheduledAction'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAnyScaleFrontendServiceDeleteScheduledAction<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AnyScaleFrontendService.DeleteScheduledAction']['post']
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
                (typeof client)['#X-Amz-Target=AnyScaleFrontendService.DeleteScheduledAction']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AnyScaleFrontendService.DeleteScheduledAction']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AnyScaleFrontendService.DeleteScheduledAction']['post']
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
      getPostXAmzTargetAnyScaleFrontendServiceDeleteScheduledActionMutationOptions<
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

export function getPostXAmzTargetAnyScaleFrontendServiceDeregisterScalableTargetMutationKey() {
  return [
    '#X-Amz-Target=AnyScaleFrontendService.DeregisterScalableTarget',
    '/#X-Amz-Target=AnyScaleFrontendService.DeregisterScalableTarget',
    'POST',
  ] as const
}

export function getPostXAmzTargetAnyScaleFrontendServiceDeregisterScalableTargetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AnyScaleFrontendService.DeregisterScalableTarget']['post']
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
          (typeof client)['#X-Amz-Target=AnyScaleFrontendService.DeregisterScalableTarget']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AnyScaleFrontendService.DeregisterScalableTarget']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AnyScaleFrontendService.DeregisterScalableTarget']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAnyScaleFrontendServiceDeregisterScalableTargetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AnyScaleFrontendService.DeregisterScalableTarget'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAnyScaleFrontendServiceDeregisterScalableTarget<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AnyScaleFrontendService.DeregisterScalableTarget']['post']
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
                (typeof client)['#X-Amz-Target=AnyScaleFrontendService.DeregisterScalableTarget']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AnyScaleFrontendService.DeregisterScalableTarget']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AnyScaleFrontendService.DeregisterScalableTarget']['post']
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
      getPostXAmzTargetAnyScaleFrontendServiceDeregisterScalableTargetMutationOptions<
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

export function getPostXAmzTargetAnyScaleFrontendServiceDescribeScalableTargetsMutationKey() {
  return [
    '#X-Amz-Target=AnyScaleFrontendService.DescribeScalableTargets',
    '/#X-Amz-Target=AnyScaleFrontendService.DescribeScalableTargets',
    'POST',
  ] as const
}

export function getPostXAmzTargetAnyScaleFrontendServiceDescribeScalableTargetsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AnyScaleFrontendService.DescribeScalableTargets']['post']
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
          (typeof client)['#X-Amz-Target=AnyScaleFrontendService.DescribeScalableTargets']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AnyScaleFrontendService.DescribeScalableTargets']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AnyScaleFrontendService.DescribeScalableTargets']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAnyScaleFrontendServiceDescribeScalableTargetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AnyScaleFrontendService.DescribeScalableTargets'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAnyScaleFrontendServiceDescribeScalableTargets<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AnyScaleFrontendService.DescribeScalableTargets']['post']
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
                (typeof client)['#X-Amz-Target=AnyScaleFrontendService.DescribeScalableTargets']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AnyScaleFrontendService.DescribeScalableTargets']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AnyScaleFrontendService.DescribeScalableTargets']['post']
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
      getPostXAmzTargetAnyScaleFrontendServiceDescribeScalableTargetsMutationOptions<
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

export function getPostXAmzTargetAnyScaleFrontendServiceDescribeScalingActivitiesMutationKey() {
  return [
    '#X-Amz-Target=AnyScaleFrontendService.DescribeScalingActivities',
    '/#X-Amz-Target=AnyScaleFrontendService.DescribeScalingActivities',
    'POST',
  ] as const
}

export function getPostXAmzTargetAnyScaleFrontendServiceDescribeScalingActivitiesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AnyScaleFrontendService.DescribeScalingActivities']['post']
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
          (typeof client)['#X-Amz-Target=AnyScaleFrontendService.DescribeScalingActivities']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AnyScaleFrontendService.DescribeScalingActivities']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AnyScaleFrontendService.DescribeScalingActivities']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAnyScaleFrontendServiceDescribeScalingActivitiesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AnyScaleFrontendService.DescribeScalingActivities'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAnyScaleFrontendServiceDescribeScalingActivities<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AnyScaleFrontendService.DescribeScalingActivities']['post']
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
                (typeof client)['#X-Amz-Target=AnyScaleFrontendService.DescribeScalingActivities']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AnyScaleFrontendService.DescribeScalingActivities']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AnyScaleFrontendService.DescribeScalingActivities']['post']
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
      getPostXAmzTargetAnyScaleFrontendServiceDescribeScalingActivitiesMutationOptions<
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

export function getPostXAmzTargetAnyScaleFrontendServiceDescribeScalingPoliciesMutationKey() {
  return [
    '#X-Amz-Target=AnyScaleFrontendService.DescribeScalingPolicies',
    '/#X-Amz-Target=AnyScaleFrontendService.DescribeScalingPolicies',
    'POST',
  ] as const
}

export function getPostXAmzTargetAnyScaleFrontendServiceDescribeScalingPoliciesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AnyScaleFrontendService.DescribeScalingPolicies']['post']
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
          (typeof client)['#X-Amz-Target=AnyScaleFrontendService.DescribeScalingPolicies']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AnyScaleFrontendService.DescribeScalingPolicies']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AnyScaleFrontendService.DescribeScalingPolicies']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAnyScaleFrontendServiceDescribeScalingPoliciesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AnyScaleFrontendService.DescribeScalingPolicies'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAnyScaleFrontendServiceDescribeScalingPolicies<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AnyScaleFrontendService.DescribeScalingPolicies']['post']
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
                (typeof client)['#X-Amz-Target=AnyScaleFrontendService.DescribeScalingPolicies']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AnyScaleFrontendService.DescribeScalingPolicies']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AnyScaleFrontendService.DescribeScalingPolicies']['post']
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
      getPostXAmzTargetAnyScaleFrontendServiceDescribeScalingPoliciesMutationOptions<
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

export function getPostXAmzTargetAnyScaleFrontendServiceDescribeScheduledActionsMutationKey() {
  return [
    '#X-Amz-Target=AnyScaleFrontendService.DescribeScheduledActions',
    '/#X-Amz-Target=AnyScaleFrontendService.DescribeScheduledActions',
    'POST',
  ] as const
}

export function getPostXAmzTargetAnyScaleFrontendServiceDescribeScheduledActionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AnyScaleFrontendService.DescribeScheduledActions']['post']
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
          (typeof client)['#X-Amz-Target=AnyScaleFrontendService.DescribeScheduledActions']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AnyScaleFrontendService.DescribeScheduledActions']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AnyScaleFrontendService.DescribeScheduledActions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAnyScaleFrontendServiceDescribeScheduledActionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AnyScaleFrontendService.DescribeScheduledActions'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAnyScaleFrontendServiceDescribeScheduledActions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AnyScaleFrontendService.DescribeScheduledActions']['post']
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
                (typeof client)['#X-Amz-Target=AnyScaleFrontendService.DescribeScheduledActions']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AnyScaleFrontendService.DescribeScheduledActions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AnyScaleFrontendService.DescribeScheduledActions']['post']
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
      getPostXAmzTargetAnyScaleFrontendServiceDescribeScheduledActionsMutationOptions<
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

export function getPostXAmzTargetAnyScaleFrontendServiceListTagsForResourceMutationKey() {
  return [
    '#X-Amz-Target=AnyScaleFrontendService.ListTagsForResource',
    '/#X-Amz-Target=AnyScaleFrontendService.ListTagsForResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetAnyScaleFrontendServiceListTagsForResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AnyScaleFrontendService.ListTagsForResource']['post']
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
          (typeof client)['#X-Amz-Target=AnyScaleFrontendService.ListTagsForResource']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AnyScaleFrontendService.ListTagsForResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AnyScaleFrontendService.ListTagsForResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAnyScaleFrontendServiceListTagsForResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AnyScaleFrontendService.ListTagsForResource'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAnyScaleFrontendServiceListTagsForResource<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AnyScaleFrontendService.ListTagsForResource']['post']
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
                (typeof client)['#X-Amz-Target=AnyScaleFrontendService.ListTagsForResource']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AnyScaleFrontendService.ListTagsForResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AnyScaleFrontendService.ListTagsForResource']['post']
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
      getPostXAmzTargetAnyScaleFrontendServiceListTagsForResourceMutationOptions<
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

export function getPostXAmzTargetAnyScaleFrontendServicePutScalingPolicyMutationKey() {
  return [
    '#X-Amz-Target=AnyScaleFrontendService.PutScalingPolicy',
    '/#X-Amz-Target=AnyScaleFrontendService.PutScalingPolicy',
    'POST',
  ] as const
}

export function getPostXAmzTargetAnyScaleFrontendServicePutScalingPolicyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AnyScaleFrontendService.PutScalingPolicy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AnyScaleFrontendService.PutScalingPolicy']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AnyScaleFrontendService.PutScalingPolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AnyScaleFrontendService.PutScalingPolicy']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAnyScaleFrontendServicePutScalingPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AnyScaleFrontendService.PutScalingPolicy'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAnyScaleFrontendServicePutScalingPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AnyScaleFrontendService.PutScalingPolicy']['post']>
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
                (typeof client)['#X-Amz-Target=AnyScaleFrontendService.PutScalingPolicy']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AnyScaleFrontendService.PutScalingPolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AnyScaleFrontendService.PutScalingPolicy']['post']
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
      getPostXAmzTargetAnyScaleFrontendServicePutScalingPolicyMutationOptions<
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

export function getPostXAmzTargetAnyScaleFrontendServicePutScheduledActionMutationKey() {
  return [
    '#X-Amz-Target=AnyScaleFrontendService.PutScheduledAction',
    '/#X-Amz-Target=AnyScaleFrontendService.PutScheduledAction',
    'POST',
  ] as const
}

export function getPostXAmzTargetAnyScaleFrontendServicePutScheduledActionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AnyScaleFrontendService.PutScheduledAction']['post']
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
          (typeof client)['#X-Amz-Target=AnyScaleFrontendService.PutScheduledAction']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AnyScaleFrontendService.PutScheduledAction']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AnyScaleFrontendService.PutScheduledAction']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAnyScaleFrontendServicePutScheduledActionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AnyScaleFrontendService.PutScheduledAction'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAnyScaleFrontendServicePutScheduledAction<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AnyScaleFrontendService.PutScheduledAction']['post']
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
                (typeof client)['#X-Amz-Target=AnyScaleFrontendService.PutScheduledAction']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AnyScaleFrontendService.PutScheduledAction']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AnyScaleFrontendService.PutScheduledAction']['post']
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
      getPostXAmzTargetAnyScaleFrontendServicePutScheduledActionMutationOptions<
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

export function getPostXAmzTargetAnyScaleFrontendServiceRegisterScalableTargetMutationKey() {
  return [
    '#X-Amz-Target=AnyScaleFrontendService.RegisterScalableTarget',
    '/#X-Amz-Target=AnyScaleFrontendService.RegisterScalableTarget',
    'POST',
  ] as const
}

export function getPostXAmzTargetAnyScaleFrontendServiceRegisterScalableTargetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AnyScaleFrontendService.RegisterScalableTarget']['post']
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
          (typeof client)['#X-Amz-Target=AnyScaleFrontendService.RegisterScalableTarget']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AnyScaleFrontendService.RegisterScalableTarget']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AnyScaleFrontendService.RegisterScalableTarget']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAnyScaleFrontendServiceRegisterScalableTargetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AnyScaleFrontendService.RegisterScalableTarget'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAnyScaleFrontendServiceRegisterScalableTarget<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AnyScaleFrontendService.RegisterScalableTarget']['post']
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
                (typeof client)['#X-Amz-Target=AnyScaleFrontendService.RegisterScalableTarget']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AnyScaleFrontendService.RegisterScalableTarget']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AnyScaleFrontendService.RegisterScalableTarget']['post']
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
      getPostXAmzTargetAnyScaleFrontendServiceRegisterScalableTargetMutationOptions<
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

export function getPostXAmzTargetAnyScaleFrontendServiceTagResourceMutationKey() {
  return [
    '#X-Amz-Target=AnyScaleFrontendService.TagResource',
    '/#X-Amz-Target=AnyScaleFrontendService.TagResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetAnyScaleFrontendServiceTagResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AnyScaleFrontendService.TagResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AnyScaleFrontendService.TagResource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AnyScaleFrontendService.TagResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AnyScaleFrontendService.TagResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAnyScaleFrontendServiceTagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AnyScaleFrontendService.TagResource'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAnyScaleFrontendServiceTagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AnyScaleFrontendService.TagResource']['post']>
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
                (typeof client)['#X-Amz-Target=AnyScaleFrontendService.TagResource']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AnyScaleFrontendService.TagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AnyScaleFrontendService.TagResource']['post']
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
    const mutationDefaults = getPostXAmzTargetAnyScaleFrontendServiceTagResourceMutationOptions<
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

export function getPostXAmzTargetAnyScaleFrontendServiceUntagResourceMutationKey() {
  return [
    '#X-Amz-Target=AnyScaleFrontendService.UntagResource',
    '/#X-Amz-Target=AnyScaleFrontendService.UntagResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetAnyScaleFrontendServiceUntagResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AnyScaleFrontendService.UntagResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AnyScaleFrontendService.UntagResource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AnyScaleFrontendService.UntagResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AnyScaleFrontendService.UntagResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAnyScaleFrontendServiceUntagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AnyScaleFrontendService.UntagResource'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAnyScaleFrontendServiceUntagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AnyScaleFrontendService.UntagResource']['post']>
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
                (typeof client)['#X-Amz-Target=AnyScaleFrontendService.UntagResource']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AnyScaleFrontendService.UntagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AnyScaleFrontendService.UntagResource']['post']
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
    const mutationDefaults = getPostXAmzTargetAnyScaleFrontendServiceUntagResourceMutationOptions<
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
