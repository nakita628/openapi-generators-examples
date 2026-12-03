import {
  useQuery,
  useSuspenseQuery,
  useMutation,
  queryOptions,
  mutationOptions,
} from '@tanstack/preact-query'
import type {
  UseQueryOptions,
  UseSuspenseQueryOptions,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/preact-query'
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

export function getPutJobJobArnCancelMutationKey() {
  return ['job', '/job/{jobArn}/cancel', 'PUT'] as const
}

export function getPutJobJobArnCancelMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.job>['cancel']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.job>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.job>['cancel']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.job>['cancel']['put']>[0]
      options?: Parameters<ReturnType<typeof client.job>['cancel']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutJobJobArnCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.job(params).cancel.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutJobJobArnCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.job>['cancel']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.job>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.job>['cancel']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.job>['cancel']['put']>[0]
          options?: Parameters<ReturnType<typeof client.job>['cancel']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutJobJobArnCancelMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutQuantumTaskQuantumTaskArnCancelMutationKey() {
  return ['quantum-task', '/quantum-task/{quantumTaskArn}/cancel', 'PUT'] as const
}

export function getPutQuantumTaskQuantumTaskArnCancelMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['quantum-task']>['cancel']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['quantum-task']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['quantum-task']>['cancel']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['quantum-task']>['cancel']['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['quantum-task']>['cancel']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutQuantumTaskQuantumTaskArnCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['quantum-task'](params).cancel.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutQuantumTaskQuantumTaskArnCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['quantum-task']>['cancel']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['quantum-task']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['quantum-task']>['cancel']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['quantum-task']>['cancel']['put']>[0]
          options?: Parameters<ReturnType<(typeof client)['quantum-task']>['cancel']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutQuantumTaskQuantumTaskArnCancelMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostJobMutationKey() {
  return ['job', '/job', 'POST'] as const
}

export function getPostJobMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.job.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.job.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.job.post>[0]
      options?: Parameters<typeof client.job.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostJobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.job.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostJob<
  TError = Exclude<Awaited<ReturnType<typeof client.job.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.job.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.job.post>[0]
          options?: Parameters<typeof client.job.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostJobMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostQuantumTaskMutationKey() {
  return ['quantum-task', '/quantum-task', 'POST'] as const
}

export function getPostQuantumTaskMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['quantum-task']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['quantum-task']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['quantum-task']['post']>[0]
      options?: Parameters<(typeof client)['quantum-task']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostQuantumTaskMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['quantum-task'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostQuantumTask<
  TError = Exclude<Awaited<ReturnType<(typeof client)['quantum-task']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['quantum-task']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['quantum-task']['post']>[0]
          options?: Parameters<(typeof client)['quantum-task']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostQuantumTaskMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeviceDeviceArnQueryKey(params: Parameters<typeof client.device>[0]) {
  return ['device', '/device/{deviceArn}', params] as const
}

export function getDeviceDeviceArnQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.device>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.device>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.device>[0],
  options?: Parameters<ReturnType<typeof client.device>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.device>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDeviceDeviceArnQueryKey>
  >({
    queryKey: getDeviceDeviceArnQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .device(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDeviceDeviceArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.device>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.device>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.device>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.device>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDeviceDeviceArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.device>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDeviceDeviceArnQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDeviceDeviceArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.device>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.device>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.device>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.device>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDeviceDeviceArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.device>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDeviceDeviceArnQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getJobJobArnQueryKey(params: Parameters<typeof client.job>[0]) {
  return ['job', '/job/{jobArn}', params] as const
}

export function getJobJobArnQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.job>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.job>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.job>[0],
  options?: Parameters<ReturnType<typeof client.job>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.job>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getJobJobArnQueryKey>
  >({
    queryKey: getJobJobArnQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .job(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useJobJobArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.job>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.job>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.job>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<ReturnType<typeof client.job>['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getJobJobArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.job>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getJobJobArnQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseJobJobArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.job>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.job>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.job>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<ReturnType<typeof client.job>['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getJobJobArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.job>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getJobJobArnQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getQuantumTaskQuantumTaskArnQueryKey(
  params: Parameters<(typeof client)['quantum-task']>[0],
) {
  return ['quantum-task', '/quantum-task/{quantumTaskArn}', params] as const
}

export function getQuantumTaskQuantumTaskArnQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['quantum-task']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['quantum-task']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['quantum-task']>[0],
  options?: Parameters<ReturnType<(typeof client)['quantum-task']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['quantum-task']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getQuantumTaskQuantumTaskArnQueryKey>
  >({
    queryKey: getQuantumTaskQuantumTaskArnQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['quantum-task'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useQuantumTaskQuantumTaskArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['quantum-task']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['quantum-task']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['quantum-task']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['quantum-task']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getQuantumTaskQuantumTaskArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['quantum-task']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getQuantumTaskQuantumTaskArnQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseQuantumTaskQuantumTaskArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['quantum-task']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['quantum-task']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['quantum-task']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['quantum-task']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getQuantumTaskQuantumTaskArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['quantum-task']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getQuantumTaskQuantumTaskArnQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTagsResourceArnQueryKey(params: Parameters<typeof client.tags>[0]) {
  return ['tags', '/tags/{resourceArn}', params] as const
}

export function getTagsResourceArnQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: Parameters<ReturnType<typeof client.tags>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTagsResourceArnQueryKey>
  >({
    queryKey: getTagsResourceArnQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tags(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTagsResourceArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagsResourceArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTagsResourceArnQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTagsResourceArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagsResourceArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTagsResourceArnQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostTagsResourceArnMutationKey() {
  return ['tags', '/tags/{resourceArn}', 'POST'] as const
}

export function getPostTagsResourceArnMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tags>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tags>['post']>[0]
      options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTagsResourceArnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tags(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.tags>['post']>[0]
          options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTagsResourceArnMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostDevicesMutationKey() {
  return ['devices', '/devices', 'POST'] as const
}

export function getPostDevicesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.devices.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.devices.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.devices.post>[0]
      options?: Parameters<typeof client.devices.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDevicesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.devices.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDevices<
  TError = Exclude<Awaited<ReturnType<typeof client.devices.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.devices.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.devices.post>[0]
          options?: Parameters<typeof client.devices.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDevicesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostJobsMutationKey() {
  return ['jobs', '/jobs', 'POST'] as const
}

export function getPostJobsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.jobs.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.jobs.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.jobs.post>[0]
      options?: Parameters<typeof client.jobs.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostJobsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.jobs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostJobs<
  TError = Exclude<Awaited<ReturnType<typeof client.jobs.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.jobs.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.jobs.post>[0]
          options?: Parameters<typeof client.jobs.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostJobsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostQuantumTasksMutationKey() {
  return ['quantum-tasks', '/quantum-tasks', 'POST'] as const
}

export function getPostQuantumTasksMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['quantum-tasks']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['quantum-tasks']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['quantum-tasks']['post']>[0]
      options?: Parameters<(typeof client)['quantum-tasks']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostQuantumTasksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['quantum-tasks'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostQuantumTasks<
  TError = Exclude<Awaited<ReturnType<(typeof client)['quantum-tasks']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['quantum-tasks']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['quantum-tasks']['post']>[0]
          options?: Parameters<(typeof client)['quantum-tasks']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostQuantumTasksMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
