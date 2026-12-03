import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getDeviceKey() {
  return ['device'] as const
}

export function getDevicesKey() {
  return ['devices'] as const
}

export function getJobKey() {
  return ['job'] as const
}

export function getJobsKey() {
  return ['jobs'] as const
}

export function getQuantumTaskKey() {
  return ['quantum-task'] as const
}

export function getQuantumTasksKey() {
  return ['quantum-tasks'] as const
}

export function getTagsKey() {
  return ['tags'] as const
}

export function getPutJobJobArnCancelKey() {
  return ['job', '/job/{jobArn}/cancel', 'PUT'] as const
}

export function usePutJobJobArnCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.job>['cancel']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.job>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.job>['cancel']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.job>['cancel']['put']>[0]
        options?: Parameters<ReturnType<typeof client.job>['cancel']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutJobJobArnCancelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.job>['cancel']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.job>['cancel']['put']>[0]
        options?: Parameters<ReturnType<typeof client.job>['cancel']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.job>['cancel']['put']>[0]
            options?: Parameters<ReturnType<typeof client.job>['cancel']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.job(params).cancel.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutQuantumTaskQuantumTaskArnCancelKey() {
  return ['quantum-task', '/quantum-task/{quantumTaskArn}/cancel', 'PUT'] as const
}

export function usePutQuantumTaskQuantumTaskArnCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['quantum-task']>['cancel']['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['quantum-task']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['quantum-task']>['cancel']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['quantum-task']>['cancel']['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['quantum-task']>['cancel']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutQuantumTaskQuantumTaskArnCancelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['quantum-task']>['cancel']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['quantum-task']>['cancel']['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['quantum-task']>['cancel']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['quantum-task']>['cancel']['put']>[0]
            options?: Parameters<ReturnType<(typeof client)['quantum-task']>['cancel']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['quantum-task'](params).cancel.put(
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

export function getPostJobKey() {
  return ['job', '/job', 'POST'] as const
}

export function usePostJob<
  TError = Exclude<Awaited<ReturnType<typeof client.job.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.job.post>>, { error: null }>['data'],
    TError,
    Key,
    { body: Parameters<typeof client.job.post>[0]; options?: Parameters<typeof client.job.post>[1] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostJobKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.job.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.job.post>[0]
        options?: Parameters<typeof client.job.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.job.post>[0]
            options?: Parameters<typeof client.job.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.job.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostQuantumTaskKey() {
  return ['quantum-task', '/quantum-task', 'POST'] as const
}

export function usePostQuantumTask<
  TError = Exclude<Awaited<ReturnType<(typeof client)['quantum-task']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['quantum-task']['post']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['quantum-task']['post']>[0]
      options?: Parameters<(typeof client)['quantum-task']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostQuantumTaskKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['quantum-task']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['quantum-task']['post']>[0]
        options?: Parameters<(typeof client)['quantum-task']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['quantum-task']['post']>[0]
            options?: Parameters<(typeof client)['quantum-task']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['quantum-task'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDeviceDeviceArnKey(params: Parameters<typeof client.device>[0]) {
  return ['device', '/device/{deviceArn}', params] as const
}

export function useGetDeviceDeviceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.device>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.device>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.device>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.device>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDeviceDeviceArnKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.device>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.device(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDeviceDeviceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.device>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.device>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.device>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.device>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDeviceDeviceArnKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.device>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.device(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetJobJobArnKey(params: Parameters<typeof client.job>[0]) {
  return ['job', '/job/{jobArn}', params] as const
}

export function useGetJobJobArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.job>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.job>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.job>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.job>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetJobJobArnKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.job>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.job(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetJobJobArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.job>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.job>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.job>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.job>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetJobJobArnKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.job>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.job(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetQuantumTaskQuantumTaskArnKey(
  params: Parameters<(typeof client)['quantum-task']>[0],
) {
  return ['quantum-task', '/quantum-task/{quantumTaskArn}', params] as const
}

export function useGetQuantumTaskQuantumTaskArn<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['quantum-task']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['quantum-task']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['quantum-task']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['quantum-task']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetQuantumTaskQuantumTaskArnKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['quantum-task']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['quantum-task'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetQuantumTaskQuantumTaskArn<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['quantum-task']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['quantum-task']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['quantum-task']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['quantum-task']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetQuantumTaskQuantumTaskArnKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['quantum-task']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['quantum-task'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTagsResourceArnKey(params: Parameters<typeof client.tags>[0]) {
  return ['tags', '/tags/{resourceArn}', params] as const
}

export function useGetTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTagsResourceArnKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tags(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTagsResourceArnKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tags(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTagsResourceArnKey() {
  return ['tags', '/tags/{resourceArn}', 'POST'] as const
}

export function usePostTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tags>['post']>[0]
        options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTagsResourceArnKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tags>['post']>[0]
        options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.tags>['post']>[0]
            options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.tags(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDevicesKey() {
  return ['devices', '/devices', 'POST'] as const
}

export function usePostDevices<
  TError = Exclude<Awaited<ReturnType<typeof client.devices.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.devices.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.devices.post>[0]
      options?: Parameters<typeof client.devices.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDevicesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.devices.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.devices.post>[0]
        options?: Parameters<typeof client.devices.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.devices.post>[0]
            options?: Parameters<typeof client.devices.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.devices.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostJobsKey() {
  return ['jobs', '/jobs', 'POST'] as const
}

export function usePostJobs<
  TError = Exclude<Awaited<ReturnType<typeof client.jobs.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.jobs.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.jobs.post>[0]
      options?: Parameters<typeof client.jobs.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostJobsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.jobs.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.jobs.post>[0]
        options?: Parameters<typeof client.jobs.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.jobs.post>[0]
            options?: Parameters<typeof client.jobs.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.jobs.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostQuantumTasksKey() {
  return ['quantum-tasks', '/quantum-tasks', 'POST'] as const
}

export function usePostQuantumTasks<
  TError = Exclude<Awaited<ReturnType<(typeof client)['quantum-tasks']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['quantum-tasks']['post']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['quantum-tasks']['post']>[0]
      options?: Parameters<(typeof client)['quantum-tasks']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostQuantumTasksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['quantum-tasks']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['quantum-tasks']['post']>[0]
        options?: Parameters<(typeof client)['quantum-tasks']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['quantum-tasks']['post']>[0]
            options?: Parameters<(typeof client)['quantum-tasks']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['quantum-tasks'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
