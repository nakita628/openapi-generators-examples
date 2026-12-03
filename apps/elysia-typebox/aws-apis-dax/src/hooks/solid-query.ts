import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getXAmzTargetAmazonDAXV3CreateClusterKey() {
  return ['#X-Amz-Target=AmazonDAXV3.CreateCluster'] as const
}

export function getXAmzTargetAmazonDAXV3CreateParameterGroupKey() {
  return ['#X-Amz-Target=AmazonDAXV3.CreateParameterGroup'] as const
}

export function getXAmzTargetAmazonDAXV3CreateSubnetGroupKey() {
  return ['#X-Amz-Target=AmazonDAXV3.CreateSubnetGroup'] as const
}

export function getXAmzTargetAmazonDAXV3DecreaseReplicationFactorKey() {
  return ['#X-Amz-Target=AmazonDAXV3.DecreaseReplicationFactor'] as const
}

export function getXAmzTargetAmazonDAXV3DeleteClusterKey() {
  return ['#X-Amz-Target=AmazonDAXV3.DeleteCluster'] as const
}

export function getXAmzTargetAmazonDAXV3DeleteParameterGroupKey() {
  return ['#X-Amz-Target=AmazonDAXV3.DeleteParameterGroup'] as const
}

export function getXAmzTargetAmazonDAXV3DeleteSubnetGroupKey() {
  return ['#X-Amz-Target=AmazonDAXV3.DeleteSubnetGroup'] as const
}

export function getXAmzTargetAmazonDAXV3DescribeClustersKey() {
  return ['#X-Amz-Target=AmazonDAXV3.DescribeClusters'] as const
}

export function getXAmzTargetAmazonDAXV3DescribeDefaultParametersKey() {
  return ['#X-Amz-Target=AmazonDAXV3.DescribeDefaultParameters'] as const
}

export function getXAmzTargetAmazonDAXV3DescribeEventsKey() {
  return ['#X-Amz-Target=AmazonDAXV3.DescribeEvents'] as const
}

export function getXAmzTargetAmazonDAXV3DescribeParameterGroupsKey() {
  return ['#X-Amz-Target=AmazonDAXV3.DescribeParameterGroups'] as const
}

export function getXAmzTargetAmazonDAXV3DescribeParametersKey() {
  return ['#X-Amz-Target=AmazonDAXV3.DescribeParameters'] as const
}

export function getXAmzTargetAmazonDAXV3DescribeSubnetGroupsKey() {
  return ['#X-Amz-Target=AmazonDAXV3.DescribeSubnetGroups'] as const
}

export function getXAmzTargetAmazonDAXV3IncreaseReplicationFactorKey() {
  return ['#X-Amz-Target=AmazonDAXV3.IncreaseReplicationFactor'] as const
}

export function getXAmzTargetAmazonDAXV3ListTagsKey() {
  return ['#X-Amz-Target=AmazonDAXV3.ListTags'] as const
}

export function getXAmzTargetAmazonDAXV3RebootNodeKey() {
  return ['#X-Amz-Target=AmazonDAXV3.RebootNode'] as const
}

export function getXAmzTargetAmazonDAXV3TagResourceKey() {
  return ['#X-Amz-Target=AmazonDAXV3.TagResource'] as const
}

export function getXAmzTargetAmazonDAXV3UntagResourceKey() {
  return ['#X-Amz-Target=AmazonDAXV3.UntagResource'] as const
}

export function getXAmzTargetAmazonDAXV3UpdateClusterKey() {
  return ['#X-Amz-Target=AmazonDAXV3.UpdateCluster'] as const
}

export function getXAmzTargetAmazonDAXV3UpdateParameterGroupKey() {
  return ['#X-Amz-Target=AmazonDAXV3.UpdateParameterGroup'] as const
}

export function getXAmzTargetAmazonDAXV3UpdateSubnetGroupKey() {
  return ['#X-Amz-Target=AmazonDAXV3.UpdateSubnetGroup'] as const
}

export function getPostXAmzTargetAmazonDAXV3CreateClusterMutationKey() {
  return [
    '#X-Amz-Target=AmazonDAXV3.CreateCluster',
    '/#X-Amz-Target=AmazonDAXV3.CreateCluster',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonDAXV3CreateClusterMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.CreateCluster']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.CreateCluster']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonDAXV3.CreateCluster']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonDAXV3.CreateCluster']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonDAXV3CreateClusterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonDAXV3.CreateCluster'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonDAXV3CreateCluster<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.CreateCluster']['post']>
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
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.CreateCluster']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AmazonDAXV3.CreateCluster']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDAXV3.CreateCluster']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonDAXV3CreateClusterMutationOptions<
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

export function getPostXAmzTargetAmazonDAXV3CreateParameterGroupMutationKey() {
  return [
    '#X-Amz-Target=AmazonDAXV3.CreateParameterGroup',
    '/#X-Amz-Target=AmazonDAXV3.CreateParameterGroup',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonDAXV3CreateParameterGroupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.CreateParameterGroup']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.CreateParameterGroup']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonDAXV3.CreateParameterGroup']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDAXV3.CreateParameterGroup']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonDAXV3CreateParameterGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonDAXV3.CreateParameterGroup'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonDAXV3CreateParameterGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.CreateParameterGroup']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.CreateParameterGroup']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDAXV3.CreateParameterGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDAXV3.CreateParameterGroup']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonDAXV3CreateParameterGroupMutationOptions<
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

export function getPostXAmzTargetAmazonDAXV3CreateSubnetGroupMutationKey() {
  return [
    '#X-Amz-Target=AmazonDAXV3.CreateSubnetGroup',
    '/#X-Amz-Target=AmazonDAXV3.CreateSubnetGroup',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonDAXV3CreateSubnetGroupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.CreateSubnetGroup']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.CreateSubnetGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonDAXV3.CreateSubnetGroup']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonDAXV3.CreateSubnetGroup']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonDAXV3CreateSubnetGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonDAXV3.CreateSubnetGroup'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonDAXV3CreateSubnetGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.CreateSubnetGroup']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.CreateSubnetGroup']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDAXV3.CreateSubnetGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDAXV3.CreateSubnetGroup']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonDAXV3CreateSubnetGroupMutationOptions<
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

export function getPostXAmzTargetAmazonDAXV3DecreaseReplicationFactorMutationKey() {
  return [
    '#X-Amz-Target=AmazonDAXV3.DecreaseReplicationFactor',
    '/#X-Amz-Target=AmazonDAXV3.DecreaseReplicationFactor',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonDAXV3DecreaseReplicationFactorMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.DecreaseReplicationFactor']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.DecreaseReplicationFactor']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDAXV3.DecreaseReplicationFactor']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDAXV3.DecreaseReplicationFactor']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonDAXV3DecreaseReplicationFactorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonDAXV3.DecreaseReplicationFactor'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonDAXV3DecreaseReplicationFactor<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.DecreaseReplicationFactor']['post']>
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
                (typeof client)['#X-Amz-Target=AmazonDAXV3.DecreaseReplicationFactor']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDAXV3.DecreaseReplicationFactor']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDAXV3.DecreaseReplicationFactor']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonDAXV3DecreaseReplicationFactorMutationOptions<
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

export function getPostXAmzTargetAmazonDAXV3DeleteClusterMutationKey() {
  return [
    '#X-Amz-Target=AmazonDAXV3.DeleteCluster',
    '/#X-Amz-Target=AmazonDAXV3.DeleteCluster',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonDAXV3DeleteClusterMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.DeleteCluster']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.DeleteCluster']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonDAXV3.DeleteCluster']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonDAXV3.DeleteCluster']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonDAXV3DeleteClusterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonDAXV3.DeleteCluster'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonDAXV3DeleteCluster<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.DeleteCluster']['post']>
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
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.DeleteCluster']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AmazonDAXV3.DeleteCluster']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDAXV3.DeleteCluster']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonDAXV3DeleteClusterMutationOptions<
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

export function getPostXAmzTargetAmazonDAXV3DeleteParameterGroupMutationKey() {
  return [
    '#X-Amz-Target=AmazonDAXV3.DeleteParameterGroup',
    '/#X-Amz-Target=AmazonDAXV3.DeleteParameterGroup',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonDAXV3DeleteParameterGroupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.DeleteParameterGroup']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.DeleteParameterGroup']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonDAXV3.DeleteParameterGroup']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDAXV3.DeleteParameterGroup']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonDAXV3DeleteParameterGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonDAXV3.DeleteParameterGroup'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonDAXV3DeleteParameterGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.DeleteParameterGroup']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.DeleteParameterGroup']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDAXV3.DeleteParameterGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDAXV3.DeleteParameterGroup']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonDAXV3DeleteParameterGroupMutationOptions<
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

export function getPostXAmzTargetAmazonDAXV3DeleteSubnetGroupMutationKey() {
  return [
    '#X-Amz-Target=AmazonDAXV3.DeleteSubnetGroup',
    '/#X-Amz-Target=AmazonDAXV3.DeleteSubnetGroup',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonDAXV3DeleteSubnetGroupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.DeleteSubnetGroup']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.DeleteSubnetGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonDAXV3.DeleteSubnetGroup']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonDAXV3.DeleteSubnetGroup']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonDAXV3DeleteSubnetGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonDAXV3.DeleteSubnetGroup'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonDAXV3DeleteSubnetGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.DeleteSubnetGroup']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.DeleteSubnetGroup']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDAXV3.DeleteSubnetGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDAXV3.DeleteSubnetGroup']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonDAXV3DeleteSubnetGroupMutationOptions<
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

export function getPostXAmzTargetAmazonDAXV3DescribeClustersMutationKey() {
  return [
    '#X-Amz-Target=AmazonDAXV3.DescribeClusters',
    '/#X-Amz-Target=AmazonDAXV3.DescribeClusters',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonDAXV3DescribeClustersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.DescribeClusters']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.DescribeClusters']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonDAXV3.DescribeClusters']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonDAXV3.DescribeClusters']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonDAXV3DescribeClustersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonDAXV3.DescribeClusters'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonDAXV3DescribeClusters<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.DescribeClusters']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.DescribeClusters']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDAXV3.DescribeClusters']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDAXV3.DescribeClusters']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonDAXV3DescribeClustersMutationOptions<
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

export function getPostXAmzTargetAmazonDAXV3DescribeDefaultParametersMutationKey() {
  return [
    '#X-Amz-Target=AmazonDAXV3.DescribeDefaultParameters',
    '/#X-Amz-Target=AmazonDAXV3.DescribeDefaultParameters',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonDAXV3DescribeDefaultParametersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.DescribeDefaultParameters']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.DescribeDefaultParameters']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDAXV3.DescribeDefaultParameters']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDAXV3.DescribeDefaultParameters']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonDAXV3DescribeDefaultParametersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonDAXV3.DescribeDefaultParameters'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonDAXV3DescribeDefaultParameters<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.DescribeDefaultParameters']['post']>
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
                (typeof client)['#X-Amz-Target=AmazonDAXV3.DescribeDefaultParameters']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDAXV3.DescribeDefaultParameters']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDAXV3.DescribeDefaultParameters']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonDAXV3DescribeDefaultParametersMutationOptions<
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

export function getPostXAmzTargetAmazonDAXV3DescribeEventsMutationKey() {
  return [
    '#X-Amz-Target=AmazonDAXV3.DescribeEvents',
    '/#X-Amz-Target=AmazonDAXV3.DescribeEvents',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonDAXV3DescribeEventsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.DescribeEvents']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.DescribeEvents']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonDAXV3.DescribeEvents']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonDAXV3.DescribeEvents']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonDAXV3DescribeEventsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonDAXV3.DescribeEvents'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonDAXV3DescribeEvents<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.DescribeEvents']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.DescribeEvents']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AmazonDAXV3.DescribeEvents']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDAXV3.DescribeEvents']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonDAXV3DescribeEventsMutationOptions<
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

export function getPostXAmzTargetAmazonDAXV3DescribeParameterGroupsMutationKey() {
  return [
    '#X-Amz-Target=AmazonDAXV3.DescribeParameterGroups',
    '/#X-Amz-Target=AmazonDAXV3.DescribeParameterGroups',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonDAXV3DescribeParameterGroupsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.DescribeParameterGroups']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.DescribeParameterGroups']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDAXV3.DescribeParameterGroups']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDAXV3.DescribeParameterGroups']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonDAXV3DescribeParameterGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonDAXV3.DescribeParameterGroups'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonDAXV3DescribeParameterGroups<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.DescribeParameterGroups']['post']>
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
                (typeof client)['#X-Amz-Target=AmazonDAXV3.DescribeParameterGroups']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDAXV3.DescribeParameterGroups']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDAXV3.DescribeParameterGroups']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonDAXV3DescribeParameterGroupsMutationOptions<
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

export function getPostXAmzTargetAmazonDAXV3DescribeParametersMutationKey() {
  return [
    '#X-Amz-Target=AmazonDAXV3.DescribeParameters',
    '/#X-Amz-Target=AmazonDAXV3.DescribeParameters',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonDAXV3DescribeParametersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.DescribeParameters']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.DescribeParameters']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonDAXV3.DescribeParameters']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDAXV3.DescribeParameters']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonDAXV3DescribeParametersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonDAXV3.DescribeParameters'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonDAXV3DescribeParameters<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.DescribeParameters']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.DescribeParameters']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDAXV3.DescribeParameters']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDAXV3.DescribeParameters']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonDAXV3DescribeParametersMutationOptions<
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

export function getPostXAmzTargetAmazonDAXV3DescribeSubnetGroupsMutationKey() {
  return [
    '#X-Amz-Target=AmazonDAXV3.DescribeSubnetGroups',
    '/#X-Amz-Target=AmazonDAXV3.DescribeSubnetGroups',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonDAXV3DescribeSubnetGroupsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.DescribeSubnetGroups']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.DescribeSubnetGroups']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonDAXV3.DescribeSubnetGroups']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDAXV3.DescribeSubnetGroups']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonDAXV3DescribeSubnetGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonDAXV3.DescribeSubnetGroups'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonDAXV3DescribeSubnetGroups<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.DescribeSubnetGroups']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.DescribeSubnetGroups']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDAXV3.DescribeSubnetGroups']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDAXV3.DescribeSubnetGroups']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonDAXV3DescribeSubnetGroupsMutationOptions<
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

export function getPostXAmzTargetAmazonDAXV3IncreaseReplicationFactorMutationKey() {
  return [
    '#X-Amz-Target=AmazonDAXV3.IncreaseReplicationFactor',
    '/#X-Amz-Target=AmazonDAXV3.IncreaseReplicationFactor',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonDAXV3IncreaseReplicationFactorMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.IncreaseReplicationFactor']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.IncreaseReplicationFactor']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDAXV3.IncreaseReplicationFactor']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDAXV3.IncreaseReplicationFactor']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonDAXV3IncreaseReplicationFactorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonDAXV3.IncreaseReplicationFactor'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonDAXV3IncreaseReplicationFactor<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.IncreaseReplicationFactor']['post']>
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
                (typeof client)['#X-Amz-Target=AmazonDAXV3.IncreaseReplicationFactor']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDAXV3.IncreaseReplicationFactor']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDAXV3.IncreaseReplicationFactor']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonDAXV3IncreaseReplicationFactorMutationOptions<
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

export function getPostXAmzTargetAmazonDAXV3ListTagsMutationKey() {
  return [
    '#X-Amz-Target=AmazonDAXV3.ListTags',
    '/#X-Amz-Target=AmazonDAXV3.ListTags',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonDAXV3ListTagsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.ListTags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.ListTags']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonDAXV3.ListTags']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonDAXV3.ListTags']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonDAXV3ListTagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonDAXV3.ListTags'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonDAXV3ListTags<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.ListTags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.ListTags']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AmazonDAXV3.ListTags']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AmazonDAXV3.ListTags']['post']>[1]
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
    const mutationDefaults = getPostXAmzTargetAmazonDAXV3ListTagsMutationOptions<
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

export function getPostXAmzTargetAmazonDAXV3RebootNodeMutationKey() {
  return [
    '#X-Amz-Target=AmazonDAXV3.RebootNode',
    '/#X-Amz-Target=AmazonDAXV3.RebootNode',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonDAXV3RebootNodeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.RebootNode']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.RebootNode']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonDAXV3.RebootNode']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonDAXV3.RebootNode']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonDAXV3RebootNodeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonDAXV3.RebootNode'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonDAXV3RebootNode<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.RebootNode']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.RebootNode']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AmazonDAXV3.RebootNode']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AmazonDAXV3.RebootNode']['post']>[1]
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
    const mutationDefaults = getPostXAmzTargetAmazonDAXV3RebootNodeMutationOptions<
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

export function getPostXAmzTargetAmazonDAXV3TagResourceMutationKey() {
  return [
    '#X-Amz-Target=AmazonDAXV3.TagResource',
    '/#X-Amz-Target=AmazonDAXV3.TagResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonDAXV3TagResourceMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.TagResource']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.TagResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonDAXV3.TagResource']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonDAXV3.TagResource']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonDAXV3TagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonDAXV3.TagResource'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonDAXV3TagResource<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.TagResource']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.TagResource']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AmazonDAXV3.TagResource']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AmazonDAXV3.TagResource']['post']>[1]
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
    const mutationDefaults = getPostXAmzTargetAmazonDAXV3TagResourceMutationOptions<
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

export function getPostXAmzTargetAmazonDAXV3UntagResourceMutationKey() {
  return [
    '#X-Amz-Target=AmazonDAXV3.UntagResource',
    '/#X-Amz-Target=AmazonDAXV3.UntagResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonDAXV3UntagResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.UntagResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.UntagResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonDAXV3.UntagResource']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonDAXV3.UntagResource']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonDAXV3UntagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonDAXV3.UntagResource'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonDAXV3UntagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.UntagResource']['post']>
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
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.UntagResource']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AmazonDAXV3.UntagResource']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDAXV3.UntagResource']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonDAXV3UntagResourceMutationOptions<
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

export function getPostXAmzTargetAmazonDAXV3UpdateClusterMutationKey() {
  return [
    '#X-Amz-Target=AmazonDAXV3.UpdateCluster',
    '/#X-Amz-Target=AmazonDAXV3.UpdateCluster',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonDAXV3UpdateClusterMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.UpdateCluster']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.UpdateCluster']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonDAXV3.UpdateCluster']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonDAXV3.UpdateCluster']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonDAXV3UpdateClusterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonDAXV3.UpdateCluster'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonDAXV3UpdateCluster<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.UpdateCluster']['post']>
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
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.UpdateCluster']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AmazonDAXV3.UpdateCluster']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDAXV3.UpdateCluster']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonDAXV3UpdateClusterMutationOptions<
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

export function getPostXAmzTargetAmazonDAXV3UpdateParameterGroupMutationKey() {
  return [
    '#X-Amz-Target=AmazonDAXV3.UpdateParameterGroup',
    '/#X-Amz-Target=AmazonDAXV3.UpdateParameterGroup',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonDAXV3UpdateParameterGroupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.UpdateParameterGroup']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.UpdateParameterGroup']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonDAXV3.UpdateParameterGroup']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDAXV3.UpdateParameterGroup']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonDAXV3UpdateParameterGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonDAXV3.UpdateParameterGroup'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonDAXV3UpdateParameterGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.UpdateParameterGroup']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.UpdateParameterGroup']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDAXV3.UpdateParameterGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDAXV3.UpdateParameterGroup']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonDAXV3UpdateParameterGroupMutationOptions<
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

export function getPostXAmzTargetAmazonDAXV3UpdateSubnetGroupMutationKey() {
  return [
    '#X-Amz-Target=AmazonDAXV3.UpdateSubnetGroup',
    '/#X-Amz-Target=AmazonDAXV3.UpdateSubnetGroup',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonDAXV3UpdateSubnetGroupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.UpdateSubnetGroup']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.UpdateSubnetGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonDAXV3.UpdateSubnetGroup']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonDAXV3.UpdateSubnetGroup']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonDAXV3UpdateSubnetGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonDAXV3.UpdateSubnetGroup'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonDAXV3UpdateSubnetGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.UpdateSubnetGroup']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.UpdateSubnetGroup']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDAXV3.UpdateSubnetGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDAXV3.UpdateSubnetGroup']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonDAXV3UpdateSubnetGroupMutationOptions<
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
