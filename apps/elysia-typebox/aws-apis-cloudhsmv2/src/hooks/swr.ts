import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getXAmzTargetBaldrApiServiceCopyBackupToRegionKey() {
  return ['#X-Amz-Target=BaldrApiService.CopyBackupToRegion'] as const
}

export function getXAmzTargetBaldrApiServiceCreateClusterKey() {
  return ['#X-Amz-Target=BaldrApiService.CreateCluster'] as const
}

export function getXAmzTargetBaldrApiServiceCreateHsmKey() {
  return ['#X-Amz-Target=BaldrApiService.CreateHsm'] as const
}

export function getXAmzTargetBaldrApiServiceDeleteBackupKey() {
  return ['#X-Amz-Target=BaldrApiService.DeleteBackup'] as const
}

export function getXAmzTargetBaldrApiServiceDeleteClusterKey() {
  return ['#X-Amz-Target=BaldrApiService.DeleteCluster'] as const
}

export function getXAmzTargetBaldrApiServiceDeleteHsmKey() {
  return ['#X-Amz-Target=BaldrApiService.DeleteHsm'] as const
}

export function getXAmzTargetBaldrApiServiceDescribeBackupsKey() {
  return ['#X-Amz-Target=BaldrApiService.DescribeBackups'] as const
}

export function getXAmzTargetBaldrApiServiceDescribeClustersKey() {
  return ['#X-Amz-Target=BaldrApiService.DescribeClusters'] as const
}

export function getXAmzTargetBaldrApiServiceInitializeClusterKey() {
  return ['#X-Amz-Target=BaldrApiService.InitializeCluster'] as const
}

export function getXAmzTargetBaldrApiServiceListTagsKey() {
  return ['#X-Amz-Target=BaldrApiService.ListTags'] as const
}

export function getXAmzTargetBaldrApiServiceModifyBackupAttributesKey() {
  return ['#X-Amz-Target=BaldrApiService.ModifyBackupAttributes'] as const
}

export function getXAmzTargetBaldrApiServiceModifyClusterKey() {
  return ['#X-Amz-Target=BaldrApiService.ModifyCluster'] as const
}

export function getXAmzTargetBaldrApiServiceRestoreBackupKey() {
  return ['#X-Amz-Target=BaldrApiService.RestoreBackup'] as const
}

export function getXAmzTargetBaldrApiServiceTagResourceKey() {
  return ['#X-Amz-Target=BaldrApiService.TagResource'] as const
}

export function getXAmzTargetBaldrApiServiceUntagResourceKey() {
  return ['#X-Amz-Target=BaldrApiService.UntagResource'] as const
}

export function getPostXAmzTargetBaldrApiServiceCopyBackupToRegionKey() {
  return [
    '#X-Amz-Target=BaldrApiService.CopyBackupToRegion',
    '/#X-Amz-Target=BaldrApiService.CopyBackupToRegion',
    'POST',
  ] as const
}

export function usePostXAmzTargetBaldrApiServiceCopyBackupToRegion<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=BaldrApiService.CopyBackupToRegion']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=BaldrApiService.CopyBackupToRegion']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=BaldrApiService.CopyBackupToRegion']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=BaldrApiService.CopyBackupToRegion']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetBaldrApiServiceCopyBackupToRegionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=BaldrApiService.CopyBackupToRegion']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=BaldrApiService.CopyBackupToRegion']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=BaldrApiService.CopyBackupToRegion']['post']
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
              (typeof client)['#X-Amz-Target=BaldrApiService.CopyBackupToRegion']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=BaldrApiService.CopyBackupToRegion']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=BaldrApiService.CopyBackupToRegion'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetBaldrApiServiceCreateClusterKey() {
  return [
    '#X-Amz-Target=BaldrApiService.CreateCluster',
    '/#X-Amz-Target=BaldrApiService.CreateCluster',
    'POST',
  ] as const
}

export function usePostXAmzTargetBaldrApiServiceCreateCluster<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=BaldrApiService.CreateCluster']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=BaldrApiService.CreateCluster']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=BaldrApiService.CreateCluster']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=BaldrApiService.CreateCluster']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetBaldrApiServiceCreateClusterKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=BaldrApiService.CreateCluster']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=BaldrApiService.CreateCluster']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=BaldrApiService.CreateCluster']['post']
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
              (typeof client)['#X-Amz-Target=BaldrApiService.CreateCluster']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=BaldrApiService.CreateCluster']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=BaldrApiService.CreateCluster'].post(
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

export function getPostXAmzTargetBaldrApiServiceCreateHsmKey() {
  return [
    '#X-Amz-Target=BaldrApiService.CreateHsm',
    '/#X-Amz-Target=BaldrApiService.CreateHsm',
    'POST',
  ] as const
}

export function usePostXAmzTargetBaldrApiServiceCreateHsm<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=BaldrApiService.CreateHsm']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=BaldrApiService.CreateHsm']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=BaldrApiService.CreateHsm']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=BaldrApiService.CreateHsm']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetBaldrApiServiceCreateHsmKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=BaldrApiService.CreateHsm']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=BaldrApiService.CreateHsm']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=BaldrApiService.CreateHsm']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=BaldrApiService.CreateHsm']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=BaldrApiService.CreateHsm']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=BaldrApiService.CreateHsm'].post(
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

export function getPostXAmzTargetBaldrApiServiceDeleteBackupKey() {
  return [
    '#X-Amz-Target=BaldrApiService.DeleteBackup',
    '/#X-Amz-Target=BaldrApiService.DeleteBackup',
    'POST',
  ] as const
}

export function usePostXAmzTargetBaldrApiServiceDeleteBackup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=BaldrApiService.DeleteBackup']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=BaldrApiService.DeleteBackup']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=BaldrApiService.DeleteBackup']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=BaldrApiService.DeleteBackup']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetBaldrApiServiceDeleteBackupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=BaldrApiService.DeleteBackup']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=BaldrApiService.DeleteBackup']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=BaldrApiService.DeleteBackup']['post']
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
              (typeof client)['#X-Amz-Target=BaldrApiService.DeleteBackup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=BaldrApiService.DeleteBackup']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=BaldrApiService.DeleteBackup'].post(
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

export function getPostXAmzTargetBaldrApiServiceDeleteClusterKey() {
  return [
    '#X-Amz-Target=BaldrApiService.DeleteCluster',
    '/#X-Amz-Target=BaldrApiService.DeleteCluster',
    'POST',
  ] as const
}

export function usePostXAmzTargetBaldrApiServiceDeleteCluster<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=BaldrApiService.DeleteCluster']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=BaldrApiService.DeleteCluster']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=BaldrApiService.DeleteCluster']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=BaldrApiService.DeleteCluster']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetBaldrApiServiceDeleteClusterKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=BaldrApiService.DeleteCluster']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=BaldrApiService.DeleteCluster']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=BaldrApiService.DeleteCluster']['post']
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
              (typeof client)['#X-Amz-Target=BaldrApiService.DeleteCluster']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=BaldrApiService.DeleteCluster']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=BaldrApiService.DeleteCluster'].post(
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

export function getPostXAmzTargetBaldrApiServiceDeleteHsmKey() {
  return [
    '#X-Amz-Target=BaldrApiService.DeleteHsm',
    '/#X-Amz-Target=BaldrApiService.DeleteHsm',
    'POST',
  ] as const
}

export function usePostXAmzTargetBaldrApiServiceDeleteHsm<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=BaldrApiService.DeleteHsm']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=BaldrApiService.DeleteHsm']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=BaldrApiService.DeleteHsm']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=BaldrApiService.DeleteHsm']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetBaldrApiServiceDeleteHsmKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=BaldrApiService.DeleteHsm']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=BaldrApiService.DeleteHsm']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=BaldrApiService.DeleteHsm']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=BaldrApiService.DeleteHsm']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=BaldrApiService.DeleteHsm']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=BaldrApiService.DeleteHsm'].post(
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

export function getPostXAmzTargetBaldrApiServiceDescribeBackupsKey() {
  return [
    '#X-Amz-Target=BaldrApiService.DescribeBackups',
    '/#X-Amz-Target=BaldrApiService.DescribeBackups',
    'POST',
  ] as const
}

export function usePostXAmzTargetBaldrApiServiceDescribeBackups<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=BaldrApiService.DescribeBackups']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=BaldrApiService.DescribeBackups']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=BaldrApiService.DescribeBackups']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=BaldrApiService.DescribeBackups']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetBaldrApiServiceDescribeBackupsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=BaldrApiService.DescribeBackups']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=BaldrApiService.DescribeBackups']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=BaldrApiService.DescribeBackups']['post']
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
              (typeof client)['#X-Amz-Target=BaldrApiService.DescribeBackups']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=BaldrApiService.DescribeBackups']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=BaldrApiService.DescribeBackups'].post(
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

export function getPostXAmzTargetBaldrApiServiceDescribeClustersKey() {
  return [
    '#X-Amz-Target=BaldrApiService.DescribeClusters',
    '/#X-Amz-Target=BaldrApiService.DescribeClusters',
    'POST',
  ] as const
}

export function usePostXAmzTargetBaldrApiServiceDescribeClusters<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=BaldrApiService.DescribeClusters']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=BaldrApiService.DescribeClusters']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=BaldrApiService.DescribeClusters']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=BaldrApiService.DescribeClusters']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetBaldrApiServiceDescribeClustersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=BaldrApiService.DescribeClusters']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=BaldrApiService.DescribeClusters']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=BaldrApiService.DescribeClusters']['post']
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
              (typeof client)['#X-Amz-Target=BaldrApiService.DescribeClusters']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=BaldrApiService.DescribeClusters']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=BaldrApiService.DescribeClusters'].post(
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

export function getPostXAmzTargetBaldrApiServiceInitializeClusterKey() {
  return [
    '#X-Amz-Target=BaldrApiService.InitializeCluster',
    '/#X-Amz-Target=BaldrApiService.InitializeCluster',
    'POST',
  ] as const
}

export function usePostXAmzTargetBaldrApiServiceInitializeCluster<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=BaldrApiService.InitializeCluster']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=BaldrApiService.InitializeCluster']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=BaldrApiService.InitializeCluster']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=BaldrApiService.InitializeCluster']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetBaldrApiServiceInitializeClusterKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=BaldrApiService.InitializeCluster']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=BaldrApiService.InitializeCluster']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=BaldrApiService.InitializeCluster']['post']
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
              (typeof client)['#X-Amz-Target=BaldrApiService.InitializeCluster']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=BaldrApiService.InitializeCluster']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=BaldrApiService.InitializeCluster'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetBaldrApiServiceListTagsKey() {
  return [
    '#X-Amz-Target=BaldrApiService.ListTags',
    '/#X-Amz-Target=BaldrApiService.ListTags',
    'POST',
  ] as const
}

export function usePostXAmzTargetBaldrApiServiceListTags<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=BaldrApiService.ListTags']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=BaldrApiService.ListTags']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=BaldrApiService.ListTags']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=BaldrApiService.ListTags']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetBaldrApiServiceListTagsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=BaldrApiService.ListTags']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=BaldrApiService.ListTags']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=BaldrApiService.ListTags']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=BaldrApiService.ListTags']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=BaldrApiService.ListTags']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=BaldrApiService.ListTags'].post(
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

export function getPostXAmzTargetBaldrApiServiceModifyBackupAttributesKey() {
  return [
    '#X-Amz-Target=BaldrApiService.ModifyBackupAttributes',
    '/#X-Amz-Target=BaldrApiService.ModifyBackupAttributes',
    'POST',
  ] as const
}

export function usePostXAmzTargetBaldrApiServiceModifyBackupAttributes<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=BaldrApiService.ModifyBackupAttributes']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=BaldrApiService.ModifyBackupAttributes']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=BaldrApiService.ModifyBackupAttributes']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=BaldrApiService.ModifyBackupAttributes']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetBaldrApiServiceModifyBackupAttributesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=BaldrApiService.ModifyBackupAttributes']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=BaldrApiService.ModifyBackupAttributes']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=BaldrApiService.ModifyBackupAttributes']['post']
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
              (typeof client)['#X-Amz-Target=BaldrApiService.ModifyBackupAttributes']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=BaldrApiService.ModifyBackupAttributes']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=BaldrApiService.ModifyBackupAttributes'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetBaldrApiServiceModifyClusterKey() {
  return [
    '#X-Amz-Target=BaldrApiService.ModifyCluster',
    '/#X-Amz-Target=BaldrApiService.ModifyCluster',
    'POST',
  ] as const
}

export function usePostXAmzTargetBaldrApiServiceModifyCluster<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=BaldrApiService.ModifyCluster']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=BaldrApiService.ModifyCluster']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=BaldrApiService.ModifyCluster']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=BaldrApiService.ModifyCluster']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetBaldrApiServiceModifyClusterKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=BaldrApiService.ModifyCluster']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=BaldrApiService.ModifyCluster']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=BaldrApiService.ModifyCluster']['post']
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
              (typeof client)['#X-Amz-Target=BaldrApiService.ModifyCluster']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=BaldrApiService.ModifyCluster']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=BaldrApiService.ModifyCluster'].post(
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

export function getPostXAmzTargetBaldrApiServiceRestoreBackupKey() {
  return [
    '#X-Amz-Target=BaldrApiService.RestoreBackup',
    '/#X-Amz-Target=BaldrApiService.RestoreBackup',
    'POST',
  ] as const
}

export function usePostXAmzTargetBaldrApiServiceRestoreBackup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=BaldrApiService.RestoreBackup']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=BaldrApiService.RestoreBackup']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=BaldrApiService.RestoreBackup']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=BaldrApiService.RestoreBackup']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetBaldrApiServiceRestoreBackupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=BaldrApiService.RestoreBackup']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=BaldrApiService.RestoreBackup']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=BaldrApiService.RestoreBackup']['post']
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
              (typeof client)['#X-Amz-Target=BaldrApiService.RestoreBackup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=BaldrApiService.RestoreBackup']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=BaldrApiService.RestoreBackup'].post(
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

export function getPostXAmzTargetBaldrApiServiceTagResourceKey() {
  return [
    '#X-Amz-Target=BaldrApiService.TagResource',
    '/#X-Amz-Target=BaldrApiService.TagResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetBaldrApiServiceTagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=BaldrApiService.TagResource']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=BaldrApiService.TagResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=BaldrApiService.TagResource']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=BaldrApiService.TagResource']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetBaldrApiServiceTagResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=BaldrApiService.TagResource']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=BaldrApiService.TagResource']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=BaldrApiService.TagResource']['post']>[1]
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
              (typeof client)['#X-Amz-Target=BaldrApiService.TagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=BaldrApiService.TagResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=BaldrApiService.TagResource'].post(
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

export function getPostXAmzTargetBaldrApiServiceUntagResourceKey() {
  return [
    '#X-Amz-Target=BaldrApiService.UntagResource',
    '/#X-Amz-Target=BaldrApiService.UntagResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetBaldrApiServiceUntagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=BaldrApiService.UntagResource']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=BaldrApiService.UntagResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=BaldrApiService.UntagResource']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=BaldrApiService.UntagResource']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetBaldrApiServiceUntagResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=BaldrApiService.UntagResource']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=BaldrApiService.UntagResource']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=BaldrApiService.UntagResource']['post']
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
              (typeof client)['#X-Amz-Target=BaldrApiService.UntagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=BaldrApiService.UntagResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=BaldrApiService.UntagResource'].post(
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
