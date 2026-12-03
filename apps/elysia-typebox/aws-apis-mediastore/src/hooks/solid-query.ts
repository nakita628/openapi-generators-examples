import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getXAmzTargetMediaStore20170901CreateContainerKey() {
  return ['#X-Amz-Target=MediaStore_20170901.CreateContainer'] as const
}

export function getXAmzTargetMediaStore20170901DeleteContainerKey() {
  return ['#X-Amz-Target=MediaStore_20170901.DeleteContainer'] as const
}

export function getXAmzTargetMediaStore20170901DeleteContainerPolicyKey() {
  return ['#X-Amz-Target=MediaStore_20170901.DeleteContainerPolicy'] as const
}

export function getXAmzTargetMediaStore20170901DeleteCorsPolicyKey() {
  return ['#X-Amz-Target=MediaStore_20170901.DeleteCorsPolicy'] as const
}

export function getXAmzTargetMediaStore20170901DeleteLifecyclePolicyKey() {
  return ['#X-Amz-Target=MediaStore_20170901.DeleteLifecyclePolicy'] as const
}

export function getXAmzTargetMediaStore20170901DeleteMetricPolicyKey() {
  return ['#X-Amz-Target=MediaStore_20170901.DeleteMetricPolicy'] as const
}

export function getXAmzTargetMediaStore20170901DescribeContainerKey() {
  return ['#X-Amz-Target=MediaStore_20170901.DescribeContainer'] as const
}

export function getXAmzTargetMediaStore20170901GetContainerPolicyKey() {
  return ['#X-Amz-Target=MediaStore_20170901.GetContainerPolicy'] as const
}

export function getXAmzTargetMediaStore20170901GetCorsPolicyKey() {
  return ['#X-Amz-Target=MediaStore_20170901.GetCorsPolicy'] as const
}

export function getXAmzTargetMediaStore20170901GetLifecyclePolicyKey() {
  return ['#X-Amz-Target=MediaStore_20170901.GetLifecyclePolicy'] as const
}

export function getXAmzTargetMediaStore20170901GetMetricPolicyKey() {
  return ['#X-Amz-Target=MediaStore_20170901.GetMetricPolicy'] as const
}

export function getXAmzTargetMediaStore20170901ListContainersKey() {
  return ['#X-Amz-Target=MediaStore_20170901.ListContainers'] as const
}

export function getXAmzTargetMediaStore20170901ListTagsForResourceKey() {
  return ['#X-Amz-Target=MediaStore_20170901.ListTagsForResource'] as const
}

export function getXAmzTargetMediaStore20170901PutContainerPolicyKey() {
  return ['#X-Amz-Target=MediaStore_20170901.PutContainerPolicy'] as const
}

export function getXAmzTargetMediaStore20170901PutCorsPolicyKey() {
  return ['#X-Amz-Target=MediaStore_20170901.PutCorsPolicy'] as const
}

export function getXAmzTargetMediaStore20170901PutLifecyclePolicyKey() {
  return ['#X-Amz-Target=MediaStore_20170901.PutLifecyclePolicy'] as const
}

export function getXAmzTargetMediaStore20170901PutMetricPolicyKey() {
  return ['#X-Amz-Target=MediaStore_20170901.PutMetricPolicy'] as const
}

export function getXAmzTargetMediaStore20170901StartAccessLoggingKey() {
  return ['#X-Amz-Target=MediaStore_20170901.StartAccessLogging'] as const
}

export function getXAmzTargetMediaStore20170901StopAccessLoggingKey() {
  return ['#X-Amz-Target=MediaStore_20170901.StopAccessLogging'] as const
}

export function getXAmzTargetMediaStore20170901TagResourceKey() {
  return ['#X-Amz-Target=MediaStore_20170901.TagResource'] as const
}

export function getXAmzTargetMediaStore20170901UntagResourceKey() {
  return ['#X-Amz-Target=MediaStore_20170901.UntagResource'] as const
}

export function getPostXAmzTargetMediaStore20170901CreateContainerMutationKey() {
  return [
    '#X-Amz-Target=MediaStore_20170901.CreateContainer',
    '/#X-Amz-Target=MediaStore_20170901.CreateContainer',
    'POST',
  ] as const
}

export function getPostXAmzTargetMediaStore20170901CreateContainerMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=MediaStore_20170901.CreateContainer']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=MediaStore_20170901.CreateContainer']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=MediaStore_20170901.CreateContainer']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=MediaStore_20170901.CreateContainer']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetMediaStore20170901CreateContainerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=MediaStore_20170901.CreateContainer'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetMediaStore20170901CreateContainer<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=MediaStore_20170901.CreateContainer']['post']>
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
                (typeof client)['#X-Amz-Target=MediaStore_20170901.CreateContainer']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=MediaStore_20170901.CreateContainer']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=MediaStore_20170901.CreateContainer']['post']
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
    const mutationDefaults = getPostXAmzTargetMediaStore20170901CreateContainerMutationOptions<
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

export function getPostXAmzTargetMediaStore20170901DeleteContainerMutationKey() {
  return [
    '#X-Amz-Target=MediaStore_20170901.DeleteContainer',
    '/#X-Amz-Target=MediaStore_20170901.DeleteContainer',
    'POST',
  ] as const
}

export function getPostXAmzTargetMediaStore20170901DeleteContainerMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=MediaStore_20170901.DeleteContainer']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=MediaStore_20170901.DeleteContainer']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=MediaStore_20170901.DeleteContainer']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=MediaStore_20170901.DeleteContainer']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetMediaStore20170901DeleteContainerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=MediaStore_20170901.DeleteContainer'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetMediaStore20170901DeleteContainer<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=MediaStore_20170901.DeleteContainer']['post']>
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
                (typeof client)['#X-Amz-Target=MediaStore_20170901.DeleteContainer']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=MediaStore_20170901.DeleteContainer']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=MediaStore_20170901.DeleteContainer']['post']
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
    const mutationDefaults = getPostXAmzTargetMediaStore20170901DeleteContainerMutationOptions<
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

export function getPostXAmzTargetMediaStore20170901DeleteContainerPolicyMutationKey() {
  return [
    '#X-Amz-Target=MediaStore_20170901.DeleteContainerPolicy',
    '/#X-Amz-Target=MediaStore_20170901.DeleteContainerPolicy',
    'POST',
  ] as const
}

export function getPostXAmzTargetMediaStore20170901DeleteContainerPolicyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=MediaStore_20170901.DeleteContainerPolicy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=MediaStore_20170901.DeleteContainerPolicy']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=MediaStore_20170901.DeleteContainerPolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=MediaStore_20170901.DeleteContainerPolicy']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetMediaStore20170901DeleteContainerPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=MediaStore_20170901.DeleteContainerPolicy'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetMediaStore20170901DeleteContainerPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=MediaStore_20170901.DeleteContainerPolicy']['post']>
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
                (typeof client)['#X-Amz-Target=MediaStore_20170901.DeleteContainerPolicy']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=MediaStore_20170901.DeleteContainerPolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=MediaStore_20170901.DeleteContainerPolicy']['post']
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
      getPostXAmzTargetMediaStore20170901DeleteContainerPolicyMutationOptions<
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

export function getPostXAmzTargetMediaStore20170901DeleteCorsPolicyMutationKey() {
  return [
    '#X-Amz-Target=MediaStore_20170901.DeleteCorsPolicy',
    '/#X-Amz-Target=MediaStore_20170901.DeleteCorsPolicy',
    'POST',
  ] as const
}

export function getPostXAmzTargetMediaStore20170901DeleteCorsPolicyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=MediaStore_20170901.DeleteCorsPolicy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=MediaStore_20170901.DeleteCorsPolicy']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=MediaStore_20170901.DeleteCorsPolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=MediaStore_20170901.DeleteCorsPolicy']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetMediaStore20170901DeleteCorsPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=MediaStore_20170901.DeleteCorsPolicy'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetMediaStore20170901DeleteCorsPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=MediaStore_20170901.DeleteCorsPolicy']['post']>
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
                (typeof client)['#X-Amz-Target=MediaStore_20170901.DeleteCorsPolicy']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=MediaStore_20170901.DeleteCorsPolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=MediaStore_20170901.DeleteCorsPolicy']['post']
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
    const mutationDefaults = getPostXAmzTargetMediaStore20170901DeleteCorsPolicyMutationOptions<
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

export function getPostXAmzTargetMediaStore20170901DeleteLifecyclePolicyMutationKey() {
  return [
    '#X-Amz-Target=MediaStore_20170901.DeleteLifecyclePolicy',
    '/#X-Amz-Target=MediaStore_20170901.DeleteLifecyclePolicy',
    'POST',
  ] as const
}

export function getPostXAmzTargetMediaStore20170901DeleteLifecyclePolicyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=MediaStore_20170901.DeleteLifecyclePolicy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=MediaStore_20170901.DeleteLifecyclePolicy']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=MediaStore_20170901.DeleteLifecyclePolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=MediaStore_20170901.DeleteLifecyclePolicy']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetMediaStore20170901DeleteLifecyclePolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=MediaStore_20170901.DeleteLifecyclePolicy'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetMediaStore20170901DeleteLifecyclePolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=MediaStore_20170901.DeleteLifecyclePolicy']['post']>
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
                (typeof client)['#X-Amz-Target=MediaStore_20170901.DeleteLifecyclePolicy']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=MediaStore_20170901.DeleteLifecyclePolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=MediaStore_20170901.DeleteLifecyclePolicy']['post']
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
      getPostXAmzTargetMediaStore20170901DeleteLifecyclePolicyMutationOptions<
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

export function getPostXAmzTargetMediaStore20170901DeleteMetricPolicyMutationKey() {
  return [
    '#X-Amz-Target=MediaStore_20170901.DeleteMetricPolicy',
    '/#X-Amz-Target=MediaStore_20170901.DeleteMetricPolicy',
    'POST',
  ] as const
}

export function getPostXAmzTargetMediaStore20170901DeleteMetricPolicyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=MediaStore_20170901.DeleteMetricPolicy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=MediaStore_20170901.DeleteMetricPolicy']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=MediaStore_20170901.DeleteMetricPolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=MediaStore_20170901.DeleteMetricPolicy']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetMediaStore20170901DeleteMetricPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=MediaStore_20170901.DeleteMetricPolicy'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetMediaStore20170901DeleteMetricPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=MediaStore_20170901.DeleteMetricPolicy']['post']>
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
                (typeof client)['#X-Amz-Target=MediaStore_20170901.DeleteMetricPolicy']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=MediaStore_20170901.DeleteMetricPolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=MediaStore_20170901.DeleteMetricPolicy']['post']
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
    const mutationDefaults = getPostXAmzTargetMediaStore20170901DeleteMetricPolicyMutationOptions<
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

export function getPostXAmzTargetMediaStore20170901DescribeContainerMutationKey() {
  return [
    '#X-Amz-Target=MediaStore_20170901.DescribeContainer',
    '/#X-Amz-Target=MediaStore_20170901.DescribeContainer',
    'POST',
  ] as const
}

export function getPostXAmzTargetMediaStore20170901DescribeContainerMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=MediaStore_20170901.DescribeContainer']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=MediaStore_20170901.DescribeContainer']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=MediaStore_20170901.DescribeContainer']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=MediaStore_20170901.DescribeContainer']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetMediaStore20170901DescribeContainerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=MediaStore_20170901.DescribeContainer'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetMediaStore20170901DescribeContainer<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=MediaStore_20170901.DescribeContainer']['post']>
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
                (typeof client)['#X-Amz-Target=MediaStore_20170901.DescribeContainer']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=MediaStore_20170901.DescribeContainer']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=MediaStore_20170901.DescribeContainer']['post']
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
    const mutationDefaults = getPostXAmzTargetMediaStore20170901DescribeContainerMutationOptions<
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

export function getPostXAmzTargetMediaStore20170901GetContainerPolicyMutationKey() {
  return [
    '#X-Amz-Target=MediaStore_20170901.GetContainerPolicy',
    '/#X-Amz-Target=MediaStore_20170901.GetContainerPolicy',
    'POST',
  ] as const
}

export function getPostXAmzTargetMediaStore20170901GetContainerPolicyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=MediaStore_20170901.GetContainerPolicy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=MediaStore_20170901.GetContainerPolicy']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=MediaStore_20170901.GetContainerPolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=MediaStore_20170901.GetContainerPolicy']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetMediaStore20170901GetContainerPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=MediaStore_20170901.GetContainerPolicy'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetMediaStore20170901GetContainerPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=MediaStore_20170901.GetContainerPolicy']['post']>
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
                (typeof client)['#X-Amz-Target=MediaStore_20170901.GetContainerPolicy']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=MediaStore_20170901.GetContainerPolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=MediaStore_20170901.GetContainerPolicy']['post']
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
    const mutationDefaults = getPostXAmzTargetMediaStore20170901GetContainerPolicyMutationOptions<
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

export function getPostXAmzTargetMediaStore20170901GetCorsPolicyMutationKey() {
  return [
    '#X-Amz-Target=MediaStore_20170901.GetCorsPolicy',
    '/#X-Amz-Target=MediaStore_20170901.GetCorsPolicy',
    'POST',
  ] as const
}

export function getPostXAmzTargetMediaStore20170901GetCorsPolicyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=MediaStore_20170901.GetCorsPolicy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=MediaStore_20170901.GetCorsPolicy']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=MediaStore_20170901.GetCorsPolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=MediaStore_20170901.GetCorsPolicy']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetMediaStore20170901GetCorsPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=MediaStore_20170901.GetCorsPolicy'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetMediaStore20170901GetCorsPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=MediaStore_20170901.GetCorsPolicy']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=MediaStore_20170901.GetCorsPolicy']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=MediaStore_20170901.GetCorsPolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=MediaStore_20170901.GetCorsPolicy']['post']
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
    const mutationDefaults = getPostXAmzTargetMediaStore20170901GetCorsPolicyMutationOptions<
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

export function getPostXAmzTargetMediaStore20170901GetLifecyclePolicyMutationKey() {
  return [
    '#X-Amz-Target=MediaStore_20170901.GetLifecyclePolicy',
    '/#X-Amz-Target=MediaStore_20170901.GetLifecyclePolicy',
    'POST',
  ] as const
}

export function getPostXAmzTargetMediaStore20170901GetLifecyclePolicyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=MediaStore_20170901.GetLifecyclePolicy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=MediaStore_20170901.GetLifecyclePolicy']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=MediaStore_20170901.GetLifecyclePolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=MediaStore_20170901.GetLifecyclePolicy']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetMediaStore20170901GetLifecyclePolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=MediaStore_20170901.GetLifecyclePolicy'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetMediaStore20170901GetLifecyclePolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=MediaStore_20170901.GetLifecyclePolicy']['post']>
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
                (typeof client)['#X-Amz-Target=MediaStore_20170901.GetLifecyclePolicy']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=MediaStore_20170901.GetLifecyclePolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=MediaStore_20170901.GetLifecyclePolicy']['post']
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
    const mutationDefaults = getPostXAmzTargetMediaStore20170901GetLifecyclePolicyMutationOptions<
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

export function getPostXAmzTargetMediaStore20170901GetMetricPolicyMutationKey() {
  return [
    '#X-Amz-Target=MediaStore_20170901.GetMetricPolicy',
    '/#X-Amz-Target=MediaStore_20170901.GetMetricPolicy',
    'POST',
  ] as const
}

export function getPostXAmzTargetMediaStore20170901GetMetricPolicyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=MediaStore_20170901.GetMetricPolicy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=MediaStore_20170901.GetMetricPolicy']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=MediaStore_20170901.GetMetricPolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=MediaStore_20170901.GetMetricPolicy']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetMediaStore20170901GetMetricPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=MediaStore_20170901.GetMetricPolicy'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetMediaStore20170901GetMetricPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=MediaStore_20170901.GetMetricPolicy']['post']>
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
                (typeof client)['#X-Amz-Target=MediaStore_20170901.GetMetricPolicy']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=MediaStore_20170901.GetMetricPolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=MediaStore_20170901.GetMetricPolicy']['post']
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
    const mutationDefaults = getPostXAmzTargetMediaStore20170901GetMetricPolicyMutationOptions<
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

export function getPostXAmzTargetMediaStore20170901ListContainersMutationKey() {
  return [
    '#X-Amz-Target=MediaStore_20170901.ListContainers',
    '/#X-Amz-Target=MediaStore_20170901.ListContainers',
    'POST',
  ] as const
}

export function getPostXAmzTargetMediaStore20170901ListContainersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=MediaStore_20170901.ListContainers']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=MediaStore_20170901.ListContainers']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=MediaStore_20170901.ListContainers']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=MediaStore_20170901.ListContainers']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetMediaStore20170901ListContainersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=MediaStore_20170901.ListContainers'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetMediaStore20170901ListContainers<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=MediaStore_20170901.ListContainers']['post']>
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
                (typeof client)['#X-Amz-Target=MediaStore_20170901.ListContainers']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=MediaStore_20170901.ListContainers']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=MediaStore_20170901.ListContainers']['post']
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
    const mutationDefaults = getPostXAmzTargetMediaStore20170901ListContainersMutationOptions<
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

export function getPostXAmzTargetMediaStore20170901ListTagsForResourceMutationKey() {
  return [
    '#X-Amz-Target=MediaStore_20170901.ListTagsForResource',
    '/#X-Amz-Target=MediaStore_20170901.ListTagsForResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetMediaStore20170901ListTagsForResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=MediaStore_20170901.ListTagsForResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=MediaStore_20170901.ListTagsForResource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=MediaStore_20170901.ListTagsForResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=MediaStore_20170901.ListTagsForResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetMediaStore20170901ListTagsForResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=MediaStore_20170901.ListTagsForResource'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetMediaStore20170901ListTagsForResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=MediaStore_20170901.ListTagsForResource']['post']>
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
                (typeof client)['#X-Amz-Target=MediaStore_20170901.ListTagsForResource']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=MediaStore_20170901.ListTagsForResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=MediaStore_20170901.ListTagsForResource']['post']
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
    const mutationDefaults = getPostXAmzTargetMediaStore20170901ListTagsForResourceMutationOptions<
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

export function getPostXAmzTargetMediaStore20170901PutContainerPolicyMutationKey() {
  return [
    '#X-Amz-Target=MediaStore_20170901.PutContainerPolicy',
    '/#X-Amz-Target=MediaStore_20170901.PutContainerPolicy',
    'POST',
  ] as const
}

export function getPostXAmzTargetMediaStore20170901PutContainerPolicyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=MediaStore_20170901.PutContainerPolicy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=MediaStore_20170901.PutContainerPolicy']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=MediaStore_20170901.PutContainerPolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=MediaStore_20170901.PutContainerPolicy']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetMediaStore20170901PutContainerPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=MediaStore_20170901.PutContainerPolicy'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetMediaStore20170901PutContainerPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=MediaStore_20170901.PutContainerPolicy']['post']>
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
                (typeof client)['#X-Amz-Target=MediaStore_20170901.PutContainerPolicy']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=MediaStore_20170901.PutContainerPolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=MediaStore_20170901.PutContainerPolicy']['post']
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
    const mutationDefaults = getPostXAmzTargetMediaStore20170901PutContainerPolicyMutationOptions<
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

export function getPostXAmzTargetMediaStore20170901PutCorsPolicyMutationKey() {
  return [
    '#X-Amz-Target=MediaStore_20170901.PutCorsPolicy',
    '/#X-Amz-Target=MediaStore_20170901.PutCorsPolicy',
    'POST',
  ] as const
}

export function getPostXAmzTargetMediaStore20170901PutCorsPolicyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=MediaStore_20170901.PutCorsPolicy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=MediaStore_20170901.PutCorsPolicy']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=MediaStore_20170901.PutCorsPolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=MediaStore_20170901.PutCorsPolicy']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetMediaStore20170901PutCorsPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=MediaStore_20170901.PutCorsPolicy'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetMediaStore20170901PutCorsPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=MediaStore_20170901.PutCorsPolicy']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=MediaStore_20170901.PutCorsPolicy']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=MediaStore_20170901.PutCorsPolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=MediaStore_20170901.PutCorsPolicy']['post']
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
    const mutationDefaults = getPostXAmzTargetMediaStore20170901PutCorsPolicyMutationOptions<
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

export function getPostXAmzTargetMediaStore20170901PutLifecyclePolicyMutationKey() {
  return [
    '#X-Amz-Target=MediaStore_20170901.PutLifecyclePolicy',
    '/#X-Amz-Target=MediaStore_20170901.PutLifecyclePolicy',
    'POST',
  ] as const
}

export function getPostXAmzTargetMediaStore20170901PutLifecyclePolicyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=MediaStore_20170901.PutLifecyclePolicy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=MediaStore_20170901.PutLifecyclePolicy']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=MediaStore_20170901.PutLifecyclePolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=MediaStore_20170901.PutLifecyclePolicy']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetMediaStore20170901PutLifecyclePolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=MediaStore_20170901.PutLifecyclePolicy'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetMediaStore20170901PutLifecyclePolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=MediaStore_20170901.PutLifecyclePolicy']['post']>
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
                (typeof client)['#X-Amz-Target=MediaStore_20170901.PutLifecyclePolicy']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=MediaStore_20170901.PutLifecyclePolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=MediaStore_20170901.PutLifecyclePolicy']['post']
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
    const mutationDefaults = getPostXAmzTargetMediaStore20170901PutLifecyclePolicyMutationOptions<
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

export function getPostXAmzTargetMediaStore20170901PutMetricPolicyMutationKey() {
  return [
    '#X-Amz-Target=MediaStore_20170901.PutMetricPolicy',
    '/#X-Amz-Target=MediaStore_20170901.PutMetricPolicy',
    'POST',
  ] as const
}

export function getPostXAmzTargetMediaStore20170901PutMetricPolicyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=MediaStore_20170901.PutMetricPolicy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=MediaStore_20170901.PutMetricPolicy']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=MediaStore_20170901.PutMetricPolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=MediaStore_20170901.PutMetricPolicy']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetMediaStore20170901PutMetricPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=MediaStore_20170901.PutMetricPolicy'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetMediaStore20170901PutMetricPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=MediaStore_20170901.PutMetricPolicy']['post']>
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
                (typeof client)['#X-Amz-Target=MediaStore_20170901.PutMetricPolicy']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=MediaStore_20170901.PutMetricPolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=MediaStore_20170901.PutMetricPolicy']['post']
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
    const mutationDefaults = getPostXAmzTargetMediaStore20170901PutMetricPolicyMutationOptions<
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

export function getPostXAmzTargetMediaStore20170901StartAccessLoggingMutationKey() {
  return [
    '#X-Amz-Target=MediaStore_20170901.StartAccessLogging',
    '/#X-Amz-Target=MediaStore_20170901.StartAccessLogging',
    'POST',
  ] as const
}

export function getPostXAmzTargetMediaStore20170901StartAccessLoggingMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=MediaStore_20170901.StartAccessLogging']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=MediaStore_20170901.StartAccessLogging']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=MediaStore_20170901.StartAccessLogging']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=MediaStore_20170901.StartAccessLogging']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetMediaStore20170901StartAccessLoggingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=MediaStore_20170901.StartAccessLogging'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetMediaStore20170901StartAccessLogging<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=MediaStore_20170901.StartAccessLogging']['post']>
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
                (typeof client)['#X-Amz-Target=MediaStore_20170901.StartAccessLogging']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=MediaStore_20170901.StartAccessLogging']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=MediaStore_20170901.StartAccessLogging']['post']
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
    const mutationDefaults = getPostXAmzTargetMediaStore20170901StartAccessLoggingMutationOptions<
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

export function getPostXAmzTargetMediaStore20170901StopAccessLoggingMutationKey() {
  return [
    '#X-Amz-Target=MediaStore_20170901.StopAccessLogging',
    '/#X-Amz-Target=MediaStore_20170901.StopAccessLogging',
    'POST',
  ] as const
}

export function getPostXAmzTargetMediaStore20170901StopAccessLoggingMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=MediaStore_20170901.StopAccessLogging']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=MediaStore_20170901.StopAccessLogging']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=MediaStore_20170901.StopAccessLogging']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=MediaStore_20170901.StopAccessLogging']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetMediaStore20170901StopAccessLoggingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=MediaStore_20170901.StopAccessLogging'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetMediaStore20170901StopAccessLogging<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=MediaStore_20170901.StopAccessLogging']['post']>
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
                (typeof client)['#X-Amz-Target=MediaStore_20170901.StopAccessLogging']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=MediaStore_20170901.StopAccessLogging']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=MediaStore_20170901.StopAccessLogging']['post']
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
    const mutationDefaults = getPostXAmzTargetMediaStore20170901StopAccessLoggingMutationOptions<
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

export function getPostXAmzTargetMediaStore20170901TagResourceMutationKey() {
  return [
    '#X-Amz-Target=MediaStore_20170901.TagResource',
    '/#X-Amz-Target=MediaStore_20170901.TagResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetMediaStore20170901TagResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=MediaStore_20170901.TagResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=MediaStore_20170901.TagResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=MediaStore_20170901.TagResource']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=MediaStore_20170901.TagResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetMediaStore20170901TagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=MediaStore_20170901.TagResource'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetMediaStore20170901TagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=MediaStore_20170901.TagResource']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=MediaStore_20170901.TagResource']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=MediaStore_20170901.TagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=MediaStore_20170901.TagResource']['post']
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
    const mutationDefaults = getPostXAmzTargetMediaStore20170901TagResourceMutationOptions<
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

export function getPostXAmzTargetMediaStore20170901UntagResourceMutationKey() {
  return [
    '#X-Amz-Target=MediaStore_20170901.UntagResource',
    '/#X-Amz-Target=MediaStore_20170901.UntagResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetMediaStore20170901UntagResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=MediaStore_20170901.UntagResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=MediaStore_20170901.UntagResource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=MediaStore_20170901.UntagResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=MediaStore_20170901.UntagResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetMediaStore20170901UntagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=MediaStore_20170901.UntagResource'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetMediaStore20170901UntagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=MediaStore_20170901.UntagResource']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=MediaStore_20170901.UntagResource']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=MediaStore_20170901.UntagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=MediaStore_20170901.UntagResource']['post']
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
    const mutationDefaults = getPostXAmzTargetMediaStore20170901UntagResourceMutationOptions<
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
