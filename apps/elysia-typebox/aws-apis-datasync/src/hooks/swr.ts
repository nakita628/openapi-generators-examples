import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getXAmzTargetFmrsServiceCancelTaskExecutionKey() {
  return ['#X-Amz-Target=FmrsService.CancelTaskExecution'] as const
}

export function getXAmzTargetFmrsServiceCreateAgentKey() {
  return ['#X-Amz-Target=FmrsService.CreateAgent'] as const
}

export function getXAmzTargetFmrsServiceCreateLocationEfsKey() {
  return ['#X-Amz-Target=FmrsService.CreateLocationEfs'] as const
}

export function getXAmzTargetFmrsServiceCreateLocationFsxLustreKey() {
  return ['#X-Amz-Target=FmrsService.CreateLocationFsxLustre'] as const
}

export function getXAmzTargetFmrsServiceCreateLocationFsxOntapKey() {
  return ['#X-Amz-Target=FmrsService.CreateLocationFsxOntap'] as const
}

export function getXAmzTargetFmrsServiceCreateLocationFsxOpenZfsKey() {
  return ['#X-Amz-Target=FmrsService.CreateLocationFsxOpenZfs'] as const
}

export function getXAmzTargetFmrsServiceCreateLocationFsxWindowsKey() {
  return ['#X-Amz-Target=FmrsService.CreateLocationFsxWindows'] as const
}

export function getXAmzTargetFmrsServiceCreateLocationHdfsKey() {
  return ['#X-Amz-Target=FmrsService.CreateLocationHdfs'] as const
}

export function getXAmzTargetFmrsServiceCreateLocationNfsKey() {
  return ['#X-Amz-Target=FmrsService.CreateLocationNfs'] as const
}

export function getXAmzTargetFmrsServiceCreateLocationObjectStorageKey() {
  return ['#X-Amz-Target=FmrsService.CreateLocationObjectStorage'] as const
}

export function getXAmzTargetFmrsServiceCreateLocationS3Key() {
  return ['#X-Amz-Target=FmrsService.CreateLocationS3'] as const
}

export function getXAmzTargetFmrsServiceCreateLocationSmbKey() {
  return ['#X-Amz-Target=FmrsService.CreateLocationSmb'] as const
}

export function getXAmzTargetFmrsServiceCreateTaskKey() {
  return ['#X-Amz-Target=FmrsService.CreateTask'] as const
}

export function getXAmzTargetFmrsServiceDeleteAgentKey() {
  return ['#X-Amz-Target=FmrsService.DeleteAgent'] as const
}

export function getXAmzTargetFmrsServiceDeleteLocationKey() {
  return ['#X-Amz-Target=FmrsService.DeleteLocation'] as const
}

export function getXAmzTargetFmrsServiceDeleteTaskKey() {
  return ['#X-Amz-Target=FmrsService.DeleteTask'] as const
}

export function getXAmzTargetFmrsServiceDescribeAgentKey() {
  return ['#X-Amz-Target=FmrsService.DescribeAgent'] as const
}

export function getXAmzTargetFmrsServiceDescribeLocationEfsKey() {
  return ['#X-Amz-Target=FmrsService.DescribeLocationEfs'] as const
}

export function getXAmzTargetFmrsServiceDescribeLocationFsxLustreKey() {
  return ['#X-Amz-Target=FmrsService.DescribeLocationFsxLustre'] as const
}

export function getXAmzTargetFmrsServiceDescribeLocationFsxOntapKey() {
  return ['#X-Amz-Target=FmrsService.DescribeLocationFsxOntap'] as const
}

export function getXAmzTargetFmrsServiceDescribeLocationFsxOpenZfsKey() {
  return ['#X-Amz-Target=FmrsService.DescribeLocationFsxOpenZfs'] as const
}

export function getXAmzTargetFmrsServiceDescribeLocationFsxWindowsKey() {
  return ['#X-Amz-Target=FmrsService.DescribeLocationFsxWindows'] as const
}

export function getXAmzTargetFmrsServiceDescribeLocationHdfsKey() {
  return ['#X-Amz-Target=FmrsService.DescribeLocationHdfs'] as const
}

export function getXAmzTargetFmrsServiceDescribeLocationNfsKey() {
  return ['#X-Amz-Target=FmrsService.DescribeLocationNfs'] as const
}

export function getXAmzTargetFmrsServiceDescribeLocationObjectStorageKey() {
  return ['#X-Amz-Target=FmrsService.DescribeLocationObjectStorage'] as const
}

export function getXAmzTargetFmrsServiceDescribeLocationS3Key() {
  return ['#X-Amz-Target=FmrsService.DescribeLocationS3'] as const
}

export function getXAmzTargetFmrsServiceDescribeLocationSmbKey() {
  return ['#X-Amz-Target=FmrsService.DescribeLocationSmb'] as const
}

export function getXAmzTargetFmrsServiceDescribeTaskKey() {
  return ['#X-Amz-Target=FmrsService.DescribeTask'] as const
}

export function getXAmzTargetFmrsServiceDescribeTaskExecutionKey() {
  return ['#X-Amz-Target=FmrsService.DescribeTaskExecution'] as const
}

export function getXAmzTargetFmrsServiceListAgentsKey() {
  return ['#X-Amz-Target=FmrsService.ListAgents'] as const
}

export function getXAmzTargetFmrsServiceListLocationsKey() {
  return ['#X-Amz-Target=FmrsService.ListLocations'] as const
}

export function getXAmzTargetFmrsServiceListTagsForResourceKey() {
  return ['#X-Amz-Target=FmrsService.ListTagsForResource'] as const
}

export function getXAmzTargetFmrsServiceListTaskExecutionsKey() {
  return ['#X-Amz-Target=FmrsService.ListTaskExecutions'] as const
}

export function getXAmzTargetFmrsServiceListTasksKey() {
  return ['#X-Amz-Target=FmrsService.ListTasks'] as const
}

export function getXAmzTargetFmrsServiceStartTaskExecutionKey() {
  return ['#X-Amz-Target=FmrsService.StartTaskExecution'] as const
}

export function getXAmzTargetFmrsServiceTagResourceKey() {
  return ['#X-Amz-Target=FmrsService.TagResource'] as const
}

export function getXAmzTargetFmrsServiceUntagResourceKey() {
  return ['#X-Amz-Target=FmrsService.UntagResource'] as const
}

export function getXAmzTargetFmrsServiceUpdateAgentKey() {
  return ['#X-Amz-Target=FmrsService.UpdateAgent'] as const
}

export function getXAmzTargetFmrsServiceUpdateLocationHdfsKey() {
  return ['#X-Amz-Target=FmrsService.UpdateLocationHdfs'] as const
}

export function getXAmzTargetFmrsServiceUpdateLocationNfsKey() {
  return ['#X-Amz-Target=FmrsService.UpdateLocationNfs'] as const
}

export function getXAmzTargetFmrsServiceUpdateLocationObjectStorageKey() {
  return ['#X-Amz-Target=FmrsService.UpdateLocationObjectStorage'] as const
}

export function getXAmzTargetFmrsServiceUpdateLocationSmbKey() {
  return ['#X-Amz-Target=FmrsService.UpdateLocationSmb'] as const
}

export function getXAmzTargetFmrsServiceUpdateTaskKey() {
  return ['#X-Amz-Target=FmrsService.UpdateTask'] as const
}

export function getXAmzTargetFmrsServiceUpdateTaskExecutionKey() {
  return ['#X-Amz-Target=FmrsService.UpdateTaskExecution'] as const
}

export function getPostXAmzTargetFmrsServiceCancelTaskExecutionKey() {
  return [
    '#X-Amz-Target=FmrsService.CancelTaskExecution',
    '/#X-Amz-Target=FmrsService.CancelTaskExecution',
    'POST',
  ] as const
}

export function usePostXAmzTargetFmrsServiceCancelTaskExecution<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=FmrsService.CancelTaskExecution']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=FmrsService.CancelTaskExecution']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=FmrsService.CancelTaskExecution']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=FmrsService.CancelTaskExecution']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetFmrsServiceCancelTaskExecutionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=FmrsService.CancelTaskExecution']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=FmrsService.CancelTaskExecution']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=FmrsService.CancelTaskExecution']['post']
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
              (typeof client)['#X-Amz-Target=FmrsService.CancelTaskExecution']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=FmrsService.CancelTaskExecution']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=FmrsService.CancelTaskExecution'].post(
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

export function getPostXAmzTargetFmrsServiceCreateAgentKey() {
  return [
    '#X-Amz-Target=FmrsService.CreateAgent',
    '/#X-Amz-Target=FmrsService.CreateAgent',
    'POST',
  ] as const
}

export function usePostXAmzTargetFmrsServiceCreateAgent<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=FmrsService.CreateAgent']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=FmrsService.CreateAgent']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=FmrsService.CreateAgent']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=FmrsService.CreateAgent']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetFmrsServiceCreateAgentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=FmrsService.CreateAgent']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=FmrsService.CreateAgent']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=FmrsService.CreateAgent']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=FmrsService.CreateAgent']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=FmrsService.CreateAgent']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=FmrsService.CreateAgent'].post(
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

export function getPostXAmzTargetFmrsServiceCreateLocationEfsKey() {
  return [
    '#X-Amz-Target=FmrsService.CreateLocationEfs',
    '/#X-Amz-Target=FmrsService.CreateLocationEfs',
    'POST',
  ] as const
}

export function usePostXAmzTargetFmrsServiceCreateLocationEfs<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=FmrsService.CreateLocationEfs']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=FmrsService.CreateLocationEfs']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=FmrsService.CreateLocationEfs']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=FmrsService.CreateLocationEfs']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetFmrsServiceCreateLocationEfsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=FmrsService.CreateLocationEfs']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=FmrsService.CreateLocationEfs']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=FmrsService.CreateLocationEfs']['post']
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
              (typeof client)['#X-Amz-Target=FmrsService.CreateLocationEfs']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=FmrsService.CreateLocationEfs']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=FmrsService.CreateLocationEfs'].post(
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

export function getPostXAmzTargetFmrsServiceCreateLocationFsxLustreKey() {
  return [
    '#X-Amz-Target=FmrsService.CreateLocationFsxLustre',
    '/#X-Amz-Target=FmrsService.CreateLocationFsxLustre',
    'POST',
  ] as const
}

export function usePostXAmzTargetFmrsServiceCreateLocationFsxLustre<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=FmrsService.CreateLocationFsxLustre']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=FmrsService.CreateLocationFsxLustre']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=FmrsService.CreateLocationFsxLustre']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=FmrsService.CreateLocationFsxLustre']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetFmrsServiceCreateLocationFsxLustreKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=FmrsService.CreateLocationFsxLustre']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=FmrsService.CreateLocationFsxLustre']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=FmrsService.CreateLocationFsxLustre']['post']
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
              (typeof client)['#X-Amz-Target=FmrsService.CreateLocationFsxLustre']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=FmrsService.CreateLocationFsxLustre']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=FmrsService.CreateLocationFsxLustre'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetFmrsServiceCreateLocationFsxOntapKey() {
  return [
    '#X-Amz-Target=FmrsService.CreateLocationFsxOntap',
    '/#X-Amz-Target=FmrsService.CreateLocationFsxOntap',
    'POST',
  ] as const
}

export function usePostXAmzTargetFmrsServiceCreateLocationFsxOntap<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=FmrsService.CreateLocationFsxOntap']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=FmrsService.CreateLocationFsxOntap']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=FmrsService.CreateLocationFsxOntap']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=FmrsService.CreateLocationFsxOntap']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetFmrsServiceCreateLocationFsxOntapKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=FmrsService.CreateLocationFsxOntap']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=FmrsService.CreateLocationFsxOntap']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=FmrsService.CreateLocationFsxOntap']['post']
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
              (typeof client)['#X-Amz-Target=FmrsService.CreateLocationFsxOntap']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=FmrsService.CreateLocationFsxOntap']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=FmrsService.CreateLocationFsxOntap'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetFmrsServiceCreateLocationFsxOpenZfsKey() {
  return [
    '#X-Amz-Target=FmrsService.CreateLocationFsxOpenZfs',
    '/#X-Amz-Target=FmrsService.CreateLocationFsxOpenZfs',
    'POST',
  ] as const
}

export function usePostXAmzTargetFmrsServiceCreateLocationFsxOpenZfs<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=FmrsService.CreateLocationFsxOpenZfs']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=FmrsService.CreateLocationFsxOpenZfs']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=FmrsService.CreateLocationFsxOpenZfs']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=FmrsService.CreateLocationFsxOpenZfs']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetFmrsServiceCreateLocationFsxOpenZfsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=FmrsService.CreateLocationFsxOpenZfs']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=FmrsService.CreateLocationFsxOpenZfs']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=FmrsService.CreateLocationFsxOpenZfs']['post']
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
              (typeof client)['#X-Amz-Target=FmrsService.CreateLocationFsxOpenZfs']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=FmrsService.CreateLocationFsxOpenZfs']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=FmrsService.CreateLocationFsxOpenZfs'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetFmrsServiceCreateLocationFsxWindowsKey() {
  return [
    '#X-Amz-Target=FmrsService.CreateLocationFsxWindows',
    '/#X-Amz-Target=FmrsService.CreateLocationFsxWindows',
    'POST',
  ] as const
}

export function usePostXAmzTargetFmrsServiceCreateLocationFsxWindows<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=FmrsService.CreateLocationFsxWindows']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=FmrsService.CreateLocationFsxWindows']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=FmrsService.CreateLocationFsxWindows']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=FmrsService.CreateLocationFsxWindows']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetFmrsServiceCreateLocationFsxWindowsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=FmrsService.CreateLocationFsxWindows']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=FmrsService.CreateLocationFsxWindows']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=FmrsService.CreateLocationFsxWindows']['post']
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
              (typeof client)['#X-Amz-Target=FmrsService.CreateLocationFsxWindows']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=FmrsService.CreateLocationFsxWindows']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=FmrsService.CreateLocationFsxWindows'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetFmrsServiceCreateLocationHdfsKey() {
  return [
    '#X-Amz-Target=FmrsService.CreateLocationHdfs',
    '/#X-Amz-Target=FmrsService.CreateLocationHdfs',
    'POST',
  ] as const
}

export function usePostXAmzTargetFmrsServiceCreateLocationHdfs<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=FmrsService.CreateLocationHdfs']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=FmrsService.CreateLocationHdfs']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=FmrsService.CreateLocationHdfs']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=FmrsService.CreateLocationHdfs']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetFmrsServiceCreateLocationHdfsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=FmrsService.CreateLocationHdfs']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=FmrsService.CreateLocationHdfs']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=FmrsService.CreateLocationHdfs']['post']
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
              (typeof client)['#X-Amz-Target=FmrsService.CreateLocationHdfs']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=FmrsService.CreateLocationHdfs']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=FmrsService.CreateLocationHdfs'].post(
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

export function getPostXAmzTargetFmrsServiceCreateLocationNfsKey() {
  return [
    '#X-Amz-Target=FmrsService.CreateLocationNfs',
    '/#X-Amz-Target=FmrsService.CreateLocationNfs',
    'POST',
  ] as const
}

export function usePostXAmzTargetFmrsServiceCreateLocationNfs<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=FmrsService.CreateLocationNfs']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=FmrsService.CreateLocationNfs']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=FmrsService.CreateLocationNfs']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=FmrsService.CreateLocationNfs']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetFmrsServiceCreateLocationNfsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=FmrsService.CreateLocationNfs']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=FmrsService.CreateLocationNfs']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=FmrsService.CreateLocationNfs']['post']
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
              (typeof client)['#X-Amz-Target=FmrsService.CreateLocationNfs']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=FmrsService.CreateLocationNfs']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=FmrsService.CreateLocationNfs'].post(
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

export function getPostXAmzTargetFmrsServiceCreateLocationObjectStorageKey() {
  return [
    '#X-Amz-Target=FmrsService.CreateLocationObjectStorage',
    '/#X-Amz-Target=FmrsService.CreateLocationObjectStorage',
    'POST',
  ] as const
}

export function usePostXAmzTargetFmrsServiceCreateLocationObjectStorage<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=FmrsService.CreateLocationObjectStorage']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=FmrsService.CreateLocationObjectStorage']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=FmrsService.CreateLocationObjectStorage']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=FmrsService.CreateLocationObjectStorage']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetFmrsServiceCreateLocationObjectStorageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=FmrsService.CreateLocationObjectStorage']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=FmrsService.CreateLocationObjectStorage']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=FmrsService.CreateLocationObjectStorage']['post']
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
              (typeof client)['#X-Amz-Target=FmrsService.CreateLocationObjectStorage']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=FmrsService.CreateLocationObjectStorage']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=FmrsService.CreateLocationObjectStorage'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetFmrsServiceCreateLocationS3Key() {
  return [
    '#X-Amz-Target=FmrsService.CreateLocationS3',
    '/#X-Amz-Target=FmrsService.CreateLocationS3',
    'POST',
  ] as const
}

export function usePostXAmzTargetFmrsServiceCreateLocationS3<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=FmrsService.CreateLocationS3']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=FmrsService.CreateLocationS3']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=FmrsService.CreateLocationS3']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=FmrsService.CreateLocationS3']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetFmrsServiceCreateLocationS3Key()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=FmrsService.CreateLocationS3']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=FmrsService.CreateLocationS3']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=FmrsService.CreateLocationS3']['post']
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
              (typeof client)['#X-Amz-Target=FmrsService.CreateLocationS3']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=FmrsService.CreateLocationS3']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=FmrsService.CreateLocationS3'].post(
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

export function getPostXAmzTargetFmrsServiceCreateLocationSmbKey() {
  return [
    '#X-Amz-Target=FmrsService.CreateLocationSmb',
    '/#X-Amz-Target=FmrsService.CreateLocationSmb',
    'POST',
  ] as const
}

export function usePostXAmzTargetFmrsServiceCreateLocationSmb<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=FmrsService.CreateLocationSmb']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=FmrsService.CreateLocationSmb']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=FmrsService.CreateLocationSmb']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=FmrsService.CreateLocationSmb']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetFmrsServiceCreateLocationSmbKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=FmrsService.CreateLocationSmb']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=FmrsService.CreateLocationSmb']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=FmrsService.CreateLocationSmb']['post']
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
              (typeof client)['#X-Amz-Target=FmrsService.CreateLocationSmb']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=FmrsService.CreateLocationSmb']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=FmrsService.CreateLocationSmb'].post(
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

export function getPostXAmzTargetFmrsServiceCreateTaskKey() {
  return [
    '#X-Amz-Target=FmrsService.CreateTask',
    '/#X-Amz-Target=FmrsService.CreateTask',
    'POST',
  ] as const
}

export function usePostXAmzTargetFmrsServiceCreateTask<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=FmrsService.CreateTask']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=FmrsService.CreateTask']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=FmrsService.CreateTask']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=FmrsService.CreateTask']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetFmrsServiceCreateTaskKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=FmrsService.CreateTask']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=FmrsService.CreateTask']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=FmrsService.CreateTask']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=FmrsService.CreateTask']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=FmrsService.CreateTask']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=FmrsService.CreateTask'].post(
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

export function getPostXAmzTargetFmrsServiceDeleteAgentKey() {
  return [
    '#X-Amz-Target=FmrsService.DeleteAgent',
    '/#X-Amz-Target=FmrsService.DeleteAgent',
    'POST',
  ] as const
}

export function usePostXAmzTargetFmrsServiceDeleteAgent<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=FmrsService.DeleteAgent']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=FmrsService.DeleteAgent']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=FmrsService.DeleteAgent']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=FmrsService.DeleteAgent']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetFmrsServiceDeleteAgentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=FmrsService.DeleteAgent']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=FmrsService.DeleteAgent']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=FmrsService.DeleteAgent']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=FmrsService.DeleteAgent']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=FmrsService.DeleteAgent']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=FmrsService.DeleteAgent'].post(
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

export function getPostXAmzTargetFmrsServiceDeleteLocationKey() {
  return [
    '#X-Amz-Target=FmrsService.DeleteLocation',
    '/#X-Amz-Target=FmrsService.DeleteLocation',
    'POST',
  ] as const
}

export function usePostXAmzTargetFmrsServiceDeleteLocation<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=FmrsService.DeleteLocation']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=FmrsService.DeleteLocation']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=FmrsService.DeleteLocation']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=FmrsService.DeleteLocation']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetFmrsServiceDeleteLocationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=FmrsService.DeleteLocation']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=FmrsService.DeleteLocation']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=FmrsService.DeleteLocation']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=FmrsService.DeleteLocation']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=FmrsService.DeleteLocation']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=FmrsService.DeleteLocation'].post(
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

export function getPostXAmzTargetFmrsServiceDeleteTaskKey() {
  return [
    '#X-Amz-Target=FmrsService.DeleteTask',
    '/#X-Amz-Target=FmrsService.DeleteTask',
    'POST',
  ] as const
}

export function usePostXAmzTargetFmrsServiceDeleteTask<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=FmrsService.DeleteTask']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=FmrsService.DeleteTask']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=FmrsService.DeleteTask']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=FmrsService.DeleteTask']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetFmrsServiceDeleteTaskKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=FmrsService.DeleteTask']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=FmrsService.DeleteTask']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=FmrsService.DeleteTask']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=FmrsService.DeleteTask']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=FmrsService.DeleteTask']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=FmrsService.DeleteTask'].post(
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

export function getPostXAmzTargetFmrsServiceDescribeAgentKey() {
  return [
    '#X-Amz-Target=FmrsService.DescribeAgent',
    '/#X-Amz-Target=FmrsService.DescribeAgent',
    'POST',
  ] as const
}

export function usePostXAmzTargetFmrsServiceDescribeAgent<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=FmrsService.DescribeAgent']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=FmrsService.DescribeAgent']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=FmrsService.DescribeAgent']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=FmrsService.DescribeAgent']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetFmrsServiceDescribeAgentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=FmrsService.DescribeAgent']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=FmrsService.DescribeAgent']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=FmrsService.DescribeAgent']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=FmrsService.DescribeAgent']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=FmrsService.DescribeAgent']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=FmrsService.DescribeAgent'].post(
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

export function getPostXAmzTargetFmrsServiceDescribeLocationEfsKey() {
  return [
    '#X-Amz-Target=FmrsService.DescribeLocationEfs',
    '/#X-Amz-Target=FmrsService.DescribeLocationEfs',
    'POST',
  ] as const
}

export function usePostXAmzTargetFmrsServiceDescribeLocationEfs<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=FmrsService.DescribeLocationEfs']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=FmrsService.DescribeLocationEfs']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=FmrsService.DescribeLocationEfs']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=FmrsService.DescribeLocationEfs']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetFmrsServiceDescribeLocationEfsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=FmrsService.DescribeLocationEfs']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=FmrsService.DescribeLocationEfs']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=FmrsService.DescribeLocationEfs']['post']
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
              (typeof client)['#X-Amz-Target=FmrsService.DescribeLocationEfs']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=FmrsService.DescribeLocationEfs']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=FmrsService.DescribeLocationEfs'].post(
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

export function getPostXAmzTargetFmrsServiceDescribeLocationFsxLustreKey() {
  return [
    '#X-Amz-Target=FmrsService.DescribeLocationFsxLustre',
    '/#X-Amz-Target=FmrsService.DescribeLocationFsxLustre',
    'POST',
  ] as const
}

export function usePostXAmzTargetFmrsServiceDescribeLocationFsxLustre<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=FmrsService.DescribeLocationFsxLustre']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=FmrsService.DescribeLocationFsxLustre']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=FmrsService.DescribeLocationFsxLustre']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=FmrsService.DescribeLocationFsxLustre']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetFmrsServiceDescribeLocationFsxLustreKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=FmrsService.DescribeLocationFsxLustre']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=FmrsService.DescribeLocationFsxLustre']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=FmrsService.DescribeLocationFsxLustre']['post']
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
              (typeof client)['#X-Amz-Target=FmrsService.DescribeLocationFsxLustre']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=FmrsService.DescribeLocationFsxLustre']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=FmrsService.DescribeLocationFsxLustre'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetFmrsServiceDescribeLocationFsxOntapKey() {
  return [
    '#X-Amz-Target=FmrsService.DescribeLocationFsxOntap',
    '/#X-Amz-Target=FmrsService.DescribeLocationFsxOntap',
    'POST',
  ] as const
}

export function usePostXAmzTargetFmrsServiceDescribeLocationFsxOntap<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=FmrsService.DescribeLocationFsxOntap']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=FmrsService.DescribeLocationFsxOntap']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=FmrsService.DescribeLocationFsxOntap']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=FmrsService.DescribeLocationFsxOntap']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetFmrsServiceDescribeLocationFsxOntapKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=FmrsService.DescribeLocationFsxOntap']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=FmrsService.DescribeLocationFsxOntap']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=FmrsService.DescribeLocationFsxOntap']['post']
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
              (typeof client)['#X-Amz-Target=FmrsService.DescribeLocationFsxOntap']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=FmrsService.DescribeLocationFsxOntap']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=FmrsService.DescribeLocationFsxOntap'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetFmrsServiceDescribeLocationFsxOpenZfsKey() {
  return [
    '#X-Amz-Target=FmrsService.DescribeLocationFsxOpenZfs',
    '/#X-Amz-Target=FmrsService.DescribeLocationFsxOpenZfs',
    'POST',
  ] as const
}

export function usePostXAmzTargetFmrsServiceDescribeLocationFsxOpenZfs<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=FmrsService.DescribeLocationFsxOpenZfs']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=FmrsService.DescribeLocationFsxOpenZfs']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=FmrsService.DescribeLocationFsxOpenZfs']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=FmrsService.DescribeLocationFsxOpenZfs']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetFmrsServiceDescribeLocationFsxOpenZfsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=FmrsService.DescribeLocationFsxOpenZfs']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=FmrsService.DescribeLocationFsxOpenZfs']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=FmrsService.DescribeLocationFsxOpenZfs']['post']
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
              (typeof client)['#X-Amz-Target=FmrsService.DescribeLocationFsxOpenZfs']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=FmrsService.DescribeLocationFsxOpenZfs']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=FmrsService.DescribeLocationFsxOpenZfs'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetFmrsServiceDescribeLocationFsxWindowsKey() {
  return [
    '#X-Amz-Target=FmrsService.DescribeLocationFsxWindows',
    '/#X-Amz-Target=FmrsService.DescribeLocationFsxWindows',
    'POST',
  ] as const
}

export function usePostXAmzTargetFmrsServiceDescribeLocationFsxWindows<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=FmrsService.DescribeLocationFsxWindows']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=FmrsService.DescribeLocationFsxWindows']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=FmrsService.DescribeLocationFsxWindows']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=FmrsService.DescribeLocationFsxWindows']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetFmrsServiceDescribeLocationFsxWindowsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=FmrsService.DescribeLocationFsxWindows']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=FmrsService.DescribeLocationFsxWindows']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=FmrsService.DescribeLocationFsxWindows']['post']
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
              (typeof client)['#X-Amz-Target=FmrsService.DescribeLocationFsxWindows']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=FmrsService.DescribeLocationFsxWindows']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=FmrsService.DescribeLocationFsxWindows'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetFmrsServiceDescribeLocationHdfsKey() {
  return [
    '#X-Amz-Target=FmrsService.DescribeLocationHdfs',
    '/#X-Amz-Target=FmrsService.DescribeLocationHdfs',
    'POST',
  ] as const
}

export function usePostXAmzTargetFmrsServiceDescribeLocationHdfs<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=FmrsService.DescribeLocationHdfs']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=FmrsService.DescribeLocationHdfs']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=FmrsService.DescribeLocationHdfs']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=FmrsService.DescribeLocationHdfs']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetFmrsServiceDescribeLocationHdfsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=FmrsService.DescribeLocationHdfs']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=FmrsService.DescribeLocationHdfs']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=FmrsService.DescribeLocationHdfs']['post']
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
              (typeof client)['#X-Amz-Target=FmrsService.DescribeLocationHdfs']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=FmrsService.DescribeLocationHdfs']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=FmrsService.DescribeLocationHdfs'].post(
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

export function getPostXAmzTargetFmrsServiceDescribeLocationNfsKey() {
  return [
    '#X-Amz-Target=FmrsService.DescribeLocationNfs',
    '/#X-Amz-Target=FmrsService.DescribeLocationNfs',
    'POST',
  ] as const
}

export function usePostXAmzTargetFmrsServiceDescribeLocationNfs<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=FmrsService.DescribeLocationNfs']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=FmrsService.DescribeLocationNfs']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=FmrsService.DescribeLocationNfs']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=FmrsService.DescribeLocationNfs']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetFmrsServiceDescribeLocationNfsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=FmrsService.DescribeLocationNfs']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=FmrsService.DescribeLocationNfs']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=FmrsService.DescribeLocationNfs']['post']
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
              (typeof client)['#X-Amz-Target=FmrsService.DescribeLocationNfs']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=FmrsService.DescribeLocationNfs']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=FmrsService.DescribeLocationNfs'].post(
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

export function getPostXAmzTargetFmrsServiceDescribeLocationObjectStorageKey() {
  return [
    '#X-Amz-Target=FmrsService.DescribeLocationObjectStorage',
    '/#X-Amz-Target=FmrsService.DescribeLocationObjectStorage',
    'POST',
  ] as const
}

export function usePostXAmzTargetFmrsServiceDescribeLocationObjectStorage<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=FmrsService.DescribeLocationObjectStorage']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=FmrsService.DescribeLocationObjectStorage']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=FmrsService.DescribeLocationObjectStorage']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=FmrsService.DescribeLocationObjectStorage']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetFmrsServiceDescribeLocationObjectStorageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=FmrsService.DescribeLocationObjectStorage']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=FmrsService.DescribeLocationObjectStorage']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=FmrsService.DescribeLocationObjectStorage']['post']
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
              (typeof client)['#X-Amz-Target=FmrsService.DescribeLocationObjectStorage']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=FmrsService.DescribeLocationObjectStorage']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=FmrsService.DescribeLocationObjectStorage'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetFmrsServiceDescribeLocationS3Key() {
  return [
    '#X-Amz-Target=FmrsService.DescribeLocationS3',
    '/#X-Amz-Target=FmrsService.DescribeLocationS3',
    'POST',
  ] as const
}

export function usePostXAmzTargetFmrsServiceDescribeLocationS3<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=FmrsService.DescribeLocationS3']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=FmrsService.DescribeLocationS3']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=FmrsService.DescribeLocationS3']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=FmrsService.DescribeLocationS3']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetFmrsServiceDescribeLocationS3Key()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=FmrsService.DescribeLocationS3']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=FmrsService.DescribeLocationS3']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=FmrsService.DescribeLocationS3']['post']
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
              (typeof client)['#X-Amz-Target=FmrsService.DescribeLocationS3']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=FmrsService.DescribeLocationS3']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=FmrsService.DescribeLocationS3'].post(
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

export function getPostXAmzTargetFmrsServiceDescribeLocationSmbKey() {
  return [
    '#X-Amz-Target=FmrsService.DescribeLocationSmb',
    '/#X-Amz-Target=FmrsService.DescribeLocationSmb',
    'POST',
  ] as const
}

export function usePostXAmzTargetFmrsServiceDescribeLocationSmb<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=FmrsService.DescribeLocationSmb']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=FmrsService.DescribeLocationSmb']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=FmrsService.DescribeLocationSmb']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=FmrsService.DescribeLocationSmb']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetFmrsServiceDescribeLocationSmbKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=FmrsService.DescribeLocationSmb']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=FmrsService.DescribeLocationSmb']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=FmrsService.DescribeLocationSmb']['post']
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
              (typeof client)['#X-Amz-Target=FmrsService.DescribeLocationSmb']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=FmrsService.DescribeLocationSmb']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=FmrsService.DescribeLocationSmb'].post(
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

export function getPostXAmzTargetFmrsServiceDescribeTaskKey() {
  return [
    '#X-Amz-Target=FmrsService.DescribeTask',
    '/#X-Amz-Target=FmrsService.DescribeTask',
    'POST',
  ] as const
}

export function usePostXAmzTargetFmrsServiceDescribeTask<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=FmrsService.DescribeTask']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=FmrsService.DescribeTask']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=FmrsService.DescribeTask']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=FmrsService.DescribeTask']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetFmrsServiceDescribeTaskKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=FmrsService.DescribeTask']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=FmrsService.DescribeTask']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=FmrsService.DescribeTask']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=FmrsService.DescribeTask']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=FmrsService.DescribeTask']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=FmrsService.DescribeTask'].post(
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

export function getPostXAmzTargetFmrsServiceDescribeTaskExecutionKey() {
  return [
    '#X-Amz-Target=FmrsService.DescribeTaskExecution',
    '/#X-Amz-Target=FmrsService.DescribeTaskExecution',
    'POST',
  ] as const
}

export function usePostXAmzTargetFmrsServiceDescribeTaskExecution<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=FmrsService.DescribeTaskExecution']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=FmrsService.DescribeTaskExecution']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=FmrsService.DescribeTaskExecution']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=FmrsService.DescribeTaskExecution']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetFmrsServiceDescribeTaskExecutionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=FmrsService.DescribeTaskExecution']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=FmrsService.DescribeTaskExecution']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=FmrsService.DescribeTaskExecution']['post']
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
              (typeof client)['#X-Amz-Target=FmrsService.DescribeTaskExecution']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=FmrsService.DescribeTaskExecution']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=FmrsService.DescribeTaskExecution'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetFmrsServiceListAgentsKey() {
  return [
    '#X-Amz-Target=FmrsService.ListAgents',
    '/#X-Amz-Target=FmrsService.ListAgents',
    'POST',
  ] as const
}

export function usePostXAmzTargetFmrsServiceListAgents<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=FmrsService.ListAgents']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=FmrsService.ListAgents']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=FmrsService.ListAgents']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=FmrsService.ListAgents']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetFmrsServiceListAgentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=FmrsService.ListAgents']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=FmrsService.ListAgents']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=FmrsService.ListAgents']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=FmrsService.ListAgents']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=FmrsService.ListAgents']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=FmrsService.ListAgents'].post(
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

export function getPostXAmzTargetFmrsServiceListLocationsKey() {
  return [
    '#X-Amz-Target=FmrsService.ListLocations',
    '/#X-Amz-Target=FmrsService.ListLocations',
    'POST',
  ] as const
}

export function usePostXAmzTargetFmrsServiceListLocations<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=FmrsService.ListLocations']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=FmrsService.ListLocations']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=FmrsService.ListLocations']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=FmrsService.ListLocations']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetFmrsServiceListLocationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=FmrsService.ListLocations']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=FmrsService.ListLocations']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=FmrsService.ListLocations']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=FmrsService.ListLocations']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=FmrsService.ListLocations']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=FmrsService.ListLocations'].post(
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

export function getPostXAmzTargetFmrsServiceListTagsForResourceKey() {
  return [
    '#X-Amz-Target=FmrsService.ListTagsForResource',
    '/#X-Amz-Target=FmrsService.ListTagsForResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetFmrsServiceListTagsForResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=FmrsService.ListTagsForResource']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=FmrsService.ListTagsForResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=FmrsService.ListTagsForResource']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=FmrsService.ListTagsForResource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetFmrsServiceListTagsForResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=FmrsService.ListTagsForResource']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=FmrsService.ListTagsForResource']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=FmrsService.ListTagsForResource']['post']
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
              (typeof client)['#X-Amz-Target=FmrsService.ListTagsForResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=FmrsService.ListTagsForResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=FmrsService.ListTagsForResource'].post(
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

export function getPostXAmzTargetFmrsServiceListTaskExecutionsKey() {
  return [
    '#X-Amz-Target=FmrsService.ListTaskExecutions',
    '/#X-Amz-Target=FmrsService.ListTaskExecutions',
    'POST',
  ] as const
}

export function usePostXAmzTargetFmrsServiceListTaskExecutions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=FmrsService.ListTaskExecutions']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=FmrsService.ListTaskExecutions']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=FmrsService.ListTaskExecutions']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=FmrsService.ListTaskExecutions']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetFmrsServiceListTaskExecutionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=FmrsService.ListTaskExecutions']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=FmrsService.ListTaskExecutions']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=FmrsService.ListTaskExecutions']['post']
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
              (typeof client)['#X-Amz-Target=FmrsService.ListTaskExecutions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=FmrsService.ListTaskExecutions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=FmrsService.ListTaskExecutions'].post(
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

export function getPostXAmzTargetFmrsServiceListTasksKey() {
  return [
    '#X-Amz-Target=FmrsService.ListTasks',
    '/#X-Amz-Target=FmrsService.ListTasks',
    'POST',
  ] as const
}

export function usePostXAmzTargetFmrsServiceListTasks<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=FmrsService.ListTasks']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=FmrsService.ListTasks']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=FmrsService.ListTasks']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=FmrsService.ListTasks']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetFmrsServiceListTasksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=FmrsService.ListTasks']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=FmrsService.ListTasks']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=FmrsService.ListTasks']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=FmrsService.ListTasks']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=FmrsService.ListTasks']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=FmrsService.ListTasks'].post(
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

export function getPostXAmzTargetFmrsServiceStartTaskExecutionKey() {
  return [
    '#X-Amz-Target=FmrsService.StartTaskExecution',
    '/#X-Amz-Target=FmrsService.StartTaskExecution',
    'POST',
  ] as const
}

export function usePostXAmzTargetFmrsServiceStartTaskExecution<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=FmrsService.StartTaskExecution']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=FmrsService.StartTaskExecution']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=FmrsService.StartTaskExecution']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=FmrsService.StartTaskExecution']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetFmrsServiceStartTaskExecutionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=FmrsService.StartTaskExecution']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=FmrsService.StartTaskExecution']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=FmrsService.StartTaskExecution']['post']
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
              (typeof client)['#X-Amz-Target=FmrsService.StartTaskExecution']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=FmrsService.StartTaskExecution']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=FmrsService.StartTaskExecution'].post(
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

export function getPostXAmzTargetFmrsServiceTagResourceKey() {
  return [
    '#X-Amz-Target=FmrsService.TagResource',
    '/#X-Amz-Target=FmrsService.TagResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetFmrsServiceTagResource<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=FmrsService.TagResource']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=FmrsService.TagResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=FmrsService.TagResource']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=FmrsService.TagResource']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetFmrsServiceTagResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=FmrsService.TagResource']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=FmrsService.TagResource']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=FmrsService.TagResource']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=FmrsService.TagResource']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=FmrsService.TagResource']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=FmrsService.TagResource'].post(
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

export function getPostXAmzTargetFmrsServiceUntagResourceKey() {
  return [
    '#X-Amz-Target=FmrsService.UntagResource',
    '/#X-Amz-Target=FmrsService.UntagResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetFmrsServiceUntagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=FmrsService.UntagResource']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=FmrsService.UntagResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=FmrsService.UntagResource']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=FmrsService.UntagResource']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetFmrsServiceUntagResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=FmrsService.UntagResource']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=FmrsService.UntagResource']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=FmrsService.UntagResource']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=FmrsService.UntagResource']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=FmrsService.UntagResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=FmrsService.UntagResource'].post(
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

export function getPostXAmzTargetFmrsServiceUpdateAgentKey() {
  return [
    '#X-Amz-Target=FmrsService.UpdateAgent',
    '/#X-Amz-Target=FmrsService.UpdateAgent',
    'POST',
  ] as const
}

export function usePostXAmzTargetFmrsServiceUpdateAgent<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=FmrsService.UpdateAgent']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=FmrsService.UpdateAgent']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=FmrsService.UpdateAgent']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=FmrsService.UpdateAgent']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetFmrsServiceUpdateAgentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=FmrsService.UpdateAgent']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=FmrsService.UpdateAgent']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=FmrsService.UpdateAgent']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=FmrsService.UpdateAgent']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=FmrsService.UpdateAgent']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=FmrsService.UpdateAgent'].post(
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

export function getPostXAmzTargetFmrsServiceUpdateLocationHdfsKey() {
  return [
    '#X-Amz-Target=FmrsService.UpdateLocationHdfs',
    '/#X-Amz-Target=FmrsService.UpdateLocationHdfs',
    'POST',
  ] as const
}

export function usePostXAmzTargetFmrsServiceUpdateLocationHdfs<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=FmrsService.UpdateLocationHdfs']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=FmrsService.UpdateLocationHdfs']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=FmrsService.UpdateLocationHdfs']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=FmrsService.UpdateLocationHdfs']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetFmrsServiceUpdateLocationHdfsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=FmrsService.UpdateLocationHdfs']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=FmrsService.UpdateLocationHdfs']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=FmrsService.UpdateLocationHdfs']['post']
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
              (typeof client)['#X-Amz-Target=FmrsService.UpdateLocationHdfs']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=FmrsService.UpdateLocationHdfs']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=FmrsService.UpdateLocationHdfs'].post(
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

export function getPostXAmzTargetFmrsServiceUpdateLocationNfsKey() {
  return [
    '#X-Amz-Target=FmrsService.UpdateLocationNfs',
    '/#X-Amz-Target=FmrsService.UpdateLocationNfs',
    'POST',
  ] as const
}

export function usePostXAmzTargetFmrsServiceUpdateLocationNfs<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=FmrsService.UpdateLocationNfs']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=FmrsService.UpdateLocationNfs']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=FmrsService.UpdateLocationNfs']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=FmrsService.UpdateLocationNfs']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetFmrsServiceUpdateLocationNfsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=FmrsService.UpdateLocationNfs']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=FmrsService.UpdateLocationNfs']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=FmrsService.UpdateLocationNfs']['post']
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
              (typeof client)['#X-Amz-Target=FmrsService.UpdateLocationNfs']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=FmrsService.UpdateLocationNfs']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=FmrsService.UpdateLocationNfs'].post(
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

export function getPostXAmzTargetFmrsServiceUpdateLocationObjectStorageKey() {
  return [
    '#X-Amz-Target=FmrsService.UpdateLocationObjectStorage',
    '/#X-Amz-Target=FmrsService.UpdateLocationObjectStorage',
    'POST',
  ] as const
}

export function usePostXAmzTargetFmrsServiceUpdateLocationObjectStorage<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=FmrsService.UpdateLocationObjectStorage']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=FmrsService.UpdateLocationObjectStorage']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=FmrsService.UpdateLocationObjectStorage']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=FmrsService.UpdateLocationObjectStorage']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetFmrsServiceUpdateLocationObjectStorageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=FmrsService.UpdateLocationObjectStorage']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=FmrsService.UpdateLocationObjectStorage']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=FmrsService.UpdateLocationObjectStorage']['post']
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
              (typeof client)['#X-Amz-Target=FmrsService.UpdateLocationObjectStorage']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=FmrsService.UpdateLocationObjectStorage']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=FmrsService.UpdateLocationObjectStorage'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetFmrsServiceUpdateLocationSmbKey() {
  return [
    '#X-Amz-Target=FmrsService.UpdateLocationSmb',
    '/#X-Amz-Target=FmrsService.UpdateLocationSmb',
    'POST',
  ] as const
}

export function usePostXAmzTargetFmrsServiceUpdateLocationSmb<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=FmrsService.UpdateLocationSmb']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=FmrsService.UpdateLocationSmb']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=FmrsService.UpdateLocationSmb']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=FmrsService.UpdateLocationSmb']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetFmrsServiceUpdateLocationSmbKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=FmrsService.UpdateLocationSmb']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=FmrsService.UpdateLocationSmb']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=FmrsService.UpdateLocationSmb']['post']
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
              (typeof client)['#X-Amz-Target=FmrsService.UpdateLocationSmb']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=FmrsService.UpdateLocationSmb']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=FmrsService.UpdateLocationSmb'].post(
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

export function getPostXAmzTargetFmrsServiceUpdateTaskKey() {
  return [
    '#X-Amz-Target=FmrsService.UpdateTask',
    '/#X-Amz-Target=FmrsService.UpdateTask',
    'POST',
  ] as const
}

export function usePostXAmzTargetFmrsServiceUpdateTask<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=FmrsService.UpdateTask']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=FmrsService.UpdateTask']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=FmrsService.UpdateTask']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=FmrsService.UpdateTask']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetFmrsServiceUpdateTaskKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=FmrsService.UpdateTask']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=FmrsService.UpdateTask']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=FmrsService.UpdateTask']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=FmrsService.UpdateTask']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=FmrsService.UpdateTask']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=FmrsService.UpdateTask'].post(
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

export function getPostXAmzTargetFmrsServiceUpdateTaskExecutionKey() {
  return [
    '#X-Amz-Target=FmrsService.UpdateTaskExecution',
    '/#X-Amz-Target=FmrsService.UpdateTaskExecution',
    'POST',
  ] as const
}

export function usePostXAmzTargetFmrsServiceUpdateTaskExecution<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=FmrsService.UpdateTaskExecution']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=FmrsService.UpdateTaskExecution']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=FmrsService.UpdateTaskExecution']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=FmrsService.UpdateTaskExecution']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetFmrsServiceUpdateTaskExecutionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=FmrsService.UpdateTaskExecution']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=FmrsService.UpdateTaskExecution']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=FmrsService.UpdateTaskExecution']['post']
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
              (typeof client)['#X-Amz-Target=FmrsService.UpdateTaskExecution']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=FmrsService.UpdateTaskExecution']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=FmrsService.UpdateTaskExecution'].post(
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
