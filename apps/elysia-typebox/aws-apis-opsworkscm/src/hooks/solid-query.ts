import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getXAmzTargetOpsWorksCMV20161101AssociateNodeKey() {
  return ['#X-Amz-Target=OpsWorksCM_V2016_11_01.AssociateNode'] as const
}

export function getXAmzTargetOpsWorksCMV20161101CreateBackupKey() {
  return ['#X-Amz-Target=OpsWorksCM_V2016_11_01.CreateBackup'] as const
}

export function getXAmzTargetOpsWorksCMV20161101CreateServerKey() {
  return ['#X-Amz-Target=OpsWorksCM_V2016_11_01.CreateServer'] as const
}

export function getXAmzTargetOpsWorksCMV20161101DeleteBackupKey() {
  return ['#X-Amz-Target=OpsWorksCM_V2016_11_01.DeleteBackup'] as const
}

export function getXAmzTargetOpsWorksCMV20161101DeleteServerKey() {
  return ['#X-Amz-Target=OpsWorksCM_V2016_11_01.DeleteServer'] as const
}

export function getXAmzTargetOpsWorksCMV20161101DescribeAccountAttributesKey() {
  return ['#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeAccountAttributes'] as const
}

export function getXAmzTargetOpsWorksCMV20161101DescribeBackupsKey() {
  return ['#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeBackups'] as const
}

export function getXAmzTargetOpsWorksCMV20161101DescribeEventsKey() {
  return ['#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeEvents'] as const
}

export function getXAmzTargetOpsWorksCMV20161101DescribeNodeAssociationStatusKey() {
  return ['#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeNodeAssociationStatus'] as const
}

export function getXAmzTargetOpsWorksCMV20161101DescribeServersKey() {
  return ['#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeServers'] as const
}

export function getXAmzTargetOpsWorksCMV20161101DisassociateNodeKey() {
  return ['#X-Amz-Target=OpsWorksCM_V2016_11_01.DisassociateNode'] as const
}

export function getXAmzTargetOpsWorksCMV20161101ExportServerEngineAttributeKey() {
  return ['#X-Amz-Target=OpsWorksCM_V2016_11_01.ExportServerEngineAttribute'] as const
}

export function getXAmzTargetOpsWorksCMV20161101ListTagsForResourceKey() {
  return ['#X-Amz-Target=OpsWorksCM_V2016_11_01.ListTagsForResource'] as const
}

export function getXAmzTargetOpsWorksCMV20161101RestoreServerKey() {
  return ['#X-Amz-Target=OpsWorksCM_V2016_11_01.RestoreServer'] as const
}

export function getXAmzTargetOpsWorksCMV20161101StartMaintenanceKey() {
  return ['#X-Amz-Target=OpsWorksCM_V2016_11_01.StartMaintenance'] as const
}

export function getXAmzTargetOpsWorksCMV20161101TagResourceKey() {
  return ['#X-Amz-Target=OpsWorksCM_V2016_11_01.TagResource'] as const
}

export function getXAmzTargetOpsWorksCMV20161101UntagResourceKey() {
  return ['#X-Amz-Target=OpsWorksCM_V2016_11_01.UntagResource'] as const
}

export function getXAmzTargetOpsWorksCMV20161101UpdateServerKey() {
  return ['#X-Amz-Target=OpsWorksCM_V2016_11_01.UpdateServer'] as const
}

export function getXAmzTargetOpsWorksCMV20161101UpdateServerEngineAttributesKey() {
  return ['#X-Amz-Target=OpsWorksCM_V2016_11_01.UpdateServerEngineAttributes'] as const
}

export function getPostXAmzTargetOpsWorksCMV20161101AssociateNodeMutationKey() {
  return [
    '#X-Amz-Target=OpsWorksCM_V2016_11_01.AssociateNode',
    '/#X-Amz-Target=OpsWorksCM_V2016_11_01.AssociateNode',
    'POST',
  ] as const
}

export function getPostXAmzTargetOpsWorksCMV20161101AssociateNodeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.AssociateNode']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.AssociateNode']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.AssociateNode']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.AssociateNode']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOpsWorksCMV20161101AssociateNodeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=OpsWorksCM_V2016_11_01.AssociateNode'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOpsWorksCMV20161101AssociateNode<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.AssociateNode']['post']>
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
                (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.AssociateNode']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.AssociateNode']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.AssociateNode']['post']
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
    const mutationDefaults = getPostXAmzTargetOpsWorksCMV20161101AssociateNodeMutationOptions<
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

export function getPostXAmzTargetOpsWorksCMV20161101CreateBackupMutationKey() {
  return [
    '#X-Amz-Target=OpsWorksCM_V2016_11_01.CreateBackup',
    '/#X-Amz-Target=OpsWorksCM_V2016_11_01.CreateBackup',
    'POST',
  ] as const
}

export function getPostXAmzTargetOpsWorksCMV20161101CreateBackupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.CreateBackup']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.CreateBackup']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.CreateBackup']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.CreateBackup']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOpsWorksCMV20161101CreateBackupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=OpsWorksCM_V2016_11_01.CreateBackup'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOpsWorksCMV20161101CreateBackup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.CreateBackup']['post']>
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
                (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.CreateBackup']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.CreateBackup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.CreateBackup']['post']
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
    const mutationDefaults = getPostXAmzTargetOpsWorksCMV20161101CreateBackupMutationOptions<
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

export function getPostXAmzTargetOpsWorksCMV20161101CreateServerMutationKey() {
  return [
    '#X-Amz-Target=OpsWorksCM_V2016_11_01.CreateServer',
    '/#X-Amz-Target=OpsWorksCM_V2016_11_01.CreateServer',
    'POST',
  ] as const
}

export function getPostXAmzTargetOpsWorksCMV20161101CreateServerMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.CreateServer']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.CreateServer']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.CreateServer']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.CreateServer']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOpsWorksCMV20161101CreateServerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=OpsWorksCM_V2016_11_01.CreateServer'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOpsWorksCMV20161101CreateServer<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.CreateServer']['post']>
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
                (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.CreateServer']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.CreateServer']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.CreateServer']['post']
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
    const mutationDefaults = getPostXAmzTargetOpsWorksCMV20161101CreateServerMutationOptions<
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

export function getPostXAmzTargetOpsWorksCMV20161101DeleteBackupMutationKey() {
  return [
    '#X-Amz-Target=OpsWorksCM_V2016_11_01.DeleteBackup',
    '/#X-Amz-Target=OpsWorksCM_V2016_11_01.DeleteBackup',
    'POST',
  ] as const
}

export function getPostXAmzTargetOpsWorksCMV20161101DeleteBackupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.DeleteBackup']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.DeleteBackup']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.DeleteBackup']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.DeleteBackup']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOpsWorksCMV20161101DeleteBackupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=OpsWorksCM_V2016_11_01.DeleteBackup'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOpsWorksCMV20161101DeleteBackup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.DeleteBackup']['post']>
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
                (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.DeleteBackup']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.DeleteBackup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.DeleteBackup']['post']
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
    const mutationDefaults = getPostXAmzTargetOpsWorksCMV20161101DeleteBackupMutationOptions<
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

export function getPostXAmzTargetOpsWorksCMV20161101DeleteServerMutationKey() {
  return [
    '#X-Amz-Target=OpsWorksCM_V2016_11_01.DeleteServer',
    '/#X-Amz-Target=OpsWorksCM_V2016_11_01.DeleteServer',
    'POST',
  ] as const
}

export function getPostXAmzTargetOpsWorksCMV20161101DeleteServerMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.DeleteServer']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.DeleteServer']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.DeleteServer']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.DeleteServer']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOpsWorksCMV20161101DeleteServerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=OpsWorksCM_V2016_11_01.DeleteServer'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOpsWorksCMV20161101DeleteServer<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.DeleteServer']['post']>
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
                (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.DeleteServer']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.DeleteServer']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.DeleteServer']['post']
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
    const mutationDefaults = getPostXAmzTargetOpsWorksCMV20161101DeleteServerMutationOptions<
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

export function getPostXAmzTargetOpsWorksCMV20161101DescribeAccountAttributesMutationKey() {
  return [
    '#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeAccountAttributes',
    '/#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeAccountAttributes',
    'POST',
  ] as const
}

export function getPostXAmzTargetOpsWorksCMV20161101DescribeAccountAttributesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeAccountAttributes']['post']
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
          (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeAccountAttributes']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeAccountAttributes']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeAccountAttributes']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOpsWorksCMV20161101DescribeAccountAttributesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeAccountAttributes'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOpsWorksCMV20161101DescribeAccountAttributes<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeAccountAttributes']['post']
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
                (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeAccountAttributes']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeAccountAttributes']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeAccountAttributes']['post']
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
      getPostXAmzTargetOpsWorksCMV20161101DescribeAccountAttributesMutationOptions<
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

export function getPostXAmzTargetOpsWorksCMV20161101DescribeBackupsMutationKey() {
  return [
    '#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeBackups',
    '/#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeBackups',
    'POST',
  ] as const
}

export function getPostXAmzTargetOpsWorksCMV20161101DescribeBackupsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeBackups']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeBackups']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeBackups']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeBackups']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOpsWorksCMV20161101DescribeBackupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeBackups'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOpsWorksCMV20161101DescribeBackups<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeBackups']['post']>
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
                (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeBackups']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeBackups']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeBackups']['post']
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
    const mutationDefaults = getPostXAmzTargetOpsWorksCMV20161101DescribeBackupsMutationOptions<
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

export function getPostXAmzTargetOpsWorksCMV20161101DescribeEventsMutationKey() {
  return [
    '#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeEvents',
    '/#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeEvents',
    'POST',
  ] as const
}

export function getPostXAmzTargetOpsWorksCMV20161101DescribeEventsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeEvents']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeEvents']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeEvents']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeEvents']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOpsWorksCMV20161101DescribeEventsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeEvents'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOpsWorksCMV20161101DescribeEvents<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeEvents']['post']>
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
                (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeEvents']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeEvents']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeEvents']['post']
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
    const mutationDefaults = getPostXAmzTargetOpsWorksCMV20161101DescribeEventsMutationOptions<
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

export function getPostXAmzTargetOpsWorksCMV20161101DescribeNodeAssociationStatusMutationKey() {
  return [
    '#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeNodeAssociationStatus',
    '/#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeNodeAssociationStatus',
    'POST',
  ] as const
}

export function getPostXAmzTargetOpsWorksCMV20161101DescribeNodeAssociationStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeNodeAssociationStatus']['post']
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
          (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeNodeAssociationStatus']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeNodeAssociationStatus']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeNodeAssociationStatus']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOpsWorksCMV20161101DescribeNodeAssociationStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeNodeAssociationStatus'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOpsWorksCMV20161101DescribeNodeAssociationStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeNodeAssociationStatus']['post']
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
                (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeNodeAssociationStatus']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeNodeAssociationStatus']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeNodeAssociationStatus']['post']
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
      getPostXAmzTargetOpsWorksCMV20161101DescribeNodeAssociationStatusMutationOptions<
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

export function getPostXAmzTargetOpsWorksCMV20161101DescribeServersMutationKey() {
  return [
    '#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeServers',
    '/#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeServers',
    'POST',
  ] as const
}

export function getPostXAmzTargetOpsWorksCMV20161101DescribeServersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeServers']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeServers']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeServers']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeServers']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOpsWorksCMV20161101DescribeServersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeServers'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOpsWorksCMV20161101DescribeServers<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeServers']['post']>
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
                (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeServers']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeServers']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeServers']['post']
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
    const mutationDefaults = getPostXAmzTargetOpsWorksCMV20161101DescribeServersMutationOptions<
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

export function getPostXAmzTargetOpsWorksCMV20161101DisassociateNodeMutationKey() {
  return [
    '#X-Amz-Target=OpsWorksCM_V2016_11_01.DisassociateNode',
    '/#X-Amz-Target=OpsWorksCM_V2016_11_01.DisassociateNode',
    'POST',
  ] as const
}

export function getPostXAmzTargetOpsWorksCMV20161101DisassociateNodeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.DisassociateNode']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.DisassociateNode']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.DisassociateNode']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.DisassociateNode']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOpsWorksCMV20161101DisassociateNodeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=OpsWorksCM_V2016_11_01.DisassociateNode'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOpsWorksCMV20161101DisassociateNode<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.DisassociateNode']['post']>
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
                (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.DisassociateNode']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.DisassociateNode']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.DisassociateNode']['post']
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
    const mutationDefaults = getPostXAmzTargetOpsWorksCMV20161101DisassociateNodeMutationOptions<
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

export function getPostXAmzTargetOpsWorksCMV20161101ExportServerEngineAttributeMutationKey() {
  return [
    '#X-Amz-Target=OpsWorksCM_V2016_11_01.ExportServerEngineAttribute',
    '/#X-Amz-Target=OpsWorksCM_V2016_11_01.ExportServerEngineAttribute',
    'POST',
  ] as const
}

export function getPostXAmzTargetOpsWorksCMV20161101ExportServerEngineAttributeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.ExportServerEngineAttribute']['post']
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
          (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.ExportServerEngineAttribute']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.ExportServerEngineAttribute']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.ExportServerEngineAttribute']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOpsWorksCMV20161101ExportServerEngineAttributeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=OpsWorksCM_V2016_11_01.ExportServerEngineAttribute'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOpsWorksCMV20161101ExportServerEngineAttribute<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.ExportServerEngineAttribute']['post']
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
                (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.ExportServerEngineAttribute']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.ExportServerEngineAttribute']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.ExportServerEngineAttribute']['post']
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
      getPostXAmzTargetOpsWorksCMV20161101ExportServerEngineAttributeMutationOptions<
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

export function getPostXAmzTargetOpsWorksCMV20161101ListTagsForResourceMutationKey() {
  return [
    '#X-Amz-Target=OpsWorksCM_V2016_11_01.ListTagsForResource',
    '/#X-Amz-Target=OpsWorksCM_V2016_11_01.ListTagsForResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetOpsWorksCMV20161101ListTagsForResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.ListTagsForResource']['post']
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
          (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.ListTagsForResource']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.ListTagsForResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.ListTagsForResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOpsWorksCMV20161101ListTagsForResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=OpsWorksCM_V2016_11_01.ListTagsForResource'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOpsWorksCMV20161101ListTagsForResource<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.ListTagsForResource']['post']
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
                (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.ListTagsForResource']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.ListTagsForResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.ListTagsForResource']['post']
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
    const mutationDefaults = getPostXAmzTargetOpsWorksCMV20161101ListTagsForResourceMutationOptions<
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

export function getPostXAmzTargetOpsWorksCMV20161101RestoreServerMutationKey() {
  return [
    '#X-Amz-Target=OpsWorksCM_V2016_11_01.RestoreServer',
    '/#X-Amz-Target=OpsWorksCM_V2016_11_01.RestoreServer',
    'POST',
  ] as const
}

export function getPostXAmzTargetOpsWorksCMV20161101RestoreServerMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.RestoreServer']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.RestoreServer']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.RestoreServer']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.RestoreServer']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOpsWorksCMV20161101RestoreServerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=OpsWorksCM_V2016_11_01.RestoreServer'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOpsWorksCMV20161101RestoreServer<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.RestoreServer']['post']>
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
                (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.RestoreServer']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.RestoreServer']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.RestoreServer']['post']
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
    const mutationDefaults = getPostXAmzTargetOpsWorksCMV20161101RestoreServerMutationOptions<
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

export function getPostXAmzTargetOpsWorksCMV20161101StartMaintenanceMutationKey() {
  return [
    '#X-Amz-Target=OpsWorksCM_V2016_11_01.StartMaintenance',
    '/#X-Amz-Target=OpsWorksCM_V2016_11_01.StartMaintenance',
    'POST',
  ] as const
}

export function getPostXAmzTargetOpsWorksCMV20161101StartMaintenanceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.StartMaintenance']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.StartMaintenance']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.StartMaintenance']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.StartMaintenance']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOpsWorksCMV20161101StartMaintenanceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=OpsWorksCM_V2016_11_01.StartMaintenance'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOpsWorksCMV20161101StartMaintenance<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.StartMaintenance']['post']>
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
                (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.StartMaintenance']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.StartMaintenance']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.StartMaintenance']['post']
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
    const mutationDefaults = getPostXAmzTargetOpsWorksCMV20161101StartMaintenanceMutationOptions<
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

export function getPostXAmzTargetOpsWorksCMV20161101TagResourceMutationKey() {
  return [
    '#X-Amz-Target=OpsWorksCM_V2016_11_01.TagResource',
    '/#X-Amz-Target=OpsWorksCM_V2016_11_01.TagResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetOpsWorksCMV20161101TagResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.TagResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.TagResource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.TagResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.TagResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOpsWorksCMV20161101TagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=OpsWorksCM_V2016_11_01.TagResource'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOpsWorksCMV20161101TagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.TagResource']['post']>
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
                (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.TagResource']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.TagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.TagResource']['post']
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
    const mutationDefaults = getPostXAmzTargetOpsWorksCMV20161101TagResourceMutationOptions<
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

export function getPostXAmzTargetOpsWorksCMV20161101UntagResourceMutationKey() {
  return [
    '#X-Amz-Target=OpsWorksCM_V2016_11_01.UntagResource',
    '/#X-Amz-Target=OpsWorksCM_V2016_11_01.UntagResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetOpsWorksCMV20161101UntagResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.UntagResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.UntagResource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.UntagResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.UntagResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOpsWorksCMV20161101UntagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=OpsWorksCM_V2016_11_01.UntagResource'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOpsWorksCMV20161101UntagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.UntagResource']['post']>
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
                (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.UntagResource']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.UntagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.UntagResource']['post']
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
    const mutationDefaults = getPostXAmzTargetOpsWorksCMV20161101UntagResourceMutationOptions<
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

export function getPostXAmzTargetOpsWorksCMV20161101UpdateServerMutationKey() {
  return [
    '#X-Amz-Target=OpsWorksCM_V2016_11_01.UpdateServer',
    '/#X-Amz-Target=OpsWorksCM_V2016_11_01.UpdateServer',
    'POST',
  ] as const
}

export function getPostXAmzTargetOpsWorksCMV20161101UpdateServerMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.UpdateServer']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.UpdateServer']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.UpdateServer']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.UpdateServer']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOpsWorksCMV20161101UpdateServerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=OpsWorksCM_V2016_11_01.UpdateServer'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOpsWorksCMV20161101UpdateServer<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.UpdateServer']['post']>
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
                (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.UpdateServer']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.UpdateServer']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.UpdateServer']['post']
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
    const mutationDefaults = getPostXAmzTargetOpsWorksCMV20161101UpdateServerMutationOptions<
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

export function getPostXAmzTargetOpsWorksCMV20161101UpdateServerEngineAttributesMutationKey() {
  return [
    '#X-Amz-Target=OpsWorksCM_V2016_11_01.UpdateServerEngineAttributes',
    '/#X-Amz-Target=OpsWorksCM_V2016_11_01.UpdateServerEngineAttributes',
    'POST',
  ] as const
}

export function getPostXAmzTargetOpsWorksCMV20161101UpdateServerEngineAttributesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.UpdateServerEngineAttributes']['post']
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
          (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.UpdateServerEngineAttributes']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.UpdateServerEngineAttributes']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.UpdateServerEngineAttributes']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOpsWorksCMV20161101UpdateServerEngineAttributesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=OpsWorksCM_V2016_11_01.UpdateServerEngineAttributes'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOpsWorksCMV20161101UpdateServerEngineAttributes<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.UpdateServerEngineAttributes']['post']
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
                (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.UpdateServerEngineAttributes']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.UpdateServerEngineAttributes']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.UpdateServerEngineAttributes']['post']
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
      getPostXAmzTargetOpsWorksCMV20161101UpdateServerEngineAttributesMutationOptions<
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
