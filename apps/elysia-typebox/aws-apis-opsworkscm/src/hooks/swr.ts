import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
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

export function getPostXAmzTargetOpsWorksCMV20161101AssociateNodeKey() {
  return [
    '#X-Amz-Target=OpsWorksCM_V2016_11_01.AssociateNode',
    '/#X-Amz-Target=OpsWorksCM_V2016_11_01.AssociateNode',
    'POST',
  ] as const
}

export function usePostXAmzTargetOpsWorksCMV20161101AssociateNode<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.AssociateNode']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.AssociateNode']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.AssociateNode']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.AssociateNode']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetOpsWorksCMV20161101AssociateNodeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.AssociateNode']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.AssociateNode']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.AssociateNode']['post']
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
              (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.AssociateNode']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.AssociateNode']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=OpsWorksCM_V2016_11_01.AssociateNode'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetOpsWorksCMV20161101CreateBackupKey() {
  return [
    '#X-Amz-Target=OpsWorksCM_V2016_11_01.CreateBackup',
    '/#X-Amz-Target=OpsWorksCM_V2016_11_01.CreateBackup',
    'POST',
  ] as const
}

export function usePostXAmzTargetOpsWorksCMV20161101CreateBackup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.CreateBackup']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.CreateBackup']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.CreateBackup']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.CreateBackup']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetOpsWorksCMV20161101CreateBackupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.CreateBackup']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.CreateBackup']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.CreateBackup']['post']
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
              (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.CreateBackup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.CreateBackup']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=OpsWorksCM_V2016_11_01.CreateBackup'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetOpsWorksCMV20161101CreateServerKey() {
  return [
    '#X-Amz-Target=OpsWorksCM_V2016_11_01.CreateServer',
    '/#X-Amz-Target=OpsWorksCM_V2016_11_01.CreateServer',
    'POST',
  ] as const
}

export function usePostXAmzTargetOpsWorksCMV20161101CreateServer<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.CreateServer']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.CreateServer']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.CreateServer']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.CreateServer']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetOpsWorksCMV20161101CreateServerKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.CreateServer']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.CreateServer']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.CreateServer']['post']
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
              (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.CreateServer']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.CreateServer']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=OpsWorksCM_V2016_11_01.CreateServer'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetOpsWorksCMV20161101DeleteBackupKey() {
  return [
    '#X-Amz-Target=OpsWorksCM_V2016_11_01.DeleteBackup',
    '/#X-Amz-Target=OpsWorksCM_V2016_11_01.DeleteBackup',
    'POST',
  ] as const
}

export function usePostXAmzTargetOpsWorksCMV20161101DeleteBackup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.DeleteBackup']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.DeleteBackup']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.DeleteBackup']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.DeleteBackup']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetOpsWorksCMV20161101DeleteBackupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.DeleteBackup']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.DeleteBackup']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.DeleteBackup']['post']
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
              (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.DeleteBackup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.DeleteBackup']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=OpsWorksCM_V2016_11_01.DeleteBackup'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetOpsWorksCMV20161101DeleteServerKey() {
  return [
    '#X-Amz-Target=OpsWorksCM_V2016_11_01.DeleteServer',
    '/#X-Amz-Target=OpsWorksCM_V2016_11_01.DeleteServer',
    'POST',
  ] as const
}

export function usePostXAmzTargetOpsWorksCMV20161101DeleteServer<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.DeleteServer']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.DeleteServer']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.DeleteServer']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.DeleteServer']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetOpsWorksCMV20161101DeleteServerKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.DeleteServer']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.DeleteServer']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.DeleteServer']['post']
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
              (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.DeleteServer']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.DeleteServer']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=OpsWorksCM_V2016_11_01.DeleteServer'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetOpsWorksCMV20161101DescribeAccountAttributesKey() {
  return [
    '#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeAccountAttributes',
    '/#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeAccountAttributes',
    'POST',
  ] as const
}

export function usePostXAmzTargetOpsWorksCMV20161101DescribeAccountAttributes<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeAccountAttributes']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeAccountAttributes']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeAccountAttributes']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeAccountAttributes']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetOpsWorksCMV20161101DescribeAccountAttributesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeAccountAttributes']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeAccountAttributes']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeAccountAttributes']['post']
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
              (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeAccountAttributes']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeAccountAttributes']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeAccountAttributes'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetOpsWorksCMV20161101DescribeBackupsKey() {
  return [
    '#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeBackups',
    '/#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeBackups',
    'POST',
  ] as const
}

export function usePostXAmzTargetOpsWorksCMV20161101DescribeBackups<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeBackups']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeBackups']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeBackups']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeBackups']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetOpsWorksCMV20161101DescribeBackupsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeBackups']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeBackups']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeBackups']['post']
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
              (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeBackups']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeBackups']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeBackups'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetOpsWorksCMV20161101DescribeEventsKey() {
  return [
    '#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeEvents',
    '/#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeEvents',
    'POST',
  ] as const
}

export function usePostXAmzTargetOpsWorksCMV20161101DescribeEvents<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeEvents']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeEvents']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeEvents']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeEvents']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetOpsWorksCMV20161101DescribeEventsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeEvents']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeEvents']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeEvents']['post']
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
              (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeEvents']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeEvents']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeEvents'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetOpsWorksCMV20161101DescribeNodeAssociationStatusKey() {
  return [
    '#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeNodeAssociationStatus',
    '/#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeNodeAssociationStatus',
    'POST',
  ] as const
}

export function usePostXAmzTargetOpsWorksCMV20161101DescribeNodeAssociationStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeNodeAssociationStatus']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeNodeAssociationStatus']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeNodeAssociationStatus']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeNodeAssociationStatus']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetOpsWorksCMV20161101DescribeNodeAssociationStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeNodeAssociationStatus']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeNodeAssociationStatus']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeNodeAssociationStatus']['post']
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
              (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeNodeAssociationStatus']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeNodeAssociationStatus']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeNodeAssociationStatus'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetOpsWorksCMV20161101DescribeServersKey() {
  return [
    '#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeServers',
    '/#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeServers',
    'POST',
  ] as const
}

export function usePostXAmzTargetOpsWorksCMV20161101DescribeServers<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeServers']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeServers']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeServers']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeServers']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetOpsWorksCMV20161101DescribeServersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeServers']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeServers']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeServers']['post']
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
              (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeServers']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeServers']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeServers'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetOpsWorksCMV20161101DisassociateNodeKey() {
  return [
    '#X-Amz-Target=OpsWorksCM_V2016_11_01.DisassociateNode',
    '/#X-Amz-Target=OpsWorksCM_V2016_11_01.DisassociateNode',
    'POST',
  ] as const
}

export function usePostXAmzTargetOpsWorksCMV20161101DisassociateNode<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.DisassociateNode']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.DisassociateNode']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.DisassociateNode']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.DisassociateNode']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetOpsWorksCMV20161101DisassociateNodeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.DisassociateNode']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.DisassociateNode']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.DisassociateNode']['post']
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
              (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.DisassociateNode']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.DisassociateNode']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=OpsWorksCM_V2016_11_01.DisassociateNode'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetOpsWorksCMV20161101ExportServerEngineAttributeKey() {
  return [
    '#X-Amz-Target=OpsWorksCM_V2016_11_01.ExportServerEngineAttribute',
    '/#X-Amz-Target=OpsWorksCM_V2016_11_01.ExportServerEngineAttribute',
    'POST',
  ] as const
}

export function usePostXAmzTargetOpsWorksCMV20161101ExportServerEngineAttribute<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.ExportServerEngineAttribute']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.ExportServerEngineAttribute']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.ExportServerEngineAttribute']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.ExportServerEngineAttribute']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetOpsWorksCMV20161101ExportServerEngineAttributeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.ExportServerEngineAttribute']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.ExportServerEngineAttribute']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.ExportServerEngineAttribute']['post']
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
              (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.ExportServerEngineAttribute']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.ExportServerEngineAttribute']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=OpsWorksCM_V2016_11_01.ExportServerEngineAttribute'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetOpsWorksCMV20161101ListTagsForResourceKey() {
  return [
    '#X-Amz-Target=OpsWorksCM_V2016_11_01.ListTagsForResource',
    '/#X-Amz-Target=OpsWorksCM_V2016_11_01.ListTagsForResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetOpsWorksCMV20161101ListTagsForResource<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.ListTagsForResource']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.ListTagsForResource']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.ListTagsForResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.ListTagsForResource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetOpsWorksCMV20161101ListTagsForResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.ListTagsForResource']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.ListTagsForResource']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.ListTagsForResource']['post']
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
              (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.ListTagsForResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.ListTagsForResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=OpsWorksCM_V2016_11_01.ListTagsForResource'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetOpsWorksCMV20161101RestoreServerKey() {
  return [
    '#X-Amz-Target=OpsWorksCM_V2016_11_01.RestoreServer',
    '/#X-Amz-Target=OpsWorksCM_V2016_11_01.RestoreServer',
    'POST',
  ] as const
}

export function usePostXAmzTargetOpsWorksCMV20161101RestoreServer<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.RestoreServer']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.RestoreServer']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.RestoreServer']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.RestoreServer']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetOpsWorksCMV20161101RestoreServerKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.RestoreServer']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.RestoreServer']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.RestoreServer']['post']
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
              (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.RestoreServer']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.RestoreServer']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=OpsWorksCM_V2016_11_01.RestoreServer'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetOpsWorksCMV20161101StartMaintenanceKey() {
  return [
    '#X-Amz-Target=OpsWorksCM_V2016_11_01.StartMaintenance',
    '/#X-Amz-Target=OpsWorksCM_V2016_11_01.StartMaintenance',
    'POST',
  ] as const
}

export function usePostXAmzTargetOpsWorksCMV20161101StartMaintenance<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.StartMaintenance']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.StartMaintenance']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.StartMaintenance']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.StartMaintenance']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetOpsWorksCMV20161101StartMaintenanceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.StartMaintenance']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.StartMaintenance']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.StartMaintenance']['post']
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
              (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.StartMaintenance']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.StartMaintenance']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=OpsWorksCM_V2016_11_01.StartMaintenance'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetOpsWorksCMV20161101TagResourceKey() {
  return [
    '#X-Amz-Target=OpsWorksCM_V2016_11_01.TagResource',
    '/#X-Amz-Target=OpsWorksCM_V2016_11_01.TagResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetOpsWorksCMV20161101TagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.TagResource']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.TagResource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.TagResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.TagResource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetOpsWorksCMV20161101TagResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.TagResource']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.TagResource']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.TagResource']['post']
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
              (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.TagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.TagResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=OpsWorksCM_V2016_11_01.TagResource'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetOpsWorksCMV20161101UntagResourceKey() {
  return [
    '#X-Amz-Target=OpsWorksCM_V2016_11_01.UntagResource',
    '/#X-Amz-Target=OpsWorksCM_V2016_11_01.UntagResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetOpsWorksCMV20161101UntagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.UntagResource']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.UntagResource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.UntagResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.UntagResource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetOpsWorksCMV20161101UntagResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.UntagResource']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.UntagResource']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.UntagResource']['post']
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
              (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.UntagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.UntagResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=OpsWorksCM_V2016_11_01.UntagResource'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetOpsWorksCMV20161101UpdateServerKey() {
  return [
    '#X-Amz-Target=OpsWorksCM_V2016_11_01.UpdateServer',
    '/#X-Amz-Target=OpsWorksCM_V2016_11_01.UpdateServer',
    'POST',
  ] as const
}

export function usePostXAmzTargetOpsWorksCMV20161101UpdateServer<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.UpdateServer']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.UpdateServer']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.UpdateServer']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.UpdateServer']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetOpsWorksCMV20161101UpdateServerKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.UpdateServer']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.UpdateServer']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.UpdateServer']['post']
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
              (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.UpdateServer']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.UpdateServer']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=OpsWorksCM_V2016_11_01.UpdateServer'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetOpsWorksCMV20161101UpdateServerEngineAttributesKey() {
  return [
    '#X-Amz-Target=OpsWorksCM_V2016_11_01.UpdateServerEngineAttributes',
    '/#X-Amz-Target=OpsWorksCM_V2016_11_01.UpdateServerEngineAttributes',
    'POST',
  ] as const
}

export function usePostXAmzTargetOpsWorksCMV20161101UpdateServerEngineAttributes<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.UpdateServerEngineAttributes']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.UpdateServerEngineAttributes']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.UpdateServerEngineAttributes']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.UpdateServerEngineAttributes']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetOpsWorksCMV20161101UpdateServerEngineAttributesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.UpdateServerEngineAttributes']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.UpdateServerEngineAttributes']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.UpdateServerEngineAttributes']['post']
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
              (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.UpdateServerEngineAttributes']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OpsWorksCM_V2016_11_01.UpdateServerEngineAttributes']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=OpsWorksCM_V2016_11_01.UpdateServerEngineAttributes'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
