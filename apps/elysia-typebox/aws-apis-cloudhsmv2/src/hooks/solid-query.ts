import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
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

export function getPostXAmzTargetBaldrApiServiceCopyBackupToRegionMutationKey() {
  return [
    '#X-Amz-Target=BaldrApiService.CopyBackupToRegion',
    '/#X-Amz-Target=BaldrApiService.CopyBackupToRegion',
    'POST',
  ] as const
}

export function getPostXAmzTargetBaldrApiServiceCopyBackupToRegionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=BaldrApiService.CopyBackupToRegion']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=BaldrApiService.CopyBackupToRegion']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=BaldrApiService.CopyBackupToRegion']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=BaldrApiService.CopyBackupToRegion']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetBaldrApiServiceCopyBackupToRegionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=BaldrApiService.CopyBackupToRegion'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetBaldrApiServiceCopyBackupToRegion<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=BaldrApiService.CopyBackupToRegion']['post']>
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
                (typeof client)['#X-Amz-Target=BaldrApiService.CopyBackupToRegion']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=BaldrApiService.CopyBackupToRegion']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=BaldrApiService.CopyBackupToRegion']['post']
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
    const mutationDefaults = getPostXAmzTargetBaldrApiServiceCopyBackupToRegionMutationOptions<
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

export function getPostXAmzTargetBaldrApiServiceCreateClusterMutationKey() {
  return [
    '#X-Amz-Target=BaldrApiService.CreateCluster',
    '/#X-Amz-Target=BaldrApiService.CreateCluster',
    'POST',
  ] as const
}

export function getPostXAmzTargetBaldrApiServiceCreateClusterMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=BaldrApiService.CreateCluster']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=BaldrApiService.CreateCluster']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=BaldrApiService.CreateCluster']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=BaldrApiService.CreateCluster']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetBaldrApiServiceCreateClusterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=BaldrApiService.CreateCluster'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetBaldrApiServiceCreateCluster<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=BaldrApiService.CreateCluster']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=BaldrApiService.CreateCluster']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=BaldrApiService.CreateCluster']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=BaldrApiService.CreateCluster']['post']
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
    const mutationDefaults = getPostXAmzTargetBaldrApiServiceCreateClusterMutationOptions<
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

export function getPostXAmzTargetBaldrApiServiceCreateHsmMutationKey() {
  return [
    '#X-Amz-Target=BaldrApiService.CreateHsm',
    '/#X-Amz-Target=BaldrApiService.CreateHsm',
    'POST',
  ] as const
}

export function getPostXAmzTargetBaldrApiServiceCreateHsmMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=BaldrApiService.CreateHsm']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=BaldrApiService.CreateHsm']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=BaldrApiService.CreateHsm']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=BaldrApiService.CreateHsm']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetBaldrApiServiceCreateHsmMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=BaldrApiService.CreateHsm'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetBaldrApiServiceCreateHsm<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=BaldrApiService.CreateHsm']['post']>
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
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=BaldrApiService.CreateHsm']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=BaldrApiService.CreateHsm']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=BaldrApiService.CreateHsm']['post']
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
    const mutationDefaults = getPostXAmzTargetBaldrApiServiceCreateHsmMutationOptions<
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

export function getPostXAmzTargetBaldrApiServiceDeleteBackupMutationKey() {
  return [
    '#X-Amz-Target=BaldrApiService.DeleteBackup',
    '/#X-Amz-Target=BaldrApiService.DeleteBackup',
    'POST',
  ] as const
}

export function getPostXAmzTargetBaldrApiServiceDeleteBackupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=BaldrApiService.DeleteBackup']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=BaldrApiService.DeleteBackup']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=BaldrApiService.DeleteBackup']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=BaldrApiService.DeleteBackup']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetBaldrApiServiceDeleteBackupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=BaldrApiService.DeleteBackup'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetBaldrApiServiceDeleteBackup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=BaldrApiService.DeleteBackup']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=BaldrApiService.DeleteBackup']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=BaldrApiService.DeleteBackup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=BaldrApiService.DeleteBackup']['post']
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
    const mutationDefaults = getPostXAmzTargetBaldrApiServiceDeleteBackupMutationOptions<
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

export function getPostXAmzTargetBaldrApiServiceDeleteClusterMutationKey() {
  return [
    '#X-Amz-Target=BaldrApiService.DeleteCluster',
    '/#X-Amz-Target=BaldrApiService.DeleteCluster',
    'POST',
  ] as const
}

export function getPostXAmzTargetBaldrApiServiceDeleteClusterMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=BaldrApiService.DeleteCluster']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=BaldrApiService.DeleteCluster']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=BaldrApiService.DeleteCluster']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=BaldrApiService.DeleteCluster']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetBaldrApiServiceDeleteClusterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=BaldrApiService.DeleteCluster'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetBaldrApiServiceDeleteCluster<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=BaldrApiService.DeleteCluster']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=BaldrApiService.DeleteCluster']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=BaldrApiService.DeleteCluster']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=BaldrApiService.DeleteCluster']['post']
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
    const mutationDefaults = getPostXAmzTargetBaldrApiServiceDeleteClusterMutationOptions<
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

export function getPostXAmzTargetBaldrApiServiceDeleteHsmMutationKey() {
  return [
    '#X-Amz-Target=BaldrApiService.DeleteHsm',
    '/#X-Amz-Target=BaldrApiService.DeleteHsm',
    'POST',
  ] as const
}

export function getPostXAmzTargetBaldrApiServiceDeleteHsmMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=BaldrApiService.DeleteHsm']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=BaldrApiService.DeleteHsm']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=BaldrApiService.DeleteHsm']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=BaldrApiService.DeleteHsm']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetBaldrApiServiceDeleteHsmMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=BaldrApiService.DeleteHsm'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetBaldrApiServiceDeleteHsm<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=BaldrApiService.DeleteHsm']['post']>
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
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=BaldrApiService.DeleteHsm']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=BaldrApiService.DeleteHsm']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=BaldrApiService.DeleteHsm']['post']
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
    const mutationDefaults = getPostXAmzTargetBaldrApiServiceDeleteHsmMutationOptions<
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

export function getPostXAmzTargetBaldrApiServiceDescribeBackupsMutationKey() {
  return [
    '#X-Amz-Target=BaldrApiService.DescribeBackups',
    '/#X-Amz-Target=BaldrApiService.DescribeBackups',
    'POST',
  ] as const
}

export function getPostXAmzTargetBaldrApiServiceDescribeBackupsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=BaldrApiService.DescribeBackups']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=BaldrApiService.DescribeBackups']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=BaldrApiService.DescribeBackups']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=BaldrApiService.DescribeBackups']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetBaldrApiServiceDescribeBackupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=BaldrApiService.DescribeBackups'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetBaldrApiServiceDescribeBackups<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=BaldrApiService.DescribeBackups']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=BaldrApiService.DescribeBackups']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=BaldrApiService.DescribeBackups']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=BaldrApiService.DescribeBackups']['post']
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
    const mutationDefaults = getPostXAmzTargetBaldrApiServiceDescribeBackupsMutationOptions<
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

export function getPostXAmzTargetBaldrApiServiceDescribeClustersMutationKey() {
  return [
    '#X-Amz-Target=BaldrApiService.DescribeClusters',
    '/#X-Amz-Target=BaldrApiService.DescribeClusters',
    'POST',
  ] as const
}

export function getPostXAmzTargetBaldrApiServiceDescribeClustersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=BaldrApiService.DescribeClusters']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=BaldrApiService.DescribeClusters']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=BaldrApiService.DescribeClusters']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=BaldrApiService.DescribeClusters']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetBaldrApiServiceDescribeClustersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=BaldrApiService.DescribeClusters'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetBaldrApiServiceDescribeClusters<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=BaldrApiService.DescribeClusters']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=BaldrApiService.DescribeClusters']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=BaldrApiService.DescribeClusters']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=BaldrApiService.DescribeClusters']['post']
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
    const mutationDefaults = getPostXAmzTargetBaldrApiServiceDescribeClustersMutationOptions<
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

export function getPostXAmzTargetBaldrApiServiceInitializeClusterMutationKey() {
  return [
    '#X-Amz-Target=BaldrApiService.InitializeCluster',
    '/#X-Amz-Target=BaldrApiService.InitializeCluster',
    'POST',
  ] as const
}

export function getPostXAmzTargetBaldrApiServiceInitializeClusterMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=BaldrApiService.InitializeCluster']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=BaldrApiService.InitializeCluster']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=BaldrApiService.InitializeCluster']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=BaldrApiService.InitializeCluster']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetBaldrApiServiceInitializeClusterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=BaldrApiService.InitializeCluster'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetBaldrApiServiceInitializeCluster<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=BaldrApiService.InitializeCluster']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=BaldrApiService.InitializeCluster']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=BaldrApiService.InitializeCluster']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=BaldrApiService.InitializeCluster']['post']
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
    const mutationDefaults = getPostXAmzTargetBaldrApiServiceInitializeClusterMutationOptions<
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

export function getPostXAmzTargetBaldrApiServiceListTagsMutationKey() {
  return [
    '#X-Amz-Target=BaldrApiService.ListTags',
    '/#X-Amz-Target=BaldrApiService.ListTags',
    'POST',
  ] as const
}

export function getPostXAmzTargetBaldrApiServiceListTagsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=BaldrApiService.ListTags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=BaldrApiService.ListTags']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=BaldrApiService.ListTags']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=BaldrApiService.ListTags']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetBaldrApiServiceListTagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=BaldrApiService.ListTags'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetBaldrApiServiceListTags<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=BaldrApiService.ListTags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=BaldrApiService.ListTags']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=BaldrApiService.ListTags']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=BaldrApiService.ListTags']['post']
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
    const mutationDefaults = getPostXAmzTargetBaldrApiServiceListTagsMutationOptions<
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

export function getPostXAmzTargetBaldrApiServiceModifyBackupAttributesMutationKey() {
  return [
    '#X-Amz-Target=BaldrApiService.ModifyBackupAttributes',
    '/#X-Amz-Target=BaldrApiService.ModifyBackupAttributes',
    'POST',
  ] as const
}

export function getPostXAmzTargetBaldrApiServiceModifyBackupAttributesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=BaldrApiService.ModifyBackupAttributes']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=BaldrApiService.ModifyBackupAttributes']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=BaldrApiService.ModifyBackupAttributes']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=BaldrApiService.ModifyBackupAttributes']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetBaldrApiServiceModifyBackupAttributesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=BaldrApiService.ModifyBackupAttributes'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetBaldrApiServiceModifyBackupAttributes<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=BaldrApiService.ModifyBackupAttributes']['post']>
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
                (typeof client)['#X-Amz-Target=BaldrApiService.ModifyBackupAttributes']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=BaldrApiService.ModifyBackupAttributes']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=BaldrApiService.ModifyBackupAttributes']['post']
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
    const mutationDefaults = getPostXAmzTargetBaldrApiServiceModifyBackupAttributesMutationOptions<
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

export function getPostXAmzTargetBaldrApiServiceModifyClusterMutationKey() {
  return [
    '#X-Amz-Target=BaldrApiService.ModifyCluster',
    '/#X-Amz-Target=BaldrApiService.ModifyCluster',
    'POST',
  ] as const
}

export function getPostXAmzTargetBaldrApiServiceModifyClusterMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=BaldrApiService.ModifyCluster']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=BaldrApiService.ModifyCluster']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=BaldrApiService.ModifyCluster']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=BaldrApiService.ModifyCluster']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetBaldrApiServiceModifyClusterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=BaldrApiService.ModifyCluster'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetBaldrApiServiceModifyCluster<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=BaldrApiService.ModifyCluster']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=BaldrApiService.ModifyCluster']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=BaldrApiService.ModifyCluster']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=BaldrApiService.ModifyCluster']['post']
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
    const mutationDefaults = getPostXAmzTargetBaldrApiServiceModifyClusterMutationOptions<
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

export function getPostXAmzTargetBaldrApiServiceRestoreBackupMutationKey() {
  return [
    '#X-Amz-Target=BaldrApiService.RestoreBackup',
    '/#X-Amz-Target=BaldrApiService.RestoreBackup',
    'POST',
  ] as const
}

export function getPostXAmzTargetBaldrApiServiceRestoreBackupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=BaldrApiService.RestoreBackup']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=BaldrApiService.RestoreBackup']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=BaldrApiService.RestoreBackup']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=BaldrApiService.RestoreBackup']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetBaldrApiServiceRestoreBackupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=BaldrApiService.RestoreBackup'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetBaldrApiServiceRestoreBackup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=BaldrApiService.RestoreBackup']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=BaldrApiService.RestoreBackup']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=BaldrApiService.RestoreBackup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=BaldrApiService.RestoreBackup']['post']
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
    const mutationDefaults = getPostXAmzTargetBaldrApiServiceRestoreBackupMutationOptions<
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

export function getPostXAmzTargetBaldrApiServiceTagResourceMutationKey() {
  return [
    '#X-Amz-Target=BaldrApiService.TagResource',
    '/#X-Amz-Target=BaldrApiService.TagResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetBaldrApiServiceTagResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=BaldrApiService.TagResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=BaldrApiService.TagResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=BaldrApiService.TagResource']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=BaldrApiService.TagResource']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetBaldrApiServiceTagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=BaldrApiService.TagResource'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetBaldrApiServiceTagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=BaldrApiService.TagResource']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=BaldrApiService.TagResource']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=BaldrApiService.TagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=BaldrApiService.TagResource']['post']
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
    const mutationDefaults = getPostXAmzTargetBaldrApiServiceTagResourceMutationOptions<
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

export function getPostXAmzTargetBaldrApiServiceUntagResourceMutationKey() {
  return [
    '#X-Amz-Target=BaldrApiService.UntagResource',
    '/#X-Amz-Target=BaldrApiService.UntagResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetBaldrApiServiceUntagResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=BaldrApiService.UntagResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=BaldrApiService.UntagResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=BaldrApiService.UntagResource']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=BaldrApiService.UntagResource']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetBaldrApiServiceUntagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=BaldrApiService.UntagResource'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetBaldrApiServiceUntagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=BaldrApiService.UntagResource']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=BaldrApiService.UntagResource']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=BaldrApiService.UntagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=BaldrApiService.UntagResource']['post']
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
    const mutationDefaults = getPostXAmzTargetBaldrApiServiceUntagResourceMutationOptions<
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
