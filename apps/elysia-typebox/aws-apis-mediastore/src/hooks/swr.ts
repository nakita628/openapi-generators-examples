import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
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

export function getPostXAmzTargetMediaStore20170901CreateContainerKey() {
  return [
    '#X-Amz-Target=MediaStore_20170901.CreateContainer',
    '/#X-Amz-Target=MediaStore_20170901.CreateContainer',
    'POST',
  ] as const
}

export function usePostXAmzTargetMediaStore20170901CreateContainer<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=MediaStore_20170901.CreateContainer']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=MediaStore_20170901.CreateContainer']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=MediaStore_20170901.CreateContainer']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=MediaStore_20170901.CreateContainer']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetMediaStore20170901CreateContainerKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=MediaStore_20170901.CreateContainer']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=MediaStore_20170901.CreateContainer']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=MediaStore_20170901.CreateContainer']['post']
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
              (typeof client)['#X-Amz-Target=MediaStore_20170901.CreateContainer']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=MediaStore_20170901.CreateContainer']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=MediaStore_20170901.CreateContainer'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetMediaStore20170901DeleteContainerKey() {
  return [
    '#X-Amz-Target=MediaStore_20170901.DeleteContainer',
    '/#X-Amz-Target=MediaStore_20170901.DeleteContainer',
    'POST',
  ] as const
}

export function usePostXAmzTargetMediaStore20170901DeleteContainer<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=MediaStore_20170901.DeleteContainer']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=MediaStore_20170901.DeleteContainer']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=MediaStore_20170901.DeleteContainer']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=MediaStore_20170901.DeleteContainer']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetMediaStore20170901DeleteContainerKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=MediaStore_20170901.DeleteContainer']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=MediaStore_20170901.DeleteContainer']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=MediaStore_20170901.DeleteContainer']['post']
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
              (typeof client)['#X-Amz-Target=MediaStore_20170901.DeleteContainer']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=MediaStore_20170901.DeleteContainer']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=MediaStore_20170901.DeleteContainer'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetMediaStore20170901DeleteContainerPolicyKey() {
  return [
    '#X-Amz-Target=MediaStore_20170901.DeleteContainerPolicy',
    '/#X-Amz-Target=MediaStore_20170901.DeleteContainerPolicy',
    'POST',
  ] as const
}

export function usePostXAmzTargetMediaStore20170901DeleteContainerPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=MediaStore_20170901.DeleteContainerPolicy']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=MediaStore_20170901.DeleteContainerPolicy']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=MediaStore_20170901.DeleteContainerPolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=MediaStore_20170901.DeleteContainerPolicy']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetMediaStore20170901DeleteContainerPolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=MediaStore_20170901.DeleteContainerPolicy']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=MediaStore_20170901.DeleteContainerPolicy']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=MediaStore_20170901.DeleteContainerPolicy']['post']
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
              (typeof client)['#X-Amz-Target=MediaStore_20170901.DeleteContainerPolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=MediaStore_20170901.DeleteContainerPolicy']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=MediaStore_20170901.DeleteContainerPolicy'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetMediaStore20170901DeleteCorsPolicyKey() {
  return [
    '#X-Amz-Target=MediaStore_20170901.DeleteCorsPolicy',
    '/#X-Amz-Target=MediaStore_20170901.DeleteCorsPolicy',
    'POST',
  ] as const
}

export function usePostXAmzTargetMediaStore20170901DeleteCorsPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=MediaStore_20170901.DeleteCorsPolicy']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=MediaStore_20170901.DeleteCorsPolicy']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=MediaStore_20170901.DeleteCorsPolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=MediaStore_20170901.DeleteCorsPolicy']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetMediaStore20170901DeleteCorsPolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=MediaStore_20170901.DeleteCorsPolicy']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=MediaStore_20170901.DeleteCorsPolicy']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=MediaStore_20170901.DeleteCorsPolicy']['post']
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
              (typeof client)['#X-Amz-Target=MediaStore_20170901.DeleteCorsPolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=MediaStore_20170901.DeleteCorsPolicy']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=MediaStore_20170901.DeleteCorsPolicy'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetMediaStore20170901DeleteLifecyclePolicyKey() {
  return [
    '#X-Amz-Target=MediaStore_20170901.DeleteLifecyclePolicy',
    '/#X-Amz-Target=MediaStore_20170901.DeleteLifecyclePolicy',
    'POST',
  ] as const
}

export function usePostXAmzTargetMediaStore20170901DeleteLifecyclePolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=MediaStore_20170901.DeleteLifecyclePolicy']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=MediaStore_20170901.DeleteLifecyclePolicy']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=MediaStore_20170901.DeleteLifecyclePolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=MediaStore_20170901.DeleteLifecyclePolicy']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetMediaStore20170901DeleteLifecyclePolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=MediaStore_20170901.DeleteLifecyclePolicy']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=MediaStore_20170901.DeleteLifecyclePolicy']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=MediaStore_20170901.DeleteLifecyclePolicy']['post']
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
              (typeof client)['#X-Amz-Target=MediaStore_20170901.DeleteLifecyclePolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=MediaStore_20170901.DeleteLifecyclePolicy']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=MediaStore_20170901.DeleteLifecyclePolicy'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetMediaStore20170901DeleteMetricPolicyKey() {
  return [
    '#X-Amz-Target=MediaStore_20170901.DeleteMetricPolicy',
    '/#X-Amz-Target=MediaStore_20170901.DeleteMetricPolicy',
    'POST',
  ] as const
}

export function usePostXAmzTargetMediaStore20170901DeleteMetricPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=MediaStore_20170901.DeleteMetricPolicy']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=MediaStore_20170901.DeleteMetricPolicy']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=MediaStore_20170901.DeleteMetricPolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=MediaStore_20170901.DeleteMetricPolicy']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetMediaStore20170901DeleteMetricPolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=MediaStore_20170901.DeleteMetricPolicy']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=MediaStore_20170901.DeleteMetricPolicy']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=MediaStore_20170901.DeleteMetricPolicy']['post']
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
              (typeof client)['#X-Amz-Target=MediaStore_20170901.DeleteMetricPolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=MediaStore_20170901.DeleteMetricPolicy']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=MediaStore_20170901.DeleteMetricPolicy'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetMediaStore20170901DescribeContainerKey() {
  return [
    '#X-Amz-Target=MediaStore_20170901.DescribeContainer',
    '/#X-Amz-Target=MediaStore_20170901.DescribeContainer',
    'POST',
  ] as const
}

export function usePostXAmzTargetMediaStore20170901DescribeContainer<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=MediaStore_20170901.DescribeContainer']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=MediaStore_20170901.DescribeContainer']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=MediaStore_20170901.DescribeContainer']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=MediaStore_20170901.DescribeContainer']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetMediaStore20170901DescribeContainerKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=MediaStore_20170901.DescribeContainer']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=MediaStore_20170901.DescribeContainer']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=MediaStore_20170901.DescribeContainer']['post']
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
              (typeof client)['#X-Amz-Target=MediaStore_20170901.DescribeContainer']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=MediaStore_20170901.DescribeContainer']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=MediaStore_20170901.DescribeContainer'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetMediaStore20170901GetContainerPolicyKey() {
  return [
    '#X-Amz-Target=MediaStore_20170901.GetContainerPolicy',
    '/#X-Amz-Target=MediaStore_20170901.GetContainerPolicy',
    'POST',
  ] as const
}

export function usePostXAmzTargetMediaStore20170901GetContainerPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=MediaStore_20170901.GetContainerPolicy']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=MediaStore_20170901.GetContainerPolicy']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=MediaStore_20170901.GetContainerPolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=MediaStore_20170901.GetContainerPolicy']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetMediaStore20170901GetContainerPolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=MediaStore_20170901.GetContainerPolicy']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=MediaStore_20170901.GetContainerPolicy']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=MediaStore_20170901.GetContainerPolicy']['post']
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
              (typeof client)['#X-Amz-Target=MediaStore_20170901.GetContainerPolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=MediaStore_20170901.GetContainerPolicy']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=MediaStore_20170901.GetContainerPolicy'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetMediaStore20170901GetCorsPolicyKey() {
  return [
    '#X-Amz-Target=MediaStore_20170901.GetCorsPolicy',
    '/#X-Amz-Target=MediaStore_20170901.GetCorsPolicy',
    'POST',
  ] as const
}

export function usePostXAmzTargetMediaStore20170901GetCorsPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=MediaStore_20170901.GetCorsPolicy']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=MediaStore_20170901.GetCorsPolicy']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=MediaStore_20170901.GetCorsPolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=MediaStore_20170901.GetCorsPolicy']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetMediaStore20170901GetCorsPolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=MediaStore_20170901.GetCorsPolicy']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=MediaStore_20170901.GetCorsPolicy']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=MediaStore_20170901.GetCorsPolicy']['post']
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
              (typeof client)['#X-Amz-Target=MediaStore_20170901.GetCorsPolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=MediaStore_20170901.GetCorsPolicy']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=MediaStore_20170901.GetCorsPolicy'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetMediaStore20170901GetLifecyclePolicyKey() {
  return [
    '#X-Amz-Target=MediaStore_20170901.GetLifecyclePolicy',
    '/#X-Amz-Target=MediaStore_20170901.GetLifecyclePolicy',
    'POST',
  ] as const
}

export function usePostXAmzTargetMediaStore20170901GetLifecyclePolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=MediaStore_20170901.GetLifecyclePolicy']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=MediaStore_20170901.GetLifecyclePolicy']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=MediaStore_20170901.GetLifecyclePolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=MediaStore_20170901.GetLifecyclePolicy']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetMediaStore20170901GetLifecyclePolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=MediaStore_20170901.GetLifecyclePolicy']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=MediaStore_20170901.GetLifecyclePolicy']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=MediaStore_20170901.GetLifecyclePolicy']['post']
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
              (typeof client)['#X-Amz-Target=MediaStore_20170901.GetLifecyclePolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=MediaStore_20170901.GetLifecyclePolicy']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=MediaStore_20170901.GetLifecyclePolicy'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetMediaStore20170901GetMetricPolicyKey() {
  return [
    '#X-Amz-Target=MediaStore_20170901.GetMetricPolicy',
    '/#X-Amz-Target=MediaStore_20170901.GetMetricPolicy',
    'POST',
  ] as const
}

export function usePostXAmzTargetMediaStore20170901GetMetricPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=MediaStore_20170901.GetMetricPolicy']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=MediaStore_20170901.GetMetricPolicy']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=MediaStore_20170901.GetMetricPolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=MediaStore_20170901.GetMetricPolicy']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetMediaStore20170901GetMetricPolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=MediaStore_20170901.GetMetricPolicy']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=MediaStore_20170901.GetMetricPolicy']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=MediaStore_20170901.GetMetricPolicy']['post']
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
              (typeof client)['#X-Amz-Target=MediaStore_20170901.GetMetricPolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=MediaStore_20170901.GetMetricPolicy']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=MediaStore_20170901.GetMetricPolicy'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetMediaStore20170901ListContainersKey() {
  return [
    '#X-Amz-Target=MediaStore_20170901.ListContainers',
    '/#X-Amz-Target=MediaStore_20170901.ListContainers',
    'POST',
  ] as const
}

export function usePostXAmzTargetMediaStore20170901ListContainers<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=MediaStore_20170901.ListContainers']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=MediaStore_20170901.ListContainers']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=MediaStore_20170901.ListContainers']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=MediaStore_20170901.ListContainers']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetMediaStore20170901ListContainersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=MediaStore_20170901.ListContainers']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=MediaStore_20170901.ListContainers']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=MediaStore_20170901.ListContainers']['post']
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
              (typeof client)['#X-Amz-Target=MediaStore_20170901.ListContainers']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=MediaStore_20170901.ListContainers']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=MediaStore_20170901.ListContainers'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetMediaStore20170901ListTagsForResourceKey() {
  return [
    '#X-Amz-Target=MediaStore_20170901.ListTagsForResource',
    '/#X-Amz-Target=MediaStore_20170901.ListTagsForResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetMediaStore20170901ListTagsForResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=MediaStore_20170901.ListTagsForResource']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=MediaStore_20170901.ListTagsForResource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=MediaStore_20170901.ListTagsForResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=MediaStore_20170901.ListTagsForResource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetMediaStore20170901ListTagsForResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=MediaStore_20170901.ListTagsForResource']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=MediaStore_20170901.ListTagsForResource']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=MediaStore_20170901.ListTagsForResource']['post']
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
              (typeof client)['#X-Amz-Target=MediaStore_20170901.ListTagsForResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=MediaStore_20170901.ListTagsForResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=MediaStore_20170901.ListTagsForResource'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetMediaStore20170901PutContainerPolicyKey() {
  return [
    '#X-Amz-Target=MediaStore_20170901.PutContainerPolicy',
    '/#X-Amz-Target=MediaStore_20170901.PutContainerPolicy',
    'POST',
  ] as const
}

export function usePostXAmzTargetMediaStore20170901PutContainerPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=MediaStore_20170901.PutContainerPolicy']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=MediaStore_20170901.PutContainerPolicy']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=MediaStore_20170901.PutContainerPolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=MediaStore_20170901.PutContainerPolicy']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetMediaStore20170901PutContainerPolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=MediaStore_20170901.PutContainerPolicy']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=MediaStore_20170901.PutContainerPolicy']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=MediaStore_20170901.PutContainerPolicy']['post']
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
              (typeof client)['#X-Amz-Target=MediaStore_20170901.PutContainerPolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=MediaStore_20170901.PutContainerPolicy']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=MediaStore_20170901.PutContainerPolicy'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetMediaStore20170901PutCorsPolicyKey() {
  return [
    '#X-Amz-Target=MediaStore_20170901.PutCorsPolicy',
    '/#X-Amz-Target=MediaStore_20170901.PutCorsPolicy',
    'POST',
  ] as const
}

export function usePostXAmzTargetMediaStore20170901PutCorsPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=MediaStore_20170901.PutCorsPolicy']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=MediaStore_20170901.PutCorsPolicy']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=MediaStore_20170901.PutCorsPolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=MediaStore_20170901.PutCorsPolicy']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetMediaStore20170901PutCorsPolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=MediaStore_20170901.PutCorsPolicy']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=MediaStore_20170901.PutCorsPolicy']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=MediaStore_20170901.PutCorsPolicy']['post']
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
              (typeof client)['#X-Amz-Target=MediaStore_20170901.PutCorsPolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=MediaStore_20170901.PutCorsPolicy']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=MediaStore_20170901.PutCorsPolicy'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetMediaStore20170901PutLifecyclePolicyKey() {
  return [
    '#X-Amz-Target=MediaStore_20170901.PutLifecyclePolicy',
    '/#X-Amz-Target=MediaStore_20170901.PutLifecyclePolicy',
    'POST',
  ] as const
}

export function usePostXAmzTargetMediaStore20170901PutLifecyclePolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=MediaStore_20170901.PutLifecyclePolicy']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=MediaStore_20170901.PutLifecyclePolicy']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=MediaStore_20170901.PutLifecyclePolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=MediaStore_20170901.PutLifecyclePolicy']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetMediaStore20170901PutLifecyclePolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=MediaStore_20170901.PutLifecyclePolicy']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=MediaStore_20170901.PutLifecyclePolicy']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=MediaStore_20170901.PutLifecyclePolicy']['post']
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
              (typeof client)['#X-Amz-Target=MediaStore_20170901.PutLifecyclePolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=MediaStore_20170901.PutLifecyclePolicy']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=MediaStore_20170901.PutLifecyclePolicy'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetMediaStore20170901PutMetricPolicyKey() {
  return [
    '#X-Amz-Target=MediaStore_20170901.PutMetricPolicy',
    '/#X-Amz-Target=MediaStore_20170901.PutMetricPolicy',
    'POST',
  ] as const
}

export function usePostXAmzTargetMediaStore20170901PutMetricPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=MediaStore_20170901.PutMetricPolicy']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=MediaStore_20170901.PutMetricPolicy']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=MediaStore_20170901.PutMetricPolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=MediaStore_20170901.PutMetricPolicy']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetMediaStore20170901PutMetricPolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=MediaStore_20170901.PutMetricPolicy']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=MediaStore_20170901.PutMetricPolicy']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=MediaStore_20170901.PutMetricPolicy']['post']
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
              (typeof client)['#X-Amz-Target=MediaStore_20170901.PutMetricPolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=MediaStore_20170901.PutMetricPolicy']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=MediaStore_20170901.PutMetricPolicy'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetMediaStore20170901StartAccessLoggingKey() {
  return [
    '#X-Amz-Target=MediaStore_20170901.StartAccessLogging',
    '/#X-Amz-Target=MediaStore_20170901.StartAccessLogging',
    'POST',
  ] as const
}

export function usePostXAmzTargetMediaStore20170901StartAccessLogging<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=MediaStore_20170901.StartAccessLogging']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=MediaStore_20170901.StartAccessLogging']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=MediaStore_20170901.StartAccessLogging']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=MediaStore_20170901.StartAccessLogging']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetMediaStore20170901StartAccessLoggingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=MediaStore_20170901.StartAccessLogging']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=MediaStore_20170901.StartAccessLogging']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=MediaStore_20170901.StartAccessLogging']['post']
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
              (typeof client)['#X-Amz-Target=MediaStore_20170901.StartAccessLogging']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=MediaStore_20170901.StartAccessLogging']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=MediaStore_20170901.StartAccessLogging'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetMediaStore20170901StopAccessLoggingKey() {
  return [
    '#X-Amz-Target=MediaStore_20170901.StopAccessLogging',
    '/#X-Amz-Target=MediaStore_20170901.StopAccessLogging',
    'POST',
  ] as const
}

export function usePostXAmzTargetMediaStore20170901StopAccessLogging<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=MediaStore_20170901.StopAccessLogging']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=MediaStore_20170901.StopAccessLogging']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=MediaStore_20170901.StopAccessLogging']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=MediaStore_20170901.StopAccessLogging']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetMediaStore20170901StopAccessLoggingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=MediaStore_20170901.StopAccessLogging']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=MediaStore_20170901.StopAccessLogging']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=MediaStore_20170901.StopAccessLogging']['post']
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
              (typeof client)['#X-Amz-Target=MediaStore_20170901.StopAccessLogging']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=MediaStore_20170901.StopAccessLogging']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=MediaStore_20170901.StopAccessLogging'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetMediaStore20170901TagResourceKey() {
  return [
    '#X-Amz-Target=MediaStore_20170901.TagResource',
    '/#X-Amz-Target=MediaStore_20170901.TagResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetMediaStore20170901TagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=MediaStore_20170901.TagResource']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=MediaStore_20170901.TagResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=MediaStore_20170901.TagResource']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=MediaStore_20170901.TagResource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetMediaStore20170901TagResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=MediaStore_20170901.TagResource']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=MediaStore_20170901.TagResource']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=MediaStore_20170901.TagResource']['post']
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
              (typeof client)['#X-Amz-Target=MediaStore_20170901.TagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=MediaStore_20170901.TagResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=MediaStore_20170901.TagResource'].post(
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

export function getPostXAmzTargetMediaStore20170901UntagResourceKey() {
  return [
    '#X-Amz-Target=MediaStore_20170901.UntagResource',
    '/#X-Amz-Target=MediaStore_20170901.UntagResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetMediaStore20170901UntagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=MediaStore_20170901.UntagResource']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=MediaStore_20170901.UntagResource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=MediaStore_20170901.UntagResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=MediaStore_20170901.UntagResource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetMediaStore20170901UntagResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=MediaStore_20170901.UntagResource']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=MediaStore_20170901.UntagResource']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=MediaStore_20170901.UntagResource']['post']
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
              (typeof client)['#X-Amz-Target=MediaStore_20170901.UntagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=MediaStore_20170901.UntagResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=MediaStore_20170901.UntagResource'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
