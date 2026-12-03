import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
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

export function getPostXAmzTargetFmrsServiceCancelTaskExecutionMutationKey() {
  return [
    '#X-Amz-Target=FmrsService.CancelTaskExecution',
    '/#X-Amz-Target=FmrsService.CancelTaskExecution',
    'POST',
  ] as const
}

export function getPostXAmzTargetFmrsServiceCancelTaskExecutionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=FmrsService.CancelTaskExecution']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=FmrsService.CancelTaskExecution']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=FmrsService.CancelTaskExecution']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=FmrsService.CancelTaskExecution']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetFmrsServiceCancelTaskExecutionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=FmrsService.CancelTaskExecution'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetFmrsServiceCancelTaskExecution<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=FmrsService.CancelTaskExecution']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=FmrsService.CancelTaskExecution']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=FmrsService.CancelTaskExecution']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=FmrsService.CancelTaskExecution']['post']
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
    const mutationDefaults = getPostXAmzTargetFmrsServiceCancelTaskExecutionMutationOptions<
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

export function getPostXAmzTargetFmrsServiceCreateAgentMutationKey() {
  return [
    '#X-Amz-Target=FmrsService.CreateAgent',
    '/#X-Amz-Target=FmrsService.CreateAgent',
    'POST',
  ] as const
}

export function getPostXAmzTargetFmrsServiceCreateAgentMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=FmrsService.CreateAgent']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=FmrsService.CreateAgent']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=FmrsService.CreateAgent']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=FmrsService.CreateAgent']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetFmrsServiceCreateAgentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=FmrsService.CreateAgent'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetFmrsServiceCreateAgent<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=FmrsService.CreateAgent']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=FmrsService.CreateAgent']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=FmrsService.CreateAgent']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=FmrsService.CreateAgent']['post']>[1]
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
    const mutationDefaults = getPostXAmzTargetFmrsServiceCreateAgentMutationOptions<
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

export function getPostXAmzTargetFmrsServiceCreateLocationEfsMutationKey() {
  return [
    '#X-Amz-Target=FmrsService.CreateLocationEfs',
    '/#X-Amz-Target=FmrsService.CreateLocationEfs',
    'POST',
  ] as const
}

export function getPostXAmzTargetFmrsServiceCreateLocationEfsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=FmrsService.CreateLocationEfs']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=FmrsService.CreateLocationEfs']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=FmrsService.CreateLocationEfs']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=FmrsService.CreateLocationEfs']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetFmrsServiceCreateLocationEfsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=FmrsService.CreateLocationEfs'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetFmrsServiceCreateLocationEfs<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=FmrsService.CreateLocationEfs']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=FmrsService.CreateLocationEfs']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=FmrsService.CreateLocationEfs']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=FmrsService.CreateLocationEfs']['post']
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
    const mutationDefaults = getPostXAmzTargetFmrsServiceCreateLocationEfsMutationOptions<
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

export function getPostXAmzTargetFmrsServiceCreateLocationFsxLustreMutationKey() {
  return [
    '#X-Amz-Target=FmrsService.CreateLocationFsxLustre',
    '/#X-Amz-Target=FmrsService.CreateLocationFsxLustre',
    'POST',
  ] as const
}

export function getPostXAmzTargetFmrsServiceCreateLocationFsxLustreMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=FmrsService.CreateLocationFsxLustre']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=FmrsService.CreateLocationFsxLustre']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=FmrsService.CreateLocationFsxLustre']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=FmrsService.CreateLocationFsxLustre']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetFmrsServiceCreateLocationFsxLustreMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=FmrsService.CreateLocationFsxLustre'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetFmrsServiceCreateLocationFsxLustre<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=FmrsService.CreateLocationFsxLustre']['post']>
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
                (typeof client)['#X-Amz-Target=FmrsService.CreateLocationFsxLustre']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=FmrsService.CreateLocationFsxLustre']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=FmrsService.CreateLocationFsxLustre']['post']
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
    const mutationDefaults = getPostXAmzTargetFmrsServiceCreateLocationFsxLustreMutationOptions<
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

export function getPostXAmzTargetFmrsServiceCreateLocationFsxOntapMutationKey() {
  return [
    '#X-Amz-Target=FmrsService.CreateLocationFsxOntap',
    '/#X-Amz-Target=FmrsService.CreateLocationFsxOntap',
    'POST',
  ] as const
}

export function getPostXAmzTargetFmrsServiceCreateLocationFsxOntapMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=FmrsService.CreateLocationFsxOntap']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=FmrsService.CreateLocationFsxOntap']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=FmrsService.CreateLocationFsxOntap']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=FmrsService.CreateLocationFsxOntap']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetFmrsServiceCreateLocationFsxOntapMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=FmrsService.CreateLocationFsxOntap'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetFmrsServiceCreateLocationFsxOntap<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=FmrsService.CreateLocationFsxOntap']['post']>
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
                (typeof client)['#X-Amz-Target=FmrsService.CreateLocationFsxOntap']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=FmrsService.CreateLocationFsxOntap']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=FmrsService.CreateLocationFsxOntap']['post']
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
    const mutationDefaults = getPostXAmzTargetFmrsServiceCreateLocationFsxOntapMutationOptions<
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

export function getPostXAmzTargetFmrsServiceCreateLocationFsxOpenZfsMutationKey() {
  return [
    '#X-Amz-Target=FmrsService.CreateLocationFsxOpenZfs',
    '/#X-Amz-Target=FmrsService.CreateLocationFsxOpenZfs',
    'POST',
  ] as const
}

export function getPostXAmzTargetFmrsServiceCreateLocationFsxOpenZfsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=FmrsService.CreateLocationFsxOpenZfs']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=FmrsService.CreateLocationFsxOpenZfs']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=FmrsService.CreateLocationFsxOpenZfs']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=FmrsService.CreateLocationFsxOpenZfs']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetFmrsServiceCreateLocationFsxOpenZfsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=FmrsService.CreateLocationFsxOpenZfs'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetFmrsServiceCreateLocationFsxOpenZfs<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=FmrsService.CreateLocationFsxOpenZfs']['post']>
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
                (typeof client)['#X-Amz-Target=FmrsService.CreateLocationFsxOpenZfs']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=FmrsService.CreateLocationFsxOpenZfs']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=FmrsService.CreateLocationFsxOpenZfs']['post']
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
    const mutationDefaults = getPostXAmzTargetFmrsServiceCreateLocationFsxOpenZfsMutationOptions<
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

export function getPostXAmzTargetFmrsServiceCreateLocationFsxWindowsMutationKey() {
  return [
    '#X-Amz-Target=FmrsService.CreateLocationFsxWindows',
    '/#X-Amz-Target=FmrsService.CreateLocationFsxWindows',
    'POST',
  ] as const
}

export function getPostXAmzTargetFmrsServiceCreateLocationFsxWindowsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=FmrsService.CreateLocationFsxWindows']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=FmrsService.CreateLocationFsxWindows']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=FmrsService.CreateLocationFsxWindows']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=FmrsService.CreateLocationFsxWindows']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetFmrsServiceCreateLocationFsxWindowsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=FmrsService.CreateLocationFsxWindows'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetFmrsServiceCreateLocationFsxWindows<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=FmrsService.CreateLocationFsxWindows']['post']>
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
                (typeof client)['#X-Amz-Target=FmrsService.CreateLocationFsxWindows']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=FmrsService.CreateLocationFsxWindows']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=FmrsService.CreateLocationFsxWindows']['post']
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
    const mutationDefaults = getPostXAmzTargetFmrsServiceCreateLocationFsxWindowsMutationOptions<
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

export function getPostXAmzTargetFmrsServiceCreateLocationHdfsMutationKey() {
  return [
    '#X-Amz-Target=FmrsService.CreateLocationHdfs',
    '/#X-Amz-Target=FmrsService.CreateLocationHdfs',
    'POST',
  ] as const
}

export function getPostXAmzTargetFmrsServiceCreateLocationHdfsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=FmrsService.CreateLocationHdfs']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=FmrsService.CreateLocationHdfs']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=FmrsService.CreateLocationHdfs']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=FmrsService.CreateLocationHdfs']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetFmrsServiceCreateLocationHdfsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=FmrsService.CreateLocationHdfs'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetFmrsServiceCreateLocationHdfs<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=FmrsService.CreateLocationHdfs']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=FmrsService.CreateLocationHdfs']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=FmrsService.CreateLocationHdfs']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=FmrsService.CreateLocationHdfs']['post']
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
    const mutationDefaults = getPostXAmzTargetFmrsServiceCreateLocationHdfsMutationOptions<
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

export function getPostXAmzTargetFmrsServiceCreateLocationNfsMutationKey() {
  return [
    '#X-Amz-Target=FmrsService.CreateLocationNfs',
    '/#X-Amz-Target=FmrsService.CreateLocationNfs',
    'POST',
  ] as const
}

export function getPostXAmzTargetFmrsServiceCreateLocationNfsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=FmrsService.CreateLocationNfs']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=FmrsService.CreateLocationNfs']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=FmrsService.CreateLocationNfs']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=FmrsService.CreateLocationNfs']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetFmrsServiceCreateLocationNfsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=FmrsService.CreateLocationNfs'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetFmrsServiceCreateLocationNfs<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=FmrsService.CreateLocationNfs']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=FmrsService.CreateLocationNfs']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=FmrsService.CreateLocationNfs']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=FmrsService.CreateLocationNfs']['post']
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
    const mutationDefaults = getPostXAmzTargetFmrsServiceCreateLocationNfsMutationOptions<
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

export function getPostXAmzTargetFmrsServiceCreateLocationObjectStorageMutationKey() {
  return [
    '#X-Amz-Target=FmrsService.CreateLocationObjectStorage',
    '/#X-Amz-Target=FmrsService.CreateLocationObjectStorage',
    'POST',
  ] as const
}

export function getPostXAmzTargetFmrsServiceCreateLocationObjectStorageMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=FmrsService.CreateLocationObjectStorage']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=FmrsService.CreateLocationObjectStorage']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=FmrsService.CreateLocationObjectStorage']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=FmrsService.CreateLocationObjectStorage']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetFmrsServiceCreateLocationObjectStorageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=FmrsService.CreateLocationObjectStorage'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetFmrsServiceCreateLocationObjectStorage<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=FmrsService.CreateLocationObjectStorage']['post']>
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
                (typeof client)['#X-Amz-Target=FmrsService.CreateLocationObjectStorage']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=FmrsService.CreateLocationObjectStorage']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=FmrsService.CreateLocationObjectStorage']['post']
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
    const mutationDefaults = getPostXAmzTargetFmrsServiceCreateLocationObjectStorageMutationOptions<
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

export function getPostXAmzTargetFmrsServiceCreateLocationS3MutationKey() {
  return [
    '#X-Amz-Target=FmrsService.CreateLocationS3',
    '/#X-Amz-Target=FmrsService.CreateLocationS3',
    'POST',
  ] as const
}

export function getPostXAmzTargetFmrsServiceCreateLocationS3MutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=FmrsService.CreateLocationS3']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=FmrsService.CreateLocationS3']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=FmrsService.CreateLocationS3']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=FmrsService.CreateLocationS3']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetFmrsServiceCreateLocationS3MutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=FmrsService.CreateLocationS3'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetFmrsServiceCreateLocationS3<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=FmrsService.CreateLocationS3']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=FmrsService.CreateLocationS3']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=FmrsService.CreateLocationS3']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=FmrsService.CreateLocationS3']['post']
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
    const mutationDefaults = getPostXAmzTargetFmrsServiceCreateLocationS3MutationOptions<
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

export function getPostXAmzTargetFmrsServiceCreateLocationSmbMutationKey() {
  return [
    '#X-Amz-Target=FmrsService.CreateLocationSmb',
    '/#X-Amz-Target=FmrsService.CreateLocationSmb',
    'POST',
  ] as const
}

export function getPostXAmzTargetFmrsServiceCreateLocationSmbMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=FmrsService.CreateLocationSmb']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=FmrsService.CreateLocationSmb']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=FmrsService.CreateLocationSmb']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=FmrsService.CreateLocationSmb']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetFmrsServiceCreateLocationSmbMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=FmrsService.CreateLocationSmb'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetFmrsServiceCreateLocationSmb<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=FmrsService.CreateLocationSmb']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=FmrsService.CreateLocationSmb']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=FmrsService.CreateLocationSmb']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=FmrsService.CreateLocationSmb']['post']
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
    const mutationDefaults = getPostXAmzTargetFmrsServiceCreateLocationSmbMutationOptions<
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

export function getPostXAmzTargetFmrsServiceCreateTaskMutationKey() {
  return [
    '#X-Amz-Target=FmrsService.CreateTask',
    '/#X-Amz-Target=FmrsService.CreateTask',
    'POST',
  ] as const
}

export function getPostXAmzTargetFmrsServiceCreateTaskMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=FmrsService.CreateTask']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=FmrsService.CreateTask']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=FmrsService.CreateTask']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=FmrsService.CreateTask']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetFmrsServiceCreateTaskMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=FmrsService.CreateTask'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetFmrsServiceCreateTask<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=FmrsService.CreateTask']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=FmrsService.CreateTask']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=FmrsService.CreateTask']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=FmrsService.CreateTask']['post']>[1]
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
    const mutationDefaults = getPostXAmzTargetFmrsServiceCreateTaskMutationOptions<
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

export function getPostXAmzTargetFmrsServiceDeleteAgentMutationKey() {
  return [
    '#X-Amz-Target=FmrsService.DeleteAgent',
    '/#X-Amz-Target=FmrsService.DeleteAgent',
    'POST',
  ] as const
}

export function getPostXAmzTargetFmrsServiceDeleteAgentMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=FmrsService.DeleteAgent']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=FmrsService.DeleteAgent']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=FmrsService.DeleteAgent']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=FmrsService.DeleteAgent']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetFmrsServiceDeleteAgentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=FmrsService.DeleteAgent'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetFmrsServiceDeleteAgent<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=FmrsService.DeleteAgent']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=FmrsService.DeleteAgent']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=FmrsService.DeleteAgent']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=FmrsService.DeleteAgent']['post']>[1]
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
    const mutationDefaults = getPostXAmzTargetFmrsServiceDeleteAgentMutationOptions<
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

export function getPostXAmzTargetFmrsServiceDeleteLocationMutationKey() {
  return [
    '#X-Amz-Target=FmrsService.DeleteLocation',
    '/#X-Amz-Target=FmrsService.DeleteLocation',
    'POST',
  ] as const
}

export function getPostXAmzTargetFmrsServiceDeleteLocationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=FmrsService.DeleteLocation']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=FmrsService.DeleteLocation']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=FmrsService.DeleteLocation']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=FmrsService.DeleteLocation']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetFmrsServiceDeleteLocationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=FmrsService.DeleteLocation'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetFmrsServiceDeleteLocation<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=FmrsService.DeleteLocation']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=FmrsService.DeleteLocation']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=FmrsService.DeleteLocation']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=FmrsService.DeleteLocation']['post']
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
    const mutationDefaults = getPostXAmzTargetFmrsServiceDeleteLocationMutationOptions<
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

export function getPostXAmzTargetFmrsServiceDeleteTaskMutationKey() {
  return [
    '#X-Amz-Target=FmrsService.DeleteTask',
    '/#X-Amz-Target=FmrsService.DeleteTask',
    'POST',
  ] as const
}

export function getPostXAmzTargetFmrsServiceDeleteTaskMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=FmrsService.DeleteTask']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=FmrsService.DeleteTask']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=FmrsService.DeleteTask']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=FmrsService.DeleteTask']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetFmrsServiceDeleteTaskMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=FmrsService.DeleteTask'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetFmrsServiceDeleteTask<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=FmrsService.DeleteTask']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=FmrsService.DeleteTask']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=FmrsService.DeleteTask']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=FmrsService.DeleteTask']['post']>[1]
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
    const mutationDefaults = getPostXAmzTargetFmrsServiceDeleteTaskMutationOptions<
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

export function getPostXAmzTargetFmrsServiceDescribeAgentMutationKey() {
  return [
    '#X-Amz-Target=FmrsService.DescribeAgent',
    '/#X-Amz-Target=FmrsService.DescribeAgent',
    'POST',
  ] as const
}

export function getPostXAmzTargetFmrsServiceDescribeAgentMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=FmrsService.DescribeAgent']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=FmrsService.DescribeAgent']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=FmrsService.DescribeAgent']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=FmrsService.DescribeAgent']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetFmrsServiceDescribeAgentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=FmrsService.DescribeAgent'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetFmrsServiceDescribeAgent<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=FmrsService.DescribeAgent']['post']>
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
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=FmrsService.DescribeAgent']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=FmrsService.DescribeAgent']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=FmrsService.DescribeAgent']['post']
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
    const mutationDefaults = getPostXAmzTargetFmrsServiceDescribeAgentMutationOptions<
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

export function getPostXAmzTargetFmrsServiceDescribeLocationEfsMutationKey() {
  return [
    '#X-Amz-Target=FmrsService.DescribeLocationEfs',
    '/#X-Amz-Target=FmrsService.DescribeLocationEfs',
    'POST',
  ] as const
}

export function getPostXAmzTargetFmrsServiceDescribeLocationEfsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=FmrsService.DescribeLocationEfs']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=FmrsService.DescribeLocationEfs']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=FmrsService.DescribeLocationEfs']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=FmrsService.DescribeLocationEfs']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetFmrsServiceDescribeLocationEfsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=FmrsService.DescribeLocationEfs'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetFmrsServiceDescribeLocationEfs<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=FmrsService.DescribeLocationEfs']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=FmrsService.DescribeLocationEfs']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=FmrsService.DescribeLocationEfs']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=FmrsService.DescribeLocationEfs']['post']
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
    const mutationDefaults = getPostXAmzTargetFmrsServiceDescribeLocationEfsMutationOptions<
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

export function getPostXAmzTargetFmrsServiceDescribeLocationFsxLustreMutationKey() {
  return [
    '#X-Amz-Target=FmrsService.DescribeLocationFsxLustre',
    '/#X-Amz-Target=FmrsService.DescribeLocationFsxLustre',
    'POST',
  ] as const
}

export function getPostXAmzTargetFmrsServiceDescribeLocationFsxLustreMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=FmrsService.DescribeLocationFsxLustre']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=FmrsService.DescribeLocationFsxLustre']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=FmrsService.DescribeLocationFsxLustre']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=FmrsService.DescribeLocationFsxLustre']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetFmrsServiceDescribeLocationFsxLustreMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=FmrsService.DescribeLocationFsxLustre'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetFmrsServiceDescribeLocationFsxLustre<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=FmrsService.DescribeLocationFsxLustre']['post']>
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
                (typeof client)['#X-Amz-Target=FmrsService.DescribeLocationFsxLustre']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=FmrsService.DescribeLocationFsxLustre']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=FmrsService.DescribeLocationFsxLustre']['post']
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
    const mutationDefaults = getPostXAmzTargetFmrsServiceDescribeLocationFsxLustreMutationOptions<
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

export function getPostXAmzTargetFmrsServiceDescribeLocationFsxOntapMutationKey() {
  return [
    '#X-Amz-Target=FmrsService.DescribeLocationFsxOntap',
    '/#X-Amz-Target=FmrsService.DescribeLocationFsxOntap',
    'POST',
  ] as const
}

export function getPostXAmzTargetFmrsServiceDescribeLocationFsxOntapMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=FmrsService.DescribeLocationFsxOntap']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=FmrsService.DescribeLocationFsxOntap']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=FmrsService.DescribeLocationFsxOntap']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=FmrsService.DescribeLocationFsxOntap']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetFmrsServiceDescribeLocationFsxOntapMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=FmrsService.DescribeLocationFsxOntap'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetFmrsServiceDescribeLocationFsxOntap<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=FmrsService.DescribeLocationFsxOntap']['post']>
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
                (typeof client)['#X-Amz-Target=FmrsService.DescribeLocationFsxOntap']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=FmrsService.DescribeLocationFsxOntap']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=FmrsService.DescribeLocationFsxOntap']['post']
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
    const mutationDefaults = getPostXAmzTargetFmrsServiceDescribeLocationFsxOntapMutationOptions<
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

export function getPostXAmzTargetFmrsServiceDescribeLocationFsxOpenZfsMutationKey() {
  return [
    '#X-Amz-Target=FmrsService.DescribeLocationFsxOpenZfs',
    '/#X-Amz-Target=FmrsService.DescribeLocationFsxOpenZfs',
    'POST',
  ] as const
}

export function getPostXAmzTargetFmrsServiceDescribeLocationFsxOpenZfsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=FmrsService.DescribeLocationFsxOpenZfs']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=FmrsService.DescribeLocationFsxOpenZfs']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=FmrsService.DescribeLocationFsxOpenZfs']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=FmrsService.DescribeLocationFsxOpenZfs']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetFmrsServiceDescribeLocationFsxOpenZfsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=FmrsService.DescribeLocationFsxOpenZfs'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetFmrsServiceDescribeLocationFsxOpenZfs<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=FmrsService.DescribeLocationFsxOpenZfs']['post']>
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
                (typeof client)['#X-Amz-Target=FmrsService.DescribeLocationFsxOpenZfs']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=FmrsService.DescribeLocationFsxOpenZfs']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=FmrsService.DescribeLocationFsxOpenZfs']['post']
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
    const mutationDefaults = getPostXAmzTargetFmrsServiceDescribeLocationFsxOpenZfsMutationOptions<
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

export function getPostXAmzTargetFmrsServiceDescribeLocationFsxWindowsMutationKey() {
  return [
    '#X-Amz-Target=FmrsService.DescribeLocationFsxWindows',
    '/#X-Amz-Target=FmrsService.DescribeLocationFsxWindows',
    'POST',
  ] as const
}

export function getPostXAmzTargetFmrsServiceDescribeLocationFsxWindowsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=FmrsService.DescribeLocationFsxWindows']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=FmrsService.DescribeLocationFsxWindows']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=FmrsService.DescribeLocationFsxWindows']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=FmrsService.DescribeLocationFsxWindows']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetFmrsServiceDescribeLocationFsxWindowsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=FmrsService.DescribeLocationFsxWindows'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetFmrsServiceDescribeLocationFsxWindows<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=FmrsService.DescribeLocationFsxWindows']['post']>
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
                (typeof client)['#X-Amz-Target=FmrsService.DescribeLocationFsxWindows']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=FmrsService.DescribeLocationFsxWindows']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=FmrsService.DescribeLocationFsxWindows']['post']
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
    const mutationDefaults = getPostXAmzTargetFmrsServiceDescribeLocationFsxWindowsMutationOptions<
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

export function getPostXAmzTargetFmrsServiceDescribeLocationHdfsMutationKey() {
  return [
    '#X-Amz-Target=FmrsService.DescribeLocationHdfs',
    '/#X-Amz-Target=FmrsService.DescribeLocationHdfs',
    'POST',
  ] as const
}

export function getPostXAmzTargetFmrsServiceDescribeLocationHdfsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=FmrsService.DescribeLocationHdfs']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=FmrsService.DescribeLocationHdfs']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=FmrsService.DescribeLocationHdfs']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=FmrsService.DescribeLocationHdfs']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetFmrsServiceDescribeLocationHdfsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=FmrsService.DescribeLocationHdfs'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetFmrsServiceDescribeLocationHdfs<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=FmrsService.DescribeLocationHdfs']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=FmrsService.DescribeLocationHdfs']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=FmrsService.DescribeLocationHdfs']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=FmrsService.DescribeLocationHdfs']['post']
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
    const mutationDefaults = getPostXAmzTargetFmrsServiceDescribeLocationHdfsMutationOptions<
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

export function getPostXAmzTargetFmrsServiceDescribeLocationNfsMutationKey() {
  return [
    '#X-Amz-Target=FmrsService.DescribeLocationNfs',
    '/#X-Amz-Target=FmrsService.DescribeLocationNfs',
    'POST',
  ] as const
}

export function getPostXAmzTargetFmrsServiceDescribeLocationNfsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=FmrsService.DescribeLocationNfs']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=FmrsService.DescribeLocationNfs']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=FmrsService.DescribeLocationNfs']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=FmrsService.DescribeLocationNfs']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetFmrsServiceDescribeLocationNfsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=FmrsService.DescribeLocationNfs'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetFmrsServiceDescribeLocationNfs<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=FmrsService.DescribeLocationNfs']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=FmrsService.DescribeLocationNfs']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=FmrsService.DescribeLocationNfs']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=FmrsService.DescribeLocationNfs']['post']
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
    const mutationDefaults = getPostXAmzTargetFmrsServiceDescribeLocationNfsMutationOptions<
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

export function getPostXAmzTargetFmrsServiceDescribeLocationObjectStorageMutationKey() {
  return [
    '#X-Amz-Target=FmrsService.DescribeLocationObjectStorage',
    '/#X-Amz-Target=FmrsService.DescribeLocationObjectStorage',
    'POST',
  ] as const
}

export function getPostXAmzTargetFmrsServiceDescribeLocationObjectStorageMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=FmrsService.DescribeLocationObjectStorage']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=FmrsService.DescribeLocationObjectStorage']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=FmrsService.DescribeLocationObjectStorage']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=FmrsService.DescribeLocationObjectStorage']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetFmrsServiceDescribeLocationObjectStorageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=FmrsService.DescribeLocationObjectStorage'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetFmrsServiceDescribeLocationObjectStorage<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=FmrsService.DescribeLocationObjectStorage']['post']>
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
                (typeof client)['#X-Amz-Target=FmrsService.DescribeLocationObjectStorage']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=FmrsService.DescribeLocationObjectStorage']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=FmrsService.DescribeLocationObjectStorage']['post']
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
      getPostXAmzTargetFmrsServiceDescribeLocationObjectStorageMutationOptions<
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

export function getPostXAmzTargetFmrsServiceDescribeLocationS3MutationKey() {
  return [
    '#X-Amz-Target=FmrsService.DescribeLocationS3',
    '/#X-Amz-Target=FmrsService.DescribeLocationS3',
    'POST',
  ] as const
}

export function getPostXAmzTargetFmrsServiceDescribeLocationS3MutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=FmrsService.DescribeLocationS3']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=FmrsService.DescribeLocationS3']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=FmrsService.DescribeLocationS3']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=FmrsService.DescribeLocationS3']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetFmrsServiceDescribeLocationS3MutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=FmrsService.DescribeLocationS3'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetFmrsServiceDescribeLocationS3<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=FmrsService.DescribeLocationS3']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=FmrsService.DescribeLocationS3']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=FmrsService.DescribeLocationS3']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=FmrsService.DescribeLocationS3']['post']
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
    const mutationDefaults = getPostXAmzTargetFmrsServiceDescribeLocationS3MutationOptions<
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

export function getPostXAmzTargetFmrsServiceDescribeLocationSmbMutationKey() {
  return [
    '#X-Amz-Target=FmrsService.DescribeLocationSmb',
    '/#X-Amz-Target=FmrsService.DescribeLocationSmb',
    'POST',
  ] as const
}

export function getPostXAmzTargetFmrsServiceDescribeLocationSmbMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=FmrsService.DescribeLocationSmb']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=FmrsService.DescribeLocationSmb']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=FmrsService.DescribeLocationSmb']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=FmrsService.DescribeLocationSmb']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetFmrsServiceDescribeLocationSmbMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=FmrsService.DescribeLocationSmb'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetFmrsServiceDescribeLocationSmb<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=FmrsService.DescribeLocationSmb']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=FmrsService.DescribeLocationSmb']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=FmrsService.DescribeLocationSmb']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=FmrsService.DescribeLocationSmb']['post']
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
    const mutationDefaults = getPostXAmzTargetFmrsServiceDescribeLocationSmbMutationOptions<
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

export function getPostXAmzTargetFmrsServiceDescribeTaskMutationKey() {
  return [
    '#X-Amz-Target=FmrsService.DescribeTask',
    '/#X-Amz-Target=FmrsService.DescribeTask',
    'POST',
  ] as const
}

export function getPostXAmzTargetFmrsServiceDescribeTaskMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=FmrsService.DescribeTask']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=FmrsService.DescribeTask']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=FmrsService.DescribeTask']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=FmrsService.DescribeTask']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetFmrsServiceDescribeTaskMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=FmrsService.DescribeTask'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetFmrsServiceDescribeTask<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=FmrsService.DescribeTask']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=FmrsService.DescribeTask']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=FmrsService.DescribeTask']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=FmrsService.DescribeTask']['post']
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
    const mutationDefaults = getPostXAmzTargetFmrsServiceDescribeTaskMutationOptions<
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

export function getPostXAmzTargetFmrsServiceDescribeTaskExecutionMutationKey() {
  return [
    '#X-Amz-Target=FmrsService.DescribeTaskExecution',
    '/#X-Amz-Target=FmrsService.DescribeTaskExecution',
    'POST',
  ] as const
}

export function getPostXAmzTargetFmrsServiceDescribeTaskExecutionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=FmrsService.DescribeTaskExecution']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=FmrsService.DescribeTaskExecution']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=FmrsService.DescribeTaskExecution']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=FmrsService.DescribeTaskExecution']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetFmrsServiceDescribeTaskExecutionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=FmrsService.DescribeTaskExecution'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetFmrsServiceDescribeTaskExecution<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=FmrsService.DescribeTaskExecution']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=FmrsService.DescribeTaskExecution']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=FmrsService.DescribeTaskExecution']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=FmrsService.DescribeTaskExecution']['post']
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
    const mutationDefaults = getPostXAmzTargetFmrsServiceDescribeTaskExecutionMutationOptions<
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

export function getPostXAmzTargetFmrsServiceListAgentsMutationKey() {
  return [
    '#X-Amz-Target=FmrsService.ListAgents',
    '/#X-Amz-Target=FmrsService.ListAgents',
    'POST',
  ] as const
}

export function getPostXAmzTargetFmrsServiceListAgentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=FmrsService.ListAgents']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=FmrsService.ListAgents']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=FmrsService.ListAgents']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=FmrsService.ListAgents']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetFmrsServiceListAgentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=FmrsService.ListAgents'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetFmrsServiceListAgents<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=FmrsService.ListAgents']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=FmrsService.ListAgents']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=FmrsService.ListAgents']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=FmrsService.ListAgents']['post']>[1]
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
    const mutationDefaults = getPostXAmzTargetFmrsServiceListAgentsMutationOptions<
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

export function getPostXAmzTargetFmrsServiceListLocationsMutationKey() {
  return [
    '#X-Amz-Target=FmrsService.ListLocations',
    '/#X-Amz-Target=FmrsService.ListLocations',
    'POST',
  ] as const
}

export function getPostXAmzTargetFmrsServiceListLocationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=FmrsService.ListLocations']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=FmrsService.ListLocations']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=FmrsService.ListLocations']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=FmrsService.ListLocations']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetFmrsServiceListLocationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=FmrsService.ListLocations'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetFmrsServiceListLocations<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=FmrsService.ListLocations']['post']>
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
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=FmrsService.ListLocations']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=FmrsService.ListLocations']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=FmrsService.ListLocations']['post']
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
    const mutationDefaults = getPostXAmzTargetFmrsServiceListLocationsMutationOptions<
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

export function getPostXAmzTargetFmrsServiceListTagsForResourceMutationKey() {
  return [
    '#X-Amz-Target=FmrsService.ListTagsForResource',
    '/#X-Amz-Target=FmrsService.ListTagsForResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetFmrsServiceListTagsForResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=FmrsService.ListTagsForResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=FmrsService.ListTagsForResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=FmrsService.ListTagsForResource']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=FmrsService.ListTagsForResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetFmrsServiceListTagsForResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=FmrsService.ListTagsForResource'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetFmrsServiceListTagsForResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=FmrsService.ListTagsForResource']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=FmrsService.ListTagsForResource']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=FmrsService.ListTagsForResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=FmrsService.ListTagsForResource']['post']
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
    const mutationDefaults = getPostXAmzTargetFmrsServiceListTagsForResourceMutationOptions<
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

export function getPostXAmzTargetFmrsServiceListTaskExecutionsMutationKey() {
  return [
    '#X-Amz-Target=FmrsService.ListTaskExecutions',
    '/#X-Amz-Target=FmrsService.ListTaskExecutions',
    'POST',
  ] as const
}

export function getPostXAmzTargetFmrsServiceListTaskExecutionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=FmrsService.ListTaskExecutions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=FmrsService.ListTaskExecutions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=FmrsService.ListTaskExecutions']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=FmrsService.ListTaskExecutions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetFmrsServiceListTaskExecutionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=FmrsService.ListTaskExecutions'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetFmrsServiceListTaskExecutions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=FmrsService.ListTaskExecutions']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=FmrsService.ListTaskExecutions']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=FmrsService.ListTaskExecutions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=FmrsService.ListTaskExecutions']['post']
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
    const mutationDefaults = getPostXAmzTargetFmrsServiceListTaskExecutionsMutationOptions<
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

export function getPostXAmzTargetFmrsServiceListTasksMutationKey() {
  return [
    '#X-Amz-Target=FmrsService.ListTasks',
    '/#X-Amz-Target=FmrsService.ListTasks',
    'POST',
  ] as const
}

export function getPostXAmzTargetFmrsServiceListTasksMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=FmrsService.ListTasks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=FmrsService.ListTasks']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=FmrsService.ListTasks']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=FmrsService.ListTasks']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetFmrsServiceListTasksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=FmrsService.ListTasks'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetFmrsServiceListTasks<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=FmrsService.ListTasks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=FmrsService.ListTasks']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=FmrsService.ListTasks']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=FmrsService.ListTasks']['post']>[1]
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
    const mutationDefaults = getPostXAmzTargetFmrsServiceListTasksMutationOptions<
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

export function getPostXAmzTargetFmrsServiceStartTaskExecutionMutationKey() {
  return [
    '#X-Amz-Target=FmrsService.StartTaskExecution',
    '/#X-Amz-Target=FmrsService.StartTaskExecution',
    'POST',
  ] as const
}

export function getPostXAmzTargetFmrsServiceStartTaskExecutionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=FmrsService.StartTaskExecution']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=FmrsService.StartTaskExecution']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=FmrsService.StartTaskExecution']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=FmrsService.StartTaskExecution']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetFmrsServiceStartTaskExecutionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=FmrsService.StartTaskExecution'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetFmrsServiceStartTaskExecution<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=FmrsService.StartTaskExecution']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=FmrsService.StartTaskExecution']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=FmrsService.StartTaskExecution']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=FmrsService.StartTaskExecution']['post']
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
    const mutationDefaults = getPostXAmzTargetFmrsServiceStartTaskExecutionMutationOptions<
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

export function getPostXAmzTargetFmrsServiceTagResourceMutationKey() {
  return [
    '#X-Amz-Target=FmrsService.TagResource',
    '/#X-Amz-Target=FmrsService.TagResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetFmrsServiceTagResourceMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=FmrsService.TagResource']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=FmrsService.TagResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=FmrsService.TagResource']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=FmrsService.TagResource']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetFmrsServiceTagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=FmrsService.TagResource'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetFmrsServiceTagResource<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=FmrsService.TagResource']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=FmrsService.TagResource']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=FmrsService.TagResource']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=FmrsService.TagResource']['post']>[1]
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
    const mutationDefaults = getPostXAmzTargetFmrsServiceTagResourceMutationOptions<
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

export function getPostXAmzTargetFmrsServiceUntagResourceMutationKey() {
  return [
    '#X-Amz-Target=FmrsService.UntagResource',
    '/#X-Amz-Target=FmrsService.UntagResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetFmrsServiceUntagResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=FmrsService.UntagResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=FmrsService.UntagResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=FmrsService.UntagResource']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=FmrsService.UntagResource']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetFmrsServiceUntagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=FmrsService.UntagResource'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetFmrsServiceUntagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=FmrsService.UntagResource']['post']>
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
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=FmrsService.UntagResource']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=FmrsService.UntagResource']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=FmrsService.UntagResource']['post']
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
    const mutationDefaults = getPostXAmzTargetFmrsServiceUntagResourceMutationOptions<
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

export function getPostXAmzTargetFmrsServiceUpdateAgentMutationKey() {
  return [
    '#X-Amz-Target=FmrsService.UpdateAgent',
    '/#X-Amz-Target=FmrsService.UpdateAgent',
    'POST',
  ] as const
}

export function getPostXAmzTargetFmrsServiceUpdateAgentMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=FmrsService.UpdateAgent']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=FmrsService.UpdateAgent']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=FmrsService.UpdateAgent']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=FmrsService.UpdateAgent']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetFmrsServiceUpdateAgentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=FmrsService.UpdateAgent'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetFmrsServiceUpdateAgent<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=FmrsService.UpdateAgent']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=FmrsService.UpdateAgent']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=FmrsService.UpdateAgent']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=FmrsService.UpdateAgent']['post']>[1]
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
    const mutationDefaults = getPostXAmzTargetFmrsServiceUpdateAgentMutationOptions<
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

export function getPostXAmzTargetFmrsServiceUpdateLocationHdfsMutationKey() {
  return [
    '#X-Amz-Target=FmrsService.UpdateLocationHdfs',
    '/#X-Amz-Target=FmrsService.UpdateLocationHdfs',
    'POST',
  ] as const
}

export function getPostXAmzTargetFmrsServiceUpdateLocationHdfsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=FmrsService.UpdateLocationHdfs']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=FmrsService.UpdateLocationHdfs']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=FmrsService.UpdateLocationHdfs']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=FmrsService.UpdateLocationHdfs']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetFmrsServiceUpdateLocationHdfsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=FmrsService.UpdateLocationHdfs'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetFmrsServiceUpdateLocationHdfs<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=FmrsService.UpdateLocationHdfs']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=FmrsService.UpdateLocationHdfs']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=FmrsService.UpdateLocationHdfs']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=FmrsService.UpdateLocationHdfs']['post']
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
    const mutationDefaults = getPostXAmzTargetFmrsServiceUpdateLocationHdfsMutationOptions<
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

export function getPostXAmzTargetFmrsServiceUpdateLocationNfsMutationKey() {
  return [
    '#X-Amz-Target=FmrsService.UpdateLocationNfs',
    '/#X-Amz-Target=FmrsService.UpdateLocationNfs',
    'POST',
  ] as const
}

export function getPostXAmzTargetFmrsServiceUpdateLocationNfsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=FmrsService.UpdateLocationNfs']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=FmrsService.UpdateLocationNfs']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=FmrsService.UpdateLocationNfs']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=FmrsService.UpdateLocationNfs']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetFmrsServiceUpdateLocationNfsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=FmrsService.UpdateLocationNfs'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetFmrsServiceUpdateLocationNfs<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=FmrsService.UpdateLocationNfs']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=FmrsService.UpdateLocationNfs']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=FmrsService.UpdateLocationNfs']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=FmrsService.UpdateLocationNfs']['post']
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
    const mutationDefaults = getPostXAmzTargetFmrsServiceUpdateLocationNfsMutationOptions<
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

export function getPostXAmzTargetFmrsServiceUpdateLocationObjectStorageMutationKey() {
  return [
    '#X-Amz-Target=FmrsService.UpdateLocationObjectStorage',
    '/#X-Amz-Target=FmrsService.UpdateLocationObjectStorage',
    'POST',
  ] as const
}

export function getPostXAmzTargetFmrsServiceUpdateLocationObjectStorageMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=FmrsService.UpdateLocationObjectStorage']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=FmrsService.UpdateLocationObjectStorage']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=FmrsService.UpdateLocationObjectStorage']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=FmrsService.UpdateLocationObjectStorage']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetFmrsServiceUpdateLocationObjectStorageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=FmrsService.UpdateLocationObjectStorage'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetFmrsServiceUpdateLocationObjectStorage<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=FmrsService.UpdateLocationObjectStorage']['post']>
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
                (typeof client)['#X-Amz-Target=FmrsService.UpdateLocationObjectStorage']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=FmrsService.UpdateLocationObjectStorage']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=FmrsService.UpdateLocationObjectStorage']['post']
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
    const mutationDefaults = getPostXAmzTargetFmrsServiceUpdateLocationObjectStorageMutationOptions<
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

export function getPostXAmzTargetFmrsServiceUpdateLocationSmbMutationKey() {
  return [
    '#X-Amz-Target=FmrsService.UpdateLocationSmb',
    '/#X-Amz-Target=FmrsService.UpdateLocationSmb',
    'POST',
  ] as const
}

export function getPostXAmzTargetFmrsServiceUpdateLocationSmbMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=FmrsService.UpdateLocationSmb']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=FmrsService.UpdateLocationSmb']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=FmrsService.UpdateLocationSmb']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=FmrsService.UpdateLocationSmb']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetFmrsServiceUpdateLocationSmbMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=FmrsService.UpdateLocationSmb'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetFmrsServiceUpdateLocationSmb<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=FmrsService.UpdateLocationSmb']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=FmrsService.UpdateLocationSmb']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=FmrsService.UpdateLocationSmb']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=FmrsService.UpdateLocationSmb']['post']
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
    const mutationDefaults = getPostXAmzTargetFmrsServiceUpdateLocationSmbMutationOptions<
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

export function getPostXAmzTargetFmrsServiceUpdateTaskMutationKey() {
  return [
    '#X-Amz-Target=FmrsService.UpdateTask',
    '/#X-Amz-Target=FmrsService.UpdateTask',
    'POST',
  ] as const
}

export function getPostXAmzTargetFmrsServiceUpdateTaskMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=FmrsService.UpdateTask']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=FmrsService.UpdateTask']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=FmrsService.UpdateTask']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=FmrsService.UpdateTask']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetFmrsServiceUpdateTaskMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=FmrsService.UpdateTask'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetFmrsServiceUpdateTask<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=FmrsService.UpdateTask']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=FmrsService.UpdateTask']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=FmrsService.UpdateTask']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=FmrsService.UpdateTask']['post']>[1]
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
    const mutationDefaults = getPostXAmzTargetFmrsServiceUpdateTaskMutationOptions<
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

export function getPostXAmzTargetFmrsServiceUpdateTaskExecutionMutationKey() {
  return [
    '#X-Amz-Target=FmrsService.UpdateTaskExecution',
    '/#X-Amz-Target=FmrsService.UpdateTaskExecution',
    'POST',
  ] as const
}

export function getPostXAmzTargetFmrsServiceUpdateTaskExecutionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=FmrsService.UpdateTaskExecution']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=FmrsService.UpdateTaskExecution']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=FmrsService.UpdateTaskExecution']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=FmrsService.UpdateTaskExecution']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetFmrsServiceUpdateTaskExecutionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=FmrsService.UpdateTaskExecution'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetFmrsServiceUpdateTaskExecution<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=FmrsService.UpdateTaskExecution']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=FmrsService.UpdateTaskExecution']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=FmrsService.UpdateTaskExecution']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=FmrsService.UpdateTaskExecution']['post']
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
    const mutationDefaults = getPostXAmzTargetFmrsServiceUpdateTaskExecutionMutationOptions<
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
