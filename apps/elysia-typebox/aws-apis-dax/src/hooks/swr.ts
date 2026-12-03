import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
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

export function getPostXAmzTargetAmazonDAXV3CreateClusterKey() {
  return [
    '#X-Amz-Target=AmazonDAXV3.CreateCluster',
    '/#X-Amz-Target=AmazonDAXV3.CreateCluster',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonDAXV3CreateCluster<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.CreateCluster']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.CreateCluster']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonDAXV3.CreateCluster']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonDAXV3.CreateCluster']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonDAXV3CreateClusterKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.CreateCluster']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AmazonDAXV3.CreateCluster']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AmazonDAXV3.CreateCluster']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AmazonDAXV3.CreateCluster']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDAXV3.CreateCluster']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonDAXV3.CreateCluster'].post(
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

export function getPostXAmzTargetAmazonDAXV3CreateParameterGroupKey() {
  return [
    '#X-Amz-Target=AmazonDAXV3.CreateParameterGroup',
    '/#X-Amz-Target=AmazonDAXV3.CreateParameterGroup',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonDAXV3CreateParameterGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.CreateParameterGroup']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.CreateParameterGroup']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonDAXV3.CreateParameterGroup']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDAXV3.CreateParameterGroup']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonDAXV3CreateParameterGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.CreateParameterGroup']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDAXV3.CreateParameterGroup']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDAXV3.CreateParameterGroup']['post']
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
              (typeof client)['#X-Amz-Target=AmazonDAXV3.CreateParameterGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDAXV3.CreateParameterGroup']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonDAXV3.CreateParameterGroup'].post(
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

export function getPostXAmzTargetAmazonDAXV3CreateSubnetGroupKey() {
  return [
    '#X-Amz-Target=AmazonDAXV3.CreateSubnetGroup',
    '/#X-Amz-Target=AmazonDAXV3.CreateSubnetGroup',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonDAXV3CreateSubnetGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.CreateSubnetGroup']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.CreateSubnetGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonDAXV3.CreateSubnetGroup']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonDAXV3.CreateSubnetGroup']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonDAXV3CreateSubnetGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.CreateSubnetGroup']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AmazonDAXV3.CreateSubnetGroup']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDAXV3.CreateSubnetGroup']['post']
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
              (typeof client)['#X-Amz-Target=AmazonDAXV3.CreateSubnetGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDAXV3.CreateSubnetGroup']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonDAXV3.CreateSubnetGroup'].post(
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

export function getPostXAmzTargetAmazonDAXV3DecreaseReplicationFactorKey() {
  return [
    '#X-Amz-Target=AmazonDAXV3.DecreaseReplicationFactor',
    '/#X-Amz-Target=AmazonDAXV3.DecreaseReplicationFactor',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonDAXV3DecreaseReplicationFactor<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.DecreaseReplicationFactor']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.DecreaseReplicationFactor']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDAXV3.DecreaseReplicationFactor']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDAXV3.DecreaseReplicationFactor']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonDAXV3DecreaseReplicationFactorKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.DecreaseReplicationFactor']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDAXV3.DecreaseReplicationFactor']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDAXV3.DecreaseReplicationFactor']['post']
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
              (typeof client)['#X-Amz-Target=AmazonDAXV3.DecreaseReplicationFactor']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDAXV3.DecreaseReplicationFactor']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonDAXV3.DecreaseReplicationFactor'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonDAXV3DeleteClusterKey() {
  return [
    '#X-Amz-Target=AmazonDAXV3.DeleteCluster',
    '/#X-Amz-Target=AmazonDAXV3.DeleteCluster',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonDAXV3DeleteCluster<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.DeleteCluster']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.DeleteCluster']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonDAXV3.DeleteCluster']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonDAXV3.DeleteCluster']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonDAXV3DeleteClusterKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.DeleteCluster']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AmazonDAXV3.DeleteCluster']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AmazonDAXV3.DeleteCluster']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AmazonDAXV3.DeleteCluster']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDAXV3.DeleteCluster']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonDAXV3.DeleteCluster'].post(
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

export function getPostXAmzTargetAmazonDAXV3DeleteParameterGroupKey() {
  return [
    '#X-Amz-Target=AmazonDAXV3.DeleteParameterGroup',
    '/#X-Amz-Target=AmazonDAXV3.DeleteParameterGroup',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonDAXV3DeleteParameterGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.DeleteParameterGroup']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.DeleteParameterGroup']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonDAXV3.DeleteParameterGroup']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDAXV3.DeleteParameterGroup']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonDAXV3DeleteParameterGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.DeleteParameterGroup']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDAXV3.DeleteParameterGroup']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDAXV3.DeleteParameterGroup']['post']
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
              (typeof client)['#X-Amz-Target=AmazonDAXV3.DeleteParameterGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDAXV3.DeleteParameterGroup']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonDAXV3.DeleteParameterGroup'].post(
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

export function getPostXAmzTargetAmazonDAXV3DeleteSubnetGroupKey() {
  return [
    '#X-Amz-Target=AmazonDAXV3.DeleteSubnetGroup',
    '/#X-Amz-Target=AmazonDAXV3.DeleteSubnetGroup',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonDAXV3DeleteSubnetGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.DeleteSubnetGroup']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.DeleteSubnetGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonDAXV3.DeleteSubnetGroup']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonDAXV3.DeleteSubnetGroup']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonDAXV3DeleteSubnetGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.DeleteSubnetGroup']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AmazonDAXV3.DeleteSubnetGroup']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDAXV3.DeleteSubnetGroup']['post']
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
              (typeof client)['#X-Amz-Target=AmazonDAXV3.DeleteSubnetGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDAXV3.DeleteSubnetGroup']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonDAXV3.DeleteSubnetGroup'].post(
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

export function getPostXAmzTargetAmazonDAXV3DescribeClustersKey() {
  return [
    '#X-Amz-Target=AmazonDAXV3.DescribeClusters',
    '/#X-Amz-Target=AmazonDAXV3.DescribeClusters',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonDAXV3DescribeClusters<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.DescribeClusters']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.DescribeClusters']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonDAXV3.DescribeClusters']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonDAXV3.DescribeClusters']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonDAXV3DescribeClustersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.DescribeClusters']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AmazonDAXV3.DescribeClusters']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDAXV3.DescribeClusters']['post']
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
              (typeof client)['#X-Amz-Target=AmazonDAXV3.DescribeClusters']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDAXV3.DescribeClusters']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonDAXV3.DescribeClusters'].post(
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

export function getPostXAmzTargetAmazonDAXV3DescribeDefaultParametersKey() {
  return [
    '#X-Amz-Target=AmazonDAXV3.DescribeDefaultParameters',
    '/#X-Amz-Target=AmazonDAXV3.DescribeDefaultParameters',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonDAXV3DescribeDefaultParameters<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.DescribeDefaultParameters']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.DescribeDefaultParameters']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDAXV3.DescribeDefaultParameters']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDAXV3.DescribeDefaultParameters']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonDAXV3DescribeDefaultParametersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.DescribeDefaultParameters']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDAXV3.DescribeDefaultParameters']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDAXV3.DescribeDefaultParameters']['post']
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
              (typeof client)['#X-Amz-Target=AmazonDAXV3.DescribeDefaultParameters']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDAXV3.DescribeDefaultParameters']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonDAXV3.DescribeDefaultParameters'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonDAXV3DescribeEventsKey() {
  return [
    '#X-Amz-Target=AmazonDAXV3.DescribeEvents',
    '/#X-Amz-Target=AmazonDAXV3.DescribeEvents',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonDAXV3DescribeEvents<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.DescribeEvents']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.DescribeEvents']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonDAXV3.DescribeEvents']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonDAXV3.DescribeEvents']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonDAXV3DescribeEventsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.DescribeEvents']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AmazonDAXV3.DescribeEvents']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AmazonDAXV3.DescribeEvents']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AmazonDAXV3.DescribeEvents']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDAXV3.DescribeEvents']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonDAXV3.DescribeEvents'].post(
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

export function getPostXAmzTargetAmazonDAXV3DescribeParameterGroupsKey() {
  return [
    '#X-Amz-Target=AmazonDAXV3.DescribeParameterGroups',
    '/#X-Amz-Target=AmazonDAXV3.DescribeParameterGroups',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonDAXV3DescribeParameterGroups<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.DescribeParameterGroups']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.DescribeParameterGroups']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDAXV3.DescribeParameterGroups']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDAXV3.DescribeParameterGroups']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonDAXV3DescribeParameterGroupsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.DescribeParameterGroups']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDAXV3.DescribeParameterGroups']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDAXV3.DescribeParameterGroups']['post']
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
              (typeof client)['#X-Amz-Target=AmazonDAXV3.DescribeParameterGroups']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDAXV3.DescribeParameterGroups']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonDAXV3.DescribeParameterGroups'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonDAXV3DescribeParametersKey() {
  return [
    '#X-Amz-Target=AmazonDAXV3.DescribeParameters',
    '/#X-Amz-Target=AmazonDAXV3.DescribeParameters',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonDAXV3DescribeParameters<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.DescribeParameters']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.DescribeParameters']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonDAXV3.DescribeParameters']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDAXV3.DescribeParameters']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonDAXV3DescribeParametersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.DescribeParameters']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AmazonDAXV3.DescribeParameters']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDAXV3.DescribeParameters']['post']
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
              (typeof client)['#X-Amz-Target=AmazonDAXV3.DescribeParameters']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDAXV3.DescribeParameters']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonDAXV3.DescribeParameters'].post(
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

export function getPostXAmzTargetAmazonDAXV3DescribeSubnetGroupsKey() {
  return [
    '#X-Amz-Target=AmazonDAXV3.DescribeSubnetGroups',
    '/#X-Amz-Target=AmazonDAXV3.DescribeSubnetGroups',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonDAXV3DescribeSubnetGroups<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.DescribeSubnetGroups']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.DescribeSubnetGroups']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonDAXV3.DescribeSubnetGroups']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDAXV3.DescribeSubnetGroups']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonDAXV3DescribeSubnetGroupsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.DescribeSubnetGroups']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDAXV3.DescribeSubnetGroups']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDAXV3.DescribeSubnetGroups']['post']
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
              (typeof client)['#X-Amz-Target=AmazonDAXV3.DescribeSubnetGroups']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDAXV3.DescribeSubnetGroups']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonDAXV3.DescribeSubnetGroups'].post(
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

export function getPostXAmzTargetAmazonDAXV3IncreaseReplicationFactorKey() {
  return [
    '#X-Amz-Target=AmazonDAXV3.IncreaseReplicationFactor',
    '/#X-Amz-Target=AmazonDAXV3.IncreaseReplicationFactor',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonDAXV3IncreaseReplicationFactor<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.IncreaseReplicationFactor']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.IncreaseReplicationFactor']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDAXV3.IncreaseReplicationFactor']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDAXV3.IncreaseReplicationFactor']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonDAXV3IncreaseReplicationFactorKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.IncreaseReplicationFactor']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDAXV3.IncreaseReplicationFactor']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDAXV3.IncreaseReplicationFactor']['post']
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
              (typeof client)['#X-Amz-Target=AmazonDAXV3.IncreaseReplicationFactor']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDAXV3.IncreaseReplicationFactor']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonDAXV3.IncreaseReplicationFactor'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonDAXV3ListTagsKey() {
  return [
    '#X-Amz-Target=AmazonDAXV3.ListTags',
    '/#X-Amz-Target=AmazonDAXV3.ListTags',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonDAXV3ListTags<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.ListTags']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.ListTags']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonDAXV3.ListTags']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonDAXV3.ListTags']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonDAXV3ListTagsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.ListTags']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AmazonDAXV3.ListTags']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AmazonDAXV3.ListTags']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AmazonDAXV3.ListTags']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AmazonDAXV3.ListTags']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonDAXV3.ListTags'].post(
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

export function getPostXAmzTargetAmazonDAXV3RebootNodeKey() {
  return [
    '#X-Amz-Target=AmazonDAXV3.RebootNode',
    '/#X-Amz-Target=AmazonDAXV3.RebootNode',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonDAXV3RebootNode<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.RebootNode']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.RebootNode']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonDAXV3.RebootNode']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonDAXV3.RebootNode']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonDAXV3RebootNodeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.RebootNode']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AmazonDAXV3.RebootNode']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AmazonDAXV3.RebootNode']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AmazonDAXV3.RebootNode']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AmazonDAXV3.RebootNode']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonDAXV3.RebootNode'].post(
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

export function getPostXAmzTargetAmazonDAXV3TagResourceKey() {
  return [
    '#X-Amz-Target=AmazonDAXV3.TagResource',
    '/#X-Amz-Target=AmazonDAXV3.TagResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonDAXV3TagResource<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.TagResource']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.TagResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonDAXV3.TagResource']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonDAXV3.TagResource']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonDAXV3TagResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.TagResource']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AmazonDAXV3.TagResource']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AmazonDAXV3.TagResource']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AmazonDAXV3.TagResource']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AmazonDAXV3.TagResource']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonDAXV3.TagResource'].post(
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

export function getPostXAmzTargetAmazonDAXV3UntagResourceKey() {
  return [
    '#X-Amz-Target=AmazonDAXV3.UntagResource',
    '/#X-Amz-Target=AmazonDAXV3.UntagResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonDAXV3UntagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.UntagResource']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.UntagResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonDAXV3.UntagResource']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonDAXV3.UntagResource']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonDAXV3UntagResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.UntagResource']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AmazonDAXV3.UntagResource']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AmazonDAXV3.UntagResource']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AmazonDAXV3.UntagResource']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDAXV3.UntagResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonDAXV3.UntagResource'].post(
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

export function getPostXAmzTargetAmazonDAXV3UpdateClusterKey() {
  return [
    '#X-Amz-Target=AmazonDAXV3.UpdateCluster',
    '/#X-Amz-Target=AmazonDAXV3.UpdateCluster',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonDAXV3UpdateCluster<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.UpdateCluster']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.UpdateCluster']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonDAXV3.UpdateCluster']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonDAXV3.UpdateCluster']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonDAXV3UpdateClusterKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.UpdateCluster']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AmazonDAXV3.UpdateCluster']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AmazonDAXV3.UpdateCluster']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AmazonDAXV3.UpdateCluster']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDAXV3.UpdateCluster']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonDAXV3.UpdateCluster'].post(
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

export function getPostXAmzTargetAmazonDAXV3UpdateParameterGroupKey() {
  return [
    '#X-Amz-Target=AmazonDAXV3.UpdateParameterGroup',
    '/#X-Amz-Target=AmazonDAXV3.UpdateParameterGroup',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonDAXV3UpdateParameterGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.UpdateParameterGroup']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.UpdateParameterGroup']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonDAXV3.UpdateParameterGroup']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDAXV3.UpdateParameterGroup']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonDAXV3UpdateParameterGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.UpdateParameterGroup']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDAXV3.UpdateParameterGroup']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDAXV3.UpdateParameterGroup']['post']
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
              (typeof client)['#X-Amz-Target=AmazonDAXV3.UpdateParameterGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDAXV3.UpdateParameterGroup']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonDAXV3.UpdateParameterGroup'].post(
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

export function getPostXAmzTargetAmazonDAXV3UpdateSubnetGroupKey() {
  return [
    '#X-Amz-Target=AmazonDAXV3.UpdateSubnetGroup',
    '/#X-Amz-Target=AmazonDAXV3.UpdateSubnetGroup',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonDAXV3UpdateSubnetGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.UpdateSubnetGroup']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.UpdateSubnetGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonDAXV3.UpdateSubnetGroup']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonDAXV3.UpdateSubnetGroup']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonDAXV3UpdateSubnetGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonDAXV3.UpdateSubnetGroup']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AmazonDAXV3.UpdateSubnetGroup']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonDAXV3.UpdateSubnetGroup']['post']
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
              (typeof client)['#X-Amz-Target=AmazonDAXV3.UpdateSubnetGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDAXV3.UpdateSubnetGroup']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonDAXV3.UpdateSubnetGroup'].post(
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
